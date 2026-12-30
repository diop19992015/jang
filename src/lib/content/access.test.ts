import assert from "node:assert/strict";
import test from "node:test";

import { droitsPour } from "@/lib/billing/plans";
import {
  chapitrePourDroits,
  exercicePourDroits,
  retirerCorriges,
  verrouChapitre,
} from "@/lib/content/access";
import { getChapitres } from "@/lib/content/loader";

const PAYANT = { PAYMENT_PROVIDER: "paydunya" };
const chapitre = getChapitres().find(
  (item) =>
    item.resume &&
    item.cours &&
    item.quiz.length > 0 &&
    item.exercices.length > 1 &&
    item.exercices.every((exercice) => exercice.solution && exercice.indices.length > 0),
)!;

test("sans compte : rien du chapitre ni des exercices n'est envoyé", () => {
  assert.ok(chapitre, "contenu de test introuvable");
  const visiteur = droitsPour("essai", {});
  const vu = chapitrePourDroits(chapitre, visiteur);
  assert.equal(vu.chapitreVerrouille, "compte");
  assert.equal(vu.resume, "");
  assert.equal(vu.cours, "");
  assert.equal(vu.formules, "");
  assert.deepEqual(vu.quiz, []);
  // Même règle pour les exercices chargés à la demande (/api/exercices).
  for (const exercice of [
    ...vu.exercices,
    ...chapitre.exercices.map((item) => exercicePourDroits(item, visiteur)),
  ]) {
    assert.equal(exercice.exerciceVerrouille, "compte");
    assert.equal(exercice.enonce, "");
    assert.equal(exercice.solution, "");
    assert.deepEqual(exercice.indices, []);
  }
});

test("compte gratuit : tout s'ouvre, sauf les corrigés après le premier exercice", () => {
  const gratuit = droitsPour("gratuit", PAYANT);
  const vu = chapitrePourDroits(chapitre, gratuit);
  assert.equal(vu.chapitreVerrouille, undefined);
  assert.equal(vu.resume, chapitre.resume);
  assert.equal(vu.cours, chapitre.cours);
  assert.equal(vu.formules, chapitre.formules);
  assert.equal(vu.quiz.length, chapitre.quiz.length);

  vu.exercices.forEach((exercice, index) => {
    const complet = chapitre.exercices[index];
    assert.equal(exercice.enonce, complet.enonce);
    assert.deepEqual(exercice.indices, complet.indices);
    assert.equal(exercice.solution, index === 0 ? complet.solution : "");
    assert.equal(exercice.solutionVerrouillee, index === 0 ? undefined : true);
    // L'exercice chargé seul suit exactement la même règle.
    assert.deepEqual(exercicePourDroits(complet, gratuit), exercice);
  });
});

test("Premium, paywall inactif ou comptes fermés : tous les corrigés", () => {
  for (const droits of [
    droitsPour("premium", PAYANT),
    droitsPour("gratuit", {}),
    droitsPour("essai", {}, false),
  ]) {
    assert.deepEqual(chapitrePourDroits(chapitre, droits), chapitre);
    for (const exercice of chapitre.exercices) {
      assert.deepEqual(exercicePourDroits(exercice, droits), exercice);
    }
  }
});

test("un compte n'ouvre que son niveau et sa série, même en Premium", () => {
  const chapitres = getChapitres();
  const s2 = droitsPour("premium", PAYANT, true, { niveau: "terminale", serie: "S2" });
  const dedans = chapitres.find((c) => c.niveau === "terminale" && c.series.includes("S2"))!;
  const autreSerie = chapitres.find(
    (c) => c.niveau === "terminale" && c.series.length > 0 && !c.series.includes("S2"),
  )!;
  const autreNiveau = chapitres.find((c) => c.niveau === "premiere" && c.series.includes("S2"))!;
  assert.ok(dedans && autreSerie && autreNiveau, "contenu de test introuvable");

  assert.deepEqual(chapitrePourDroits(dedans, s2), dedans);
  for (const ferme of [autreSerie, autreNiveau]) {
    const vu = chapitrePourDroits(ferme, s2);
    assert.equal(vu.chapitreVerrouille, "hors-parcours");
    assert.equal(vu.resume + vu.cours + vu.formules, "");
    assert.deepEqual(vu.quiz, []);
    for (const exercice of ferme.exercices) {
      const seul = exercicePourDroits(exercice, s2);
      assert.equal(seul.exerciceVerrouille, "hors-parcours");
      assert.equal(seul.enonce + seul.solution, "");
    }
  }
});

test("niveau à choisir ou base injoignable : rien ne s'ouvre", () => {
  assert.equal(verrouChapitre(chapitre, droitsPour("gratuit", {}, true, "a-choisir")), "parcours");
  assert.equal(
    verrouChapitre(chapitre, droitsPour("gratuit", {}, true, "indisponible")),
    "indisponible",
  );
});

test("annales : un compte gratuit reçoit tout le sujet, aucun corrigé", () => {
  const annales = getChapitres().filter((c) => c.matiere === "annales");
  assert.ok(annales.length > 70);
  const gratuit = droitsPour("gratuit", PAYANT);
  const premium = droitsPour("premium", PAYANT);
  for (const annale of annales) {
    const vu = chapitrePourDroits(annale, gratuit);
    assert.equal(vu.corrigeVerrouille, true, annale.id);
    assert.equal(vu.resume, "");
    assert.doesNotMatch(vu.cours, /^#{1,6} .*corrigé(?![a-zà-ÿ])/im, annale.id);
    // Le début du cours, avec le sujet, reste mot pour mot.
    assert.ok(vu.cours.length > 700 && annale.cours.startsWith(vu.cours.slice(0, 700)), annale.id);
    for (const exercice of vu.exercices) {
      assert.equal(exercice.solution, "");
      assert.ok(exercice.enonce);
    }
    for (const exercice of annale.exercices) {
      assert.equal(exercicePourDroits(exercice, gratuit).solution, "");
    }
    assert.deepEqual(chapitrePourDroits(annale, premium), annale);
  }
});

test("retirer les corrigés laisse les parties suivantes et « corriger l'erreur »", () => {
  const cours = [
    "# Sujet", "## Partie 1", "### F. Corriger l'erreur", "texte",
    "### Exercice 1 — corrigé", "secret", "#### Détail", "secret",
    "## Partie 2", "suite", "## Corrigé du BAC 2024", "### Exercice 2", "secret",
  ].join("\n");
  assert.equal(
    retirerCorriges(cours),
    ["# Sujet", "## Partie 1", "### F. Corriger l'erreur", "texte", "## Partie 2", "suite"].join("\n"),
  );
});
