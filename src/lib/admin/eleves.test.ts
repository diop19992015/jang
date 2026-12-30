import assert from "node:assert/strict";
import test from "node:test";

import { lireNumero, numeroEleve } from "@/lib/account/numero";
import { changerClasse, chercherEleves } from "@/lib/admin/eleves";
import { MemoryStore } from "@/lib/server/store";
import type { Profile } from "@/lib/types";

const ID = "00000000-0000-4000-8000-0000000000aa";
const CONFIG = { url: "https://projet.supabase.co", serviceKey: "sb_factice" };
const PROFIL: Profile = {
  prenom: "Awa",
  niveau: "3eme",
  serie: null,
  dateExamen: "2027-07-01",
  examen: "BFEM",
  objectif: "Mention",
  createdAt: "2026-12-01T00:00:00Z",
};

async function base(profil: Profile | null = PROFIL) {
  const store = new MemoryStore();
  if (profil) await store.putUserData(ID, "profile", profil);
  return store;
}

const AUTRE = "11111111-2222-4000-8000-0000000000bb";
const AWA = {
  id: ID,
  email: "awa@test.local",
  created_at: "2026-12-01T00:00:00Z",
  last_sign_in_at: "2026-12-20T00:00:00Z",
  app_metadata: { provider: "google" },
  user_metadata: { full_name: "Awa Diop" },
};
const HOMONYME = { ...AWA, id: AUTRE, email: "awa.diop@test.local" };

test("deux élèves du même nom : chacun a sa fiche et son numéro", async () => {
  const urls: string[] = [];
  const fetcher = (async (url: string) => {
    urls.push(url);
    return Response.json({ users: [AWA, HOMONYME] });
  }) as unknown as typeof fetch;
  const { eleves, incomplete } = await chercherEleves(" Awa Diop ", CONFIG, await base(), fetcher);
  assert.match(urls[0], /filter=awa%20diop/);
  assert.equal(incomplete, false);
  assert.deepEqual(eleves[0], {
    id: ID,
    numero: "0000-0000",
    nom: "Awa Diop",
    prenom: "Awa",
    email: "awa@test.local",
    connexion: "Google",
    inscritLe: "2026-12-01T00:00:00Z",
    vuLe: "2026-12-20T00:00:00Z",
    premiumJusquAu: null,
    parcours: { niveau: "3eme", serie: null },
  });
  assert.deepEqual(
    [eleves[1].numero, eleves[1].email, eleves[1].parcours],
    ["1111-1111", "awa.diop@test.local", null],
  );
});

test("recherche par numéro d'élève, trop courte, trop large ou en panne", async () => {
  const store = await base();
  const urls: string[] = [];
  const parNumero = (async (url: string) => {
    urls.push(url);
    return Response.json(url.includes("/profiles?") ? [{ id: AUTRE }] : HOMONYME);
  }) as unknown as typeof fetch;
  const { eleves } = await chercherEleves("n° 1111 1111", CONFIG, store, parNumero);
  assert.deepEqual(eleves.map((eleve) => eleve.id), [AUTRE]);
  assert.match(urls[0], /id=gte\.11111111-0000-.*&id=lte\.11111111-ffff-/);
  assert.equal(urls[1], `${CONFIG.url}/auth/v1/admin/users/${AUTRE}`);

  await assert.rejects(chercherEleves("aw", CONFIG, store, parNumero), /3 caractères/);
  const beaucoup = (async () =>
    Response.json({ users: Array.from({ length: 21 }, () => AWA) })) as unknown as typeof fetch;
  const large = await chercherEleves("diop", CONFIG, store, beaucoup);
  assert.deepEqual([large.eleves.length, large.incomplete], [20, true]);
  const panne = (async () => new Response("", { status: 500 })) as unknown as typeof fetch;
  await assert.rejects(chercherEleves("diop", CONFIG, store, panne), /impossible/);
});

test("numéro d'élève : même numéro des deux côtés", () => {
  assert.equal(numeroEleve("8f3a21c4-0000-4000-8000-000000000000"), "8F3A-21C4");
  assert.equal(lireNumero(" 8F3A-21C4 "), "8f3a21c4");
  assert.equal(lireNumero("Diop"), null);
  assert.equal(lireNumero("awa@test.local"), null);
});

test("changement de classe : le reste du profil est gardé, la date d'examen effacée", async () => {
  const store = await base();
  const avant = { niveau: "3eme", serie: null } as const;
  await changerClasse({ id: ID, avant, niveau: "seconde", serie: "S2" }, store);
  assert.deepEqual(await store.getProfil(ID), {
    ...PROFIL,
    niveau: "seconde",
    serie: "S2",
    serieAPreciser: false,
    dateExamen: null,
    examen: ((await store.getProfil(ID)) as Profile).examen,
  });
});

test("changement refusé : incomplet, identique, dépassé ou niveau jamais choisi", async () => {
  const store = await base();
  const avant = { niveau: "3eme", serie: null } as const;
  const essai = (niveau: unknown, serie: unknown, depuis: Parameters<typeof changerClasse>[0]["avant"] = avant) =>
    changerClasse({ id: ID, avant: depuis, niveau, serie }, store);
  await assert.rejects(essai("terminale", null), /série/);
  await assert.rejects(essai("cp", null), /niveau/);
  await assert.rejects(essai("3eme", null), /déjà/);
  await assert.rejects(essai("terminale", "S2", { niveau: "seconde", serie: "S1" }), /vient de changer/);
  assert.deepEqual(await store.getProfil(ID), PROFIL);

  const vide = await base(null);
  await assert.rejects(changerClasse({ id: ID, avant, niveau: "seconde", serie: "S2" }, vide), /pas encore/);
  assert.equal(await vide.getProfil(ID), null);
});
