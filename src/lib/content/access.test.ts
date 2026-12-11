import assert from "node:assert/strict";
import test from "node:test";

import { droitsPour } from "@/lib/billing/plans";
import {
  chapitreOuvert,
  chapitrePourDroits,
  chapitresEssai,
  exercicePourDroits,
} from "@/lib/content/access";
import { getChapitres } from "@/lib/content/loader";

const essai = chapitresEssai();
const chapitres = getChapitres().filter(
  (chapitre) => chapitre.resume && chapitre.exercices.length > 0 && chapitre.quiz.length > 0,
);
const ouvert = chapitres.find((chapitre) => essai.has(chapitre.id))!;
const ferme = chapitres.find((chapitre) => !essai.has(chapitre.id))!;

test("droits : la limite invité ne vaut que sans compte et si l'on peut en créer un", () => {
  assert.equal(droitsPour("essai", {}).limiteInvite, true);
  assert.equal(droitsPour("essai", {}, false).limiteInvite, false);
  assert.equal(droitsPour("gratuit", {}).limiteInvite, false);
  assert.equal(droitsPour("premium", {}).limiteInvite, false);
});

test("invité : 2 chapitres par matière, tout ce qui s'y rattache verrouillé ailleurs", () => {
  const invite = droitsPour("essai", {});
  assert.ok(ouvert && ferme, "contenu de test introuvable");

  const libre = chapitrePourDroits(ouvert, invite);
  assert.equal(libre.chapitreVerrouille, undefined);
  assert.equal(libre.resume, ouvert.resume);
  assert.equal(libre.exercices[0].enonce, ouvert.exercices[0].enonce);

  const verrouille = chapitrePourDroits(ferme, invite);
  assert.equal(verrouille.chapitreVerrouille, true);
  assert.equal(verrouille.resume, "");
  assert.equal(verrouille.cours, "");
  assert.equal(verrouille.formules, "");
  assert.deepEqual(verrouille.quiz, []);
  for (const exercice of verrouille.exercices) {
    assert.equal(exercice.exerciceVerrouille, true);
    assert.equal(exercice.enonce, "");
    assert.equal(exercice.solution, "");
    assert.deepEqual(exercice.indices, []);
  }

  // Même règle pour les exercices chargés à la demande (/api/exercices).
  const exercice = exercicePourDroits(ferme.exercices[0], invite);
  assert.equal(exercice.exerciceVerrouille, true);
  assert.equal(exercice.enonce, "");
  assert.equal(chapitreOuvert(invite, ferme.id), false);
});

test("compte gratuit, ou comptes fermés : rien n'est verrouillé par la limite invité", () => {
  for (const droits of [droitsPour("gratuit", {}), droitsPour("essai", {}, false)]) {
    const chapitre = chapitrePourDroits(ferme, droits);
    assert.equal(chapitre.chapitreVerrouille, undefined);
    assert.equal(chapitre.resume, ferme.resume);
    assert.equal(chapitre.quiz.length, ferme.quiz.length);
    assert.equal(chapitre.exercices[0].enonce, ferme.exercices[0].enonce);
  }
});
