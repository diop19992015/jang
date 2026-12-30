import assert from "node:assert/strict";
import test from "node:test";

import { lireFiche, resumerTravail } from "@/lib/admin/fiche-eleve";
import { MemoryStore } from "@/lib/server/store";
import type { NiveauId, SerieId } from "@/lib/types";

const ID = "00000000-0000-4000-8000-0000000000aa";
const CONFIG = { url: "https://projet.supabase.co", serviceKey: "sb_factice" };
const MAINTENANT = new Date("2026-12-30T10:00:00Z");
const chapitre = (id: string, niveau: NiveauId, series: SerieId[] = []) => ({ id, titre: `Titre ${id}`, niveau, series });
const CHAPITRES = [
  chapitre("t-a", "terminale"),
  chapitre("t-b", "terminale", ["S2"]),
  chapitre("t-c", "terminale", ["L2"]),
  chapitre("s-a", "seconde"),
];
const PROGRESSION = {
  statuts: { "t-a": "maitrise", "t-b": "en-cours", "s-a": "maitrise", "t-c": "a-faire" },
  visites: { "t-b": "2026-12-29T08:00:00Z" },
  quiz: {
    "t-a": { score: 4, total: 5, at: "2026-12-20T08:00:00Z" },
    ancien: { score: 1, total: 5, at: "2026-12-01T08:00:00Z" },
  },
  jours: ["2026-12-29", "2026-12-20"],
  revisions: ["t-a"],
};

async function base() {
  const store = new MemoryStore();
  await store.putUserData(ID, "profile", {
    prenom: "Awa",
    niveau: "terminale",
    serie: "S2",
    dateExamen: null,
    examen: "BAC",
    objectif: "Mention",
    createdAt: "2026-12-01T00:00:00Z",
  });
  await store.putUserData(ID, "progress", PROGRESSION);
  await store.putUserData(ID, "notes", {
    notes: [{ id: "n1", contenu: "Texte personnel" }],
    supprimees: {},
  });
  return store;
}

function reponses(parChemin: Record<string, unknown>) {
  const urls: string[] = [];
  const fetcher = (async (url: string) => {
    urls.push(url);
    const chemin = Object.keys(parChemin).find((cle) => url.includes(cle));
    return chemin ? Response.json(parChemin[chemin]) : new Response("", { status: url.includes("/auth/") ? 404 : 500 });
  }) as unknown as typeof fetch;
  return { fetcher, urls };
}

test("progression : programme de sa classe, quiz, chapitres du plus récent au plus ancien", async () => {
  const travail = resumerTravail(await (await base()).getUserData(ID), { niveau: "terminale", serie: "S2" }, CHAPITRES);
  assert.deepEqual(travail.programme, { maitrises: 1, total: 2 });
  assert.deepEqual([travail.maitrises, travail.enCours, travail.revises, travail.notes], [2, 1, 1, 1]);
  assert.deepEqual([travail.quiz, travail.moyenneQuiz], [2, 50]);
  assert.deepEqual([travail.joursEtude, travail.dernierJour], [2, "2026-12-29"]);
  // Un chapitre retiré du programme garde son identifiant ; « à faire » n'est pas listé.
  assert.deepEqual(travail.chapitres.map(({ titre }) => titre), ["Titre t-b", "Titre t-a", "ancien", "Titre s-a"]);
  assert.equal(resumerTravail({}, null, CHAPITRES).programme, null);
});

test("fiche complète : paiements sans référence, notes seulement comptées", async () => {
  const { fetcher, urls } = reponses({
    "/auth/v1/admin/users/": {
      id: ID,
      email: "awa@test.local",
      encrypted_password: "empreinte-secrete",
      confirmation_token: "jeton-secret",
    },
    "/payments?": [
      {
        id: "p1",
        offre: "premium-30",
        montant: 1500,
        devise: "XOF",
        jours: 30,
        fournisseur: "wave",
        statut: "paye",
        created_at: "2026-12-10T00:00:00Z",
        paye_le: "2026-12-10T00:01:00Z",
        session_ref: "cos-secret",
      },
    ],
    "/ai_quota?": [
      { cle: `u:${ID}:j:2026-12-30`, compte: 2 },
      { cle: `u:${ID}:m:2026-12`, compte: 14 },
    ],
    "/avis?": [],
  });
  const fiche = await lireFiche(ID, CONFIG, await base(), CHAPITRES, fetcher, MAINTENANT);
  assert.equal(fiche?.eleve.email, "awa@test.local");
  assert.equal(fiche?.profil?.objectif, "Mention");
  assert.deepEqual(fiche?.paiements?.map(({ offre, statut }) => [offre, statut]), [["premium-30", "paye"]]);
  assert.deepEqual(fiche?.assistant, { jour: 2, mois: 14 });
  assert.deepEqual(fiche?.avis, []);
  assert.doesNotMatch(JSON.stringify(fiche), /secret|Texte personnel/);
  assert.ok(urls.filter((url) => url.includes("/rest/")).every((url) => url.includes(ID)));
});

test("fiche : rubrique en panne, compte supprimé, identifiant invalide", async () => {
  const panne = reponses({ "/auth/v1/admin/users/": { id: ID } });
  const fiche = await lireFiche(ID, CONFIG, await base(), CHAPITRES, panne.fetcher, MAINTENANT);
  assert.deepEqual([fiche?.paiements, fiche?.assistant, fiche?.avis], [null, null, null]);
  assert.equal(fiche?.travail?.maitrises, 2);

  const vide = reponses({});
  assert.equal(await lireFiche(ID, CONFIG, await base(), CHAPITRES, vide.fetcher), null);
  assert.equal(await lireFiche("../../rest/v1/payments", CONFIG, await base(), CHAPITRES, vide.fetcher), null);
  assert.equal(vide.urls.length, 1);
});
