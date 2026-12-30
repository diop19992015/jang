import assert from "node:assert/strict";
import test from "node:test";

import { PATCH, POST } from "@/app/api/avis/route";
import { createAccountToken } from "@/lib/account/session";
import { envoyerAvis, marquerLues, mesAvis, repondreAvis, tousLesAvis } from "@/lib/avis/avis";
import { lirePageAvis, signalerHref } from "@/lib/avis/types";

const ID = "00000000-0000-4000-8000-0000000000aa";
const CONFIG = { url: "https://projet.supabase.co", serviceKey: "sb_factice" };
const LIGNE = {
  id: 1,
  user_id: ID,
  type: "ajout",
  message: "Plus d'exercices",
  page: null,
  cree_le: "2026-12-30T10:00:00Z",
  reponse: null,
  repondu_le: null,
  lue_le: null,
};

function base(...reponses: unknown[]) {
  const appels: { url: string; method: string; body: Record<string, unknown> | null }[] = [];
  const fetcher = (async (url: string, init: RequestInit) => {
    appels.push({ url, method: init.method ?? "GET", body: init.body ? JSON.parse(String(init.body)) : null });
    return Response.json(reponses.shift() ?? []);
  }) as unknown as typeof fetch;
  return { appels, fetcher };
}

test("avis : enregistré au nom de l'élève, page de chapitre seulement", async () => {
  const { appels, fetcher } = base([], [LIGNE]);
  const avis = await envoyerAvis(
    ID,
    { type: "ajout", message: "  Plus d'exercices ", page: "https://ailleurs.test" },
    CONFIG,
    fetcher,
  );
  assert.equal(avis.message, "Plus d'exercices");
  assert.deepEqual(appels[1].body, { user_id: ID, type: "ajout", message: "Plus d'exercices", page: null });
  assert.equal(lirePageAvis("/chapitre/3eme/maths/racine-carree"), "/chapitre/3eme/maths/racine-carree");
  assert.equal(lirePageAvis("//ailleurs.test/chapitre/a/b/c"), null);
  assert.match(signalerHref("/chapitre/3eme/maths/racine-carree"), /page=%2Fchapitre%2F3eme/);
});

test("avis refusés : sujet, longueur, trop nombreux", async () => {
  const { appels, fetcher } = base(Array.from({ length: 5 }, (_, id) => ({ id })));
  await assert.rejects(envoyerAvis(ID, { type: "x", message: "Bonjour" }, CONFIG, fetcher), /sujet/);
  await assert.rejects(envoyerAvis(ID, { type: "ajout", message: "ok" }, CONFIG, fetcher), /trop court/);
  await assert.rejects(envoyerAvis(ID, { type: "ajout", message: "a".repeat(1001) }, CONFIG, fetcher), /trop long/);
  assert.equal(appels.length, 0);
  await assert.rejects(envoyerAvis(ID, { type: "ajout", message: "Bonjour" }, CONFIG, fetcher), { status: 429 });
  assert.equal(appels.length, 1);
});

test("un élève ne lit et ne marque que ses avis", async () => {
  const { appels, fetcher } = base([LIGNE], []);
  await mesAvis(ID, CONFIG, fetcher);
  await marquerLues(ID, CONFIG, fetcher);
  assert.ok(appels.every((appel) => appel.url.includes(`user_id=eq.${ID}`)));
  await assert.rejects(mesAvis("x&or=(id.gt.0)", CONFIG, fetcher), { status: 400 });
});

test("admin : liste avec l'auteur, réponse nouvelle pour l'élève", async () => {
  const { appels, fetcher } = base(
    Array.from({ length: 21 }, () => LIGNE),
    [{ ...LIGNE, reponse: "C'est prévu" }],
    [],
  );
  const page = await tousLesAvis({ sansReponse: true, page: 2 }, CONFIG, fetcher);
  assert.deepEqual([page.avis.length, page.suite, page.avis[0].userId], [20, true, ID]);
  assert.match(appels[0].url, /offset=20&reponse=is\.null/);

  assert.equal((await repondreAvis(1, " C'est prévu ", CONFIG, fetcher)).reponse, "C'est prévu");
  assert.match(appels[1].url, /&id=eq\.1$/);
  assert.equal(appels[1].body?.lue_le, null);
  await assert.rejects(repondreAvis(9, "Oui", CONFIG, fetcher), { status: 404 });
  await assert.rejects(repondreAvis("1&id=gt.0", "Oui", CONFIG, fetcher), { status: 400 });
});

test("route : connexion exigée, jamais au nom d'un autre élève ni depuis un autre site", async () => {
  const demande = (body: unknown, entetes: Record<string, string> = {}) =>
    new Request("http://localhost/api/avis", {
      method: "POST",
      headers: { "Content-Type": "application/json", host: "localhost", ...entetes },
      body: JSON.stringify(body),
    });
  const cookie = `jang_compte=${createAccountToken(ID, "awa@test.local").token}`;
  assert.equal((await POST(demande({}))).status, 401);
  assert.equal((await PATCH(demande({}))).status, 401);
  assert.equal((await POST(demande({ compteId: "autre" }, { cookie }))).status, 409);
  assert.equal((await POST(demande({ compteId: ID }, { cookie, origin: "https://ailleurs.test" }))).status, 403);
});
