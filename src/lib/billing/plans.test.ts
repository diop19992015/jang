import assert from "node:assert/strict";
import test from "node:test";

import {
  coutMessage,
  droitsPour,
  idsChapitresEssai,
  limitesIa,
  offres,
  paywallActif,
  planDepuisAbonnement,
  trouverOffre,
} from "@/lib/billing/plans";

test("offres par défaut : 1 500 FCFA / 30 j et 4 000 FCFA / 90 j", () => {
  assert.deepEqual(
    offres({}).map((offre) => [offre.id, offre.montant, offre.jours]),
    [
      ["premium-30", 1500, 30],
      ["premium-90", 4000, 90],
    ],
  );
  assert.equal(trouverOffre("premium-30", { PRIX_PREMIUM_30: "1000" })?.montant, 1000);
  assert.equal(trouverOffre("gratuit-a-vie", {}), null);
});

test("limites IA par plan, surchargeables ; Premium illimité", () => {
  assert.deepEqual(limitesIa("essai", {}), { jour: 3, mois: 30 });
  assert.deepEqual(limitesIa("gratuit", {}), { jour: 5, mois: 60 });
  assert.deepEqual(limitesIa("gratuit", { AI_GRATUIT_JOUR: "8", AI_GRATUIT_MOIS: "abc" }), {
    jour: 8,
    mois: 60,
  });
  // Les anciennes variables de plafond Premium n'ont plus d'effet.
  assert.equal(limitesIa("premium", {}), null);
  assert.equal(limitesIa("premium", { AI_PREMIUM_JOUR: "20", AI_DAILY_LIMIT: "12" }), null);
});

test("une photo coûte 3 messages", () => {
  assert.equal(coutMessage({ images: 0 }, {}), 1);
  assert.equal(coutMessage({ images: 2 }, {}), 3);
});

test("paywall : actif seulement si un paiement est configuré", () => {
  assert.equal(paywallActif({}), false);
  assert.equal(paywallActif({ PAYMENT_PROVIDER: "wave" }), true);
  assert.equal(paywallActif({ PAYMENT_PROVIDER: "wave", PAYWALL: "off" }), false);
  assert.equal(droitsPour("gratuit", {}).contenuComplet, true);
  assert.equal(droitsPour("gratuit", { PAYMENT_PROVIDER: "wave" }).contenuComplet, false);
  assert.equal(droitsPour("premium", { PAYMENT_PROVIDER: "wave" }).contenuComplet, true);
});

test("plan effectif selon la fin du pass", () => {
  const now = Date.parse("2026-12-09T12:00:00Z");
  assert.equal(planDepuisAbonnement(false, "2027-01-01T00:00:00Z", now), "essai");
  assert.equal(planDepuisAbonnement(true, null, now), "gratuit");
  assert.equal(planDepuisAbonnement(true, "2026-12-01T00:00:00Z", now), "gratuit");
  assert.equal(planDepuisAbonnement(true, "2027-01-01T00:00:00Z", now), "premium");
});

test("chapitres d'essai : les 2 premiers de chaque niveau × matière × série", () => {
  const chapitres = [
    { id: "l1", niveau: "terminale", matiere: "maths", series: ["L"], ordre: 1, slug: "a" },
    { id: "l2", niveau: "terminale", matiere: "maths", series: ["L"], ordre: 2, slug: "b" },
    { id: "l3", niveau: "terminale", matiere: "maths", series: ["L"], ordre: 3, slug: "c" },
    { id: "s1", niveau: "terminale", matiere: "maths", series: ["S2"], ordre: 4, slug: "d" },
    { id: "s2", niveau: "terminale", matiere: "maths", series: ["S2"], ordre: 9, slug: "e" },
    { id: "s3", niveau: "terminale", matiere: "maths", series: ["S2"], ordre: 10, slug: "f" },
    { id: "b1", niveau: "3eme", matiere: "maths", series: [], ordre: 1, slug: "g" },
  ];
  assert.deepEqual([...idsChapitresEssai(chapitres, 2)].sort(), ["b1", "l1", "l2", "s1", "s2"]);
});
