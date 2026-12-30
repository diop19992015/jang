import assert from "node:assert/strict";
import test from "node:test";

import { lireNumero, numeroEleve } from "@/lib/account/numero";
import { changerClasse, elevesParId, tousLesEleves } from "@/lib/admin/eleves";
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
    if (url.endsWith(ID)) return Response.json({ ...AWA, email_confirmed_at: "2026-12-01T00:01:00Z" });
    if (url.endsWith(AUTRE)) return Response.json({ ...HOMONYME, email: "", phone: "221700000000" });
    return new Response("", { status: 404 });
  }) as unknown as typeof fetch;
  const supprime = "33333333-0000-4000-8000-000000000000";
  const fiches = await elevesParId([ID, AUTRE, ID, supprime], CONFIG, await base(), fetcher);
  assert.equal(urls.length, 3);
  assert.deepEqual([...fiches.keys()], [ID, AUTRE]);
  assert.deepEqual(fiches.get(ID), {
    id: ID,
    numero: "0000-0000",
    nom: "Awa Diop",
    prenom: "Awa",
    email: "awa@test.local",
    telephone: "",
    confirme: true,
    connexion: "Google",
    inscritLe: "2026-12-01T00:00:00Z",
    vuLe: "2026-12-20T00:00:00Z",
    premiumJusquAu: null,
    parcours: { niveau: "3eme", serie: null },
  });
  const homonyme = fiches.get(AUTRE);
  assert.deepEqual(
    [homonyme?.numero, homonyme?.email, homonyme?.telephone, homonyme?.parcours],
    ["1111-1111", "", "221700000000", null],
  );
});

const identifiant = (n: number) => `${String(n).padStart(8, "0")}-0000-4000-8000-000000000000`;

/** Supabase simulé : jamais plus de `plafond` lignes par réponse. */
function supabase(tables: { comptes: { id: string }[]; profils?: unknown[]; abonnements?: unknown[] }, plafond: number) {
  const urls: string[] = [];
  const fetcher = (async (adresse: string, init: RequestInit) => {
    urls.push(adresse);
    const url = new URL(adresse);
    if (url.pathname === "/auth/v1/admin/users") {
      const taille = Math.min(Number(url.searchParams.get("per_page")), plafond);
      const debut = (Number(url.searchParams.get("page")) - 1) * taille;
      return Response.json(
        { users: tables.comptes.slice(debut, debut + taille) },
        { headers: { "x-total-count": String(tables.comptes.length) } },
      );
    }
    assert.equal(new Headers(init.headers).get("prefer"), "count=exact");
    const lignes = (url.pathname.endsWith("/user_data") ? tables.profils : tables.abonnements) ?? [];
    const debut = Number(url.searchParams.get("offset"));
    const page = lignes.slice(debut, debut + Math.min(Number(url.searchParams.get("limit")), plafond));
    return Response.json(page, { headers: { "content-range": `${debut}-${debut + page.length}/${lignes.length}` } });
  }) as unknown as typeof fetch;
  return { fetcher, urls };
}

test("tous les élèves : lus en entier malgré la limite de lignes de la base", async () => {
  const comptes = Array.from({ length: 1234 }, (_, n) => ({ ...AWA, id: identifiant(n) }));
  const profils = comptes.slice(0, 700).map(({ id }) => ({ user_id: id, valeur: PROFIL }));
  const { fetcher } = supabase({ comptes, profils }, 100);
  const eleves = await tousLesEleves(CONFIG, fetcher);
  assert.equal(new Set(eleves.map(({ id }) => id)).size, 1234);
  assert.equal(eleves.filter(({ niveau }) => niveau === "3eme").length, 700);
  assert.equal(eleves.filter(({ niveau }) => niveau === null).length, 534);
});

test("tous les élèves : sans total annoncé, la lecture va jusqu'à la page vide", async () => {
  const comptes = Array.from({ length: 25 }, (_, n) => ({ ...AWA, id: identifiant(n) }));
  const { fetcher } = supabase({ comptes }, 10);
  const sansTotal = (async (url: string, init: RequestInit) => {
    const response = await fetcher(url, init);
    return Response.json(await response.json());
  }) as unknown as typeof fetch;
  assert.equal((await tousLesEleves(CONFIG, sansTotal)).length, 25);
});

test("tous les élèves : série à préciser, Premium en cours ou fini, base vide ou en panne", async () => {
  const maintenant = Date.parse("2026-12-30T00:00:00Z");
  const comptes = [1, 2, 3].map((n) => ({ ...AWA, id: identifiant(n) }));
  const lyceen = { ...PROFIL, niveau: "terminale", serie: "L2" };
  const { fetcher } = supabase(
    {
      comptes,
      profils: [
        { user_id: identifiant(1), valeur: lyceen },
        { user_id: identifiant(2), valeur: { ...lyceen, serieAPreciser: true } },
      ],
      abonnements: [
        { user_id: identifiant(1), actif_jusqu_au: "2027-01-15T00:00:00+00:00" },
        { user_id: identifiant(2), actif_jusqu_au: "2026-12-01T00:00:00+00:00" },
      ],
    },
    1000,
  );
  const eleves = await tousLesEleves(CONFIG, fetcher, maintenant);
  assert.deepEqual(
    eleves.map(({ niveau, serie, premium }) => [niveau, serie, premium]),
    [
      ["terminale", "L2", true],
      ["terminale", null, false],
      [null, null, false],
    ],
  );
  assert.deepEqual(await tousLesEleves(CONFIG, supabase({ comptes: [] }, 1000).fetcher), []);
  const panne = (async () => new Response("", { status: 500 })) as unknown as typeof fetch;
  await assert.rejects(tousLesEleves(CONFIG, panne), /indisponibles/);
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
