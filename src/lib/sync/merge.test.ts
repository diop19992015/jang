import assert from "node:assert/strict";
import test from "node:test";

import { mergeNotes, mergeProfile, mergeProgress } from "@/lib/sync/merge";

test("progression : statut le plus avancé, quiz le plus récent, jours réunis", () => {
  const telephone = {
    statuts: { a: "maitrise", b: "en-cours" },
    visites: { a: "2026-12-01" },
    quiz: { a: { score: 50, total: 4, at: "2026-12-01" } },
    jours: ["2026-12-01"],
    revisions: ["a"],
  };
  const ordinateur = {
    statuts: { a: "en-cours", c: "a-faire" },
    visites: { a: "2026-12-05" },
    quiz: { a: { score: 100, total: 4, at: "2026-12-05" } },
    jours: ["2026-12-05", "2026-12-01"],
    revisions: ["c"],
  };
  const merged = mergeProgress(telephone, ordinateur);
  assert.deepEqual(merged.statuts, { a: "maitrise", b: "en-cours", c: "a-faire" });
  assert.equal(merged.visites.a, "2026-12-05");
  assert.equal(merged.quiz.a.score, 100);
  assert.deepEqual(merged.jours, ["2026-12-01", "2026-12-05"]);
  assert.deepEqual(merged.revisions.sort(), ["a", "c"]);
  assert.deepEqual(mergeProgress(telephone, ordinateur), mergeProgress(merged, ordinateur));
});

test("progression : données abîmées ignorées", () => {
  const merged = mergeProgress({ statuts: { a: "n'importe" }, jours: "x" }, null);
  assert.deepEqual(merged, { statuts: {}, visites: {}, quiz: {}, jours: [], revisions: [] });
});

const note = (id: string, updatedAt: string, contenu = id) => ({
  id,
  titre: id,
  contenu,
  etiquettes: [],
  chapitreId: null,
  couleur: "neutre" as const,
  epinglee: false,
  createdAt: "2026-12-01",
  updatedAt,
});

test("notes : la version la plus récente gagne", () => {
  const merged = mergeNotes(
    { notes: [note("n1", "2026-12-02", "ancien")], supprimees: {} },
    { notes: [note("n1", "2026-12-03", "récent"), note("n2", "2026-12-01")], supprimees: {} },
  );
  assert.deepEqual(
    merged.notes.map((item) => [item.id, item.contenu]),
    [
      ["n1", "récent"],
      ["n2", "n2"],
    ],
  );
});

test("notes : une suppression plus récente se propage", () => {
  const recent = new Date().toISOString();
  const merged = mergeNotes(
    { notes: [], supprimees: { n1: recent } },
    { notes: [note("n1", "2026-12-01")], supprimees: {} },
  );
  assert.deepEqual(merged.notes, []);
  assert.equal(merged.supprimees.n1, recent);
});

test("notes : modifiée après suppression, elle revient", () => {
  const merged = mergeNotes(
    { notes: [], supprimees: { n1: "2026-12-01T00:00:00Z" } },
    { notes: [note("n1", "2026-12-02T00:00:00Z")], supprimees: {} },
  );
  assert.equal(merged.notes.length, 1);
});

test("profil : celui de l'appareil prime, sinon celui du compte", () => {
  const local = { niveau: "terminale", prenom: "Awa" };
  const distant = { niveau: "3eme", prenom: "Awa" };
  assert.equal(mergeProfile(local, distant)?.niveau, "terminale");
  assert.equal(mergeProfile(null, distant)?.niveau, "3eme");
  assert.equal(mergeProfile({ niveau: "cp" }, null), null);
});
