import assert from "node:assert/strict";
import test from "node:test";

import {
  dansParcours,
  figerParcours,
  lireParcours,
  profilDepuisDemande,
} from "@/lib/account/parcours";
import { createAccountToken } from "@/lib/account/session";
import { PUT } from "@/app/api/compte/donnees/route";
import { POST } from "@/app/api/compte/parcours/route";
import { getStore } from "@/lib/server/store";
import type { Profile } from "@/lib/types";

const ID = "00000000-0000-4000-8000-0000000000aa";

function requete(url: string, method: string, body: unknown, id: string | null = ID) {
  return new Request(`http://localhost${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(id ? { cookie: `jang_compte=${createAccountToken(id, "awa@test.local").token}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

test("parcours enregistré : incomplet, il reste à choisir", () => {
  assert.deepEqual(lireParcours({ niveau: "3eme", serie: null }), { niveau: "3eme", serie: null });
  assert.deepEqual(lireParcours({ niveau: "3eme", serie: "S1" }), { niveau: "3eme", serie: null });
  assert.deepEqual(lireParcours({ niveau: "terminale", serie: "S2" }), {
    niveau: "terminale",
    serie: "S2",
  });
  // Sans série, un lycéen verrait toutes les séries.
  assert.equal(lireParcours({ niveau: "terminale", serie: null }), null);
  assert.equal(lireParcours({ niveau: "terminale", serie: "L" }), null);
  assert.equal(lireParcours({ niveau: "terminale", serie: "L2", serieAPreciser: true }), null);
  assert.equal(lireParcours({ niveau: "cp" }), null);
  assert.equal(lireParcours(null), null);
});

test("un contenu sans série indiquée est commun à tout le niveau", () => {
  const s2 = { niveau: "terminale", serie: "S2" } as const;
  assert.equal(dansParcours({ niveau: "terminale", series: [] }, s2), true);
  assert.equal(dansParcours({ niveau: "terminale", series: ["S1", "S2"] }, s2), true);
  assert.equal(dansParcours({ niveau: "terminale", series: ["S1"] }, s2), false);
  assert.equal(dansParcours({ niveau: "premiere", series: [] }, s2), false);
});

test("l'appareil garde son prénom, le compte impose niveau, série et examen", () => {
  const local = profilDepuisDemande({ prenom: " Awa ", niveau: "terminale", serie: "S1" })!;
  const fige = figerParcours(local, { niveau: "3eme", serie: null });
  assert.equal(fige.prenom, "Awa");
  assert.deepEqual([fige.niveau, fige.serie, fige.examen], ["3eme", null, "BFEM"]);
});

test("niveau et série : une seule fois par compte, puis aucun changement", async () => {
  const url = "/api/compte/parcours";
  const choix = { compteId: ID, prenom: "Awa", niveau: "terminale", serie: "S2" };
  const enregistre = async () => (await getStore().getProfil(ID)) as Profile | null;

  assert.equal((await POST(requete(url, "POST", choix, null))).status, 401);
  assert.equal((await POST(requete(url, "POST", { niveau: "terminale" }))).status, 400);

  // Avant le choix, la synchronisation ne peut pas fixer un niveau.
  await PUT(requete("/api/compte/donnees", "PUT", { compteId: ID, profile: { niveau: "3eme" } }));
  assert.equal(await enregistre(), null);

  assert.equal((await POST(requete(url, "POST", choix))).status, 200);
  assert.equal((await POST(requete(url, "POST", choix))).status, 200);
  assert.equal((await POST(requete(url, "POST", { ...choix, serie: "S1" }))).status, 409);
  assert.equal((await POST(requete(url, "POST", { compteId: ID, niveau: "3eme" }))).status, 409);

  // Ni par la synchronisation : seul le prénom change.
  const reponse = await PUT(
    requete("/api/compte/donnees", "PUT", {
      compteId: ID,
      profile: { ...choix, prenom: "Fatou", niveau: "premiere", serie: "L2" },
    }),
  );
  assert.equal(reponse.status, 200);
  const profil = await enregistre();
  assert.deepEqual([profil?.prenom, profil?.niveau, profil?.serie], ["Fatou", "terminale", "S2"]);
});

test("les données d'un autre élève n'entrent jamais dans le compte connecté", async () => {
  const autre = "00000000-0000-4000-8000-0000000000bb";
  const notes = { notes: [{ id: "n1", contenu: "secret" }], supprimees: {} };
  for (const compteId of [autre, undefined]) {
    const corps = { compteId, notes, profile: { prenom: "Modou", niveau: "terminale", serie: "S2" } };
    const reponse = await PUT(requete("/api/compte/donnees", "PUT", corps));
    assert.equal(reponse.status, 409);
  }
  assert.equal((await getStore().getUserData(ID)).notes, undefined);
  assert.notEqual(((await getStore().getProfil(ID)) as Profile).prenom, "Modou");

  // Ni un choix de niveau, qui serait définitif.
  const tiers = "00000000-0000-4000-8000-0000000000cc";
  const demande = { compteId: autre, niveau: "terminale", serie: "S2" };
  const refus = await POST(requete("/api/compte/parcours", "POST", demande, tiers));
  assert.equal(refus.status, 409);
  assert.equal(await getStore().getProfil(tiers), null);
});
