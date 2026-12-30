import assert from "node:assert/strict";
import test from "node:test";

import { getChapitres } from "@/lib/content/loader";
import { melangerQuestion, ordreFixe } from "@/lib/content/quiz";

const questions = getChapitres().flatMap((chapitre) => chapitre.quiz);

test("le mélange garde les choix et suit la bonne réponse", () => {
  for (const question of questions) {
    const melangee = melangerQuestion(question, 0);
    assert.deepEqual([...melangee.options].sort(), [...question.options].sort());
    assert.equal(
      melangee.options[melangee.bonneReponse],
      question.options[question.bonneReponse],
    );
  }
});

test("la bonne réponse ne se devine plus à sa place", () => {
  const quatre = questions.filter((question) => question.options.length === 4);
  for (const essai of [0, 1]) {
    const places = [0, 0, 0, 0];
    for (const question of quatre) places[melangerQuestion(question, essai).bonneReponse] += 1;
    for (const nombre of places) {
      const part = nombre / quatre.length;
      assert.ok(part > 0.22 && part < 0.28, `répartition : ${places.join(", ")}`);
    }
  }
});

test("même ordre au même essai, autre ordre en recommençant", () => {
  const libres = questions.filter((question) => !ordreFixe(question)).slice(0, 200);
  const ordres = (essai: number) =>
    libres.map((question) => melangerQuestion(question, essai).options.join("|"));
  assert.deepEqual(ordres(0), ordres(0));
  assert.notDeepEqual(ordres(0), ordres(1));
});

test("une explication qui cite une position garde l'ordre écrit", () => {
  const question = {
    id: "q",
    enonce: "Quelle droite ?",
    options: ["a", "b", "c", "d"],
    bonneReponse: 1,
    explication: "La première option mélange point et vecteur.",
  };
  assert.equal(melangerQuestion(question, 0), question);
  assert.equal(melangerQuestion({ ...question, explication: "La proposition 4 est fausse." }, 3).bonneReponse, 1);
  assert.ok(questions.filter(ordreFixe).length < questions.length * 0.02);
});
