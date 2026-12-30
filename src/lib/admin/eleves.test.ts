import assert from "node:assert/strict";
import test from "node:test";

import { changerClasse, chercherEleve } from "@/lib/admin/eleves";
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

const reponse = (users: unknown[], status = 200) =>
  (async () => new Response(JSON.stringify({ users }), { status })) as unknown as typeof fetch;

test("recherche : seulement l'adresse exacte, jamais une adresse proche", async () => {
  const store = await base();
  const proches = [
    { id: "autre", email: "nawa@test.local" },
    { id: ID, email: "Awa@test.local" },
  ];
  const eleve = await chercherEleve(" AWA@test.local ", CONFIG, store, reponse(proches));
  assert.deepEqual(eleve, {
    id: ID,
    email: "awa@test.local",
    prenom: "Awa",
    parcours: { niveau: "3eme", serie: null },
  });
  assert.equal(await chercherEleve("wa@test.local", CONFIG, store, reponse(proches)), null);
  await assert.rejects(chercherEleve("awa", CONFIG, store, reponse(proches)), /adresse e-mail/);
  await assert.rejects(chercherEleve("a@test.local", CONFIG, store, reponse([], 500)), /impossible/);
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
