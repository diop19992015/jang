import assert from "node:assert/strict";
import test from "node:test";

import { choisirQuizDuJour } from "@/lib/quiz-du-jour";
import type { ChapterMeta } from "@/lib/types";

const chapitre = (id: string, matiere: string, ordre: number, hasQuiz = true) =>
  ({ id, matiere, ordre, hasQuiz, enPreparation: false }) as ChapterMeta;

const liste = [
  chapitre("m1", "maths", 1),
  chapitre("m2", "maths", 2),
  chapitre("s1", "svt", 1),
  chapitre("s2", "svt", 2),
  chapitre("h0", "histoire", 1, false),
];
const vide = { statuts: {}, visites: {} };
const jours = Array.from({ length: 40 }, (_, i) => `2027-01-${String(i + 1).padStart(2, "0")}`);

test("aucun quiz disponible : rien à proposer", () => {
  assert.equal(choisirQuizDuJour([liste[4]], vide, jours[0], null), null);
});

test("un élève qui débute est interrogé sur un premier chapitre", () => {
  const vus = new Set(jours.map((jour) => choisirQuizDuJour(liste, vide, jour, null)?.id));
  assert.deepEqual([...vus].sort(), ["m1", "s1"]);
});

test("les chapitres déjà ouverts passent avant les autres", () => {
  const progress = { statuts: {}, visites: { m2: "x", s2: "x" } };
  const vus = new Set(jours.map((jour) => choisirQuizDuJour(liste, progress, jour, null)?.id));
  assert.deepEqual([...vus].sort(), ["m2", "s2"]);
});

test("le quiz ne change pas dans la journée, ni deux jours de suite", () => {
  const progress = { statuts: {}, visites: { m1: "x", m2: "x", s2: "x" } };
  for (const jour of jours) {
    assert.equal(choisirQuizDuJour(liste, progress, jour, { date: jour, id: "s1" })?.id, "s1");
    assert.notEqual(choisirQuizDuJour(liste, progress, jour, { date: "veille", id: "m2" })?.id, "m2");
  }
});

test("un tirage d'un autre programme est ignoré", () => {
  const choix = choisirQuizDuJour(liste, vide, jours[0], { date: jours[0], id: "inconnu" });
  assert.ok(choix && liste.includes(choix));
});
