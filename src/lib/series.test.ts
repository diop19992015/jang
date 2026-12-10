import assert from "node:assert/strict";
import test from "node:test";

import { EPREUVES_BAC_L, coefficientBac } from "./series";
import { SERIES_L, lireSeries, serieDuProfil } from "./types";

test("séries : « L » du contenu vaut toutes les séries littéraires", () => {
  assert.deepEqual(lireSeries("L"), [...SERIES_L]);
  assert.deepEqual(lireSeries(" L1 "), ["L1a", "L1b"]);
  assert.deepEqual(lireSeries("L'1"), ["Lp1"]);
  assert.deepEqual(lireSeries("L’1"), ["Lp1"]);
  assert.deepEqual(lireSeries("l2"), ["L2"]);
  assert.deepEqual(lireSeries("S1"), ["S1"]);
  assert.deepEqual(lireSeries("X"), []);
});

test("séries : un ancien profil « L » passe en L2, les autres sont gardés", () => {
  assert.equal(serieDuProfil("L"), "L2");
  assert.equal(serieDuProfil("L1a"), "L1a");
  assert.equal(serieDuProfil(null), null);
  assert.equal(serieDuProfil("Z"), null);
});

test("séries : totaux du BAC conformes à l'Office du bac", () => {
  const attendus = { L1a: 560, L1b: 520, Lp1: 480, L2: 540, LA: 520 } as const;
  for (const [serie, total] of Object.entries(attendus)) {
    const epreuves = EPREUVES_BAC_L[serie as keyof typeof attendus] ?? [];
    const points = epreuves.reduce((s, e) => s + (e.coefficient + (e.oral ?? 0)) * 20, 0);
    assert.equal(points, total, serie);
  }
});

test("séries : coefficients par matière", () => {
  assert.equal(coefficientBac("L2", "histoire"), 6);
  assert.equal(coefficientBac("L2", "geographie"), 6);
  assert.equal(coefficientBac("L1a", "philosophie"), 6);
  assert.equal(coefficientBac("Lp1", "philosophie"), 4);
  assert.equal(coefficientBac("L1a", "pc"), null);
  assert.equal(coefficientBac("S1", "maths"), null);
  // Matières propres aux séries littéraires.
  assert.equal(coefficientBac("L1a", "grec"), 5);
  assert.equal(coefficientBac("L1b", "latin"), 5);
  assert.equal(coefficientBac("L1b", "arabe"), 5);
  assert.equal(coefficientBac("LA", "arabe"), 6);
  assert.equal(coefficientBac("LA", "civilisation"), 2);
  assert.equal(coefficientBac("Lp1", "espagnol"), 4);
  assert.equal(coefficientBac("L2", "espagnol"), 2);
  assert.equal(coefficientBac("L2", "grec"), null);
});
