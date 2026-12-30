import assert from "node:assert/strict";
import test from "node:test";

import {
  lireNiveau,
  lireSerie,
  organiserContenus,
  resumeSeries,
  verifierCreation,
  type ChapitreRange,
} from "@/lib/admin/organisation";
import { getTousChapitres } from "@/lib/content/loader";
import { SERIES } from "@/lib/types";

const chapitre = (overrides: Partial<ChapitreRange>): ChapitreRange => ({
  id: overrides.slug ?? "c",
  niveau: "terminale",
  matiere: "maths",
  series: [...SERIES],
  slug: "c",
  titre: "Chapitre",
  ordre: 1,
  statut: "publie",
  enPreparation: false,
  hasResume: true,
  hasCours: true,
  ...overrides,
});

test("les séries d'un chapitre se résument par famille", () => {
  assert.equal(resumeSeries([...SERIES], "terminale"), "Toutes les séries");
  assert.equal(resumeSeries([], "terminale"), "Toutes les séries");
  assert.equal(resumeSeries(["S1", "S2", "S3", "S4", "S5"], "terminale"), "Séries S");
  assert.equal(resumeSeries(["L1a", "L1b", "Lp1", "L2", "LA", "STEG"], "terminale"), "Séries L · STEG");
  assert.equal(resumeSeries(["S1", "S3", "STIDD"], "terminale"), "S1 · S3 · STIDD");
  assert.equal(resumeSeries(["Lp1"], "premiere"), "L'1");
  assert.equal(resumeSeries([], "3eme"), "Pas de série");
});

test("les paramètres d'URL invalides retombent sur Terminale, toutes séries", () => {
  assert.equal(lireNiveau("n'importe"), "terminale");
  assert.equal(lireNiveau("3eme"), "3eme");
  assert.equal(lireSerie("S2", "terminale"), "S2");
  assert.equal(lireSerie("S2", "3eme"), null, "la 3ème n'a pas de série");
  assert.equal(lireSerie("Z9", "terminale"), null);
});

test("rangement : série choisie, matières dans l'ordre, chapitres dans l'ordre du programme", () => {
  const chapitres = [
    chapitre({ slug: "svt-2", matiere: "svt", series: ["S2"], ordre: 2 }),
    chapitre({ slug: "svt-1", matiere: "svt", series: ["S2"], ordre: 1 }),
    chapitre({ slug: "maths-s1", matiere: "maths", series: ["S1", "S3"] }),
    chapitre({ slug: "maths-s2", matiere: "maths", series: ["S2", "S4", "S5"] }),
    chapitre({ slug: "philo", matiere: "philosophie" }),
    chapitre({ slug: "philo-1ere", niveau: "premiere", matiere: "philosophie", statut: "brouillon" }),
  ];
  const vue = organiserContenus(chapitres, { niveau: "terminale", serie: "S2" });
  assert.deepEqual(
    vue.groupes.map((g) => [g.matiere, g.chapitres.map((c) => c.slug)]),
    [
      ["maths", ["maths-s2"]],
      ["svt", ["svt-1", "svt-2"]],
      ["philosophie", ["philo"]],
    ],
  );
  assert.equal(vue.parSerie.S1, 2, "maths S1 + philosophie");
  assert.equal(vue.parNiveau.premiere, 1);

  const premiere = organiserContenus(chapitres, { niveau: "premiere", serie: null });
  assert.equal(premiere.groupes[0].horsProgramme, true);
  assert.deepEqual(premiere.aVerifier[0].raisons, ["hors-programme", "brouillon"]);
});

test("la recherche ignore accents et majuscules", () => {
  const vue = organiserContenus([chapitre({ titre: "Équations différentielles" })], {
    niveau: "terminale",
    serie: null,
    recherche: "equations DIFF",
  });
  assert.equal(vue.total, 1);
});

test("une création hors programme ou sans série est refusée", () => {
  assert.match(verifierCreation({ niveau: "3eme", matiere: "latin", series: [] }) ?? "", /programme/);
  assert.match(verifierCreation({ niveau: "terminale", matiere: "maths", series: [] }) ?? "", /série/);
  assert.match(verifierCreation({ niveau: "terminale", matiere: "maths", series: ["S9"] }) ?? "", /inconnue/);
  assert.equal(verifierCreation({ niveau: "terminale", matiere: "maths", series: ["S1"] }), null);
  assert.equal(verifierCreation({ niveau: "3eme", matiere: "maths", series: [] }), null);
});

test("les vrais contenus se rangent tous : chaque chapitre apparaît une fois, rien d'inattendu", () => {
  const tous = getTousChapitres();
  let total = 0;
  for (const niveau of ["3eme", "seconde", "premiere", "terminale"] as const) {
    const vue = organiserContenus(tous, { niveau, serie: null });
    total += vue.total;
    const ids = vue.groupes.flatMap((g) => g.chapitres.map((c) => c.id));
    assert.equal(new Set(ids).size, ids.length, `${niveau} : chapitre en double`);
    // Seuls des brouillons peuvent être hors programme (philosophie de Première).
    for (const groupe of vue.groupes.filter((g) => g.horsProgramme)) {
      assert.ok(groupe.chapitres.every((c) => c.statut === "brouillon"), `${niveau}/${groupe.matiere}`);
    }
  }
  assert.equal(total, tous.length);
});
