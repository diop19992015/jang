import assert from "node:assert/strict";
import test from "node:test";

import {
  DEMANDE_VIDE,
  PAR_GROUPE,
  correspond,
  lireDemande,
  organiserEleves,
  type LigneEleve,
} from "@/lib/admin/groupes-eleves";

let n = 0;
function eleve(champs: Partial<LigneEleve> = {}): LigneEleve {
  n += 1;
  return {
    id: `id-${n}`,
    numero: `0000-${String(n).padStart(4, "0")}`,
    email: `eleve${n}@test.local`,
    telephone: "",
    nom: `Élève ${n}`,
    prenom: "",
    premium: false,
    niveau: "terminale",
    serie: "S2",
    ...champs,
  };
}

const CLASSE = [
  eleve({ nom: "Zeynab Fall" }),
  eleve({ nom: "Awa Ndèye Diop", email: "awa@test.local", numero: "8F3A-21C4" }),
  eleve({ nom: "", email: "" }),
  eleve({ serie: "S1" }),
  eleve({ serie: "L2" }),
  eleve({ serie: null }),
  eleve({ niveau: "seconde", serie: "S2" }),
  eleve({ niveau: "3eme", serie: null, email: "", telephone: "221700000000" }),
  eleve({ niveau: null, serie: null }),
];

test("groupes : par niveau puis par série, avec les élèves sans série ou sans niveau à part", () => {
  const liste = organiserEleves(CLASSE, DEMANDE_VIDE);
  assert.deepEqual(
    liste.groupes.map(({ cle, nombre }) => [cle, nombre]),
    [
      ["3eme", 1],
      ["seconde-S2", 1],
      ["terminale-S1", 1],
      ["terminale-S2", 3],
      ["terminale-L2", 1],
      ["terminale-sans", 1],
      ["sans", 1],
    ],
  );
  assert.equal(liste.total, CLASSE.length);
  assert.equal(liste.trouves, CLASSE.length);
  assert.equal(liste.groupes.reduce((somme, { nombre }) => somme + nombre, 0), CLASSE.length);
  // Par nom, les élèves sans nom à la fin.
  assert.deepEqual(liste.groupes[3].eleves.map(({ nom }) => nom), ["Awa Ndèye Diop", "Zeynab Fall", ""]);
});

test("filtres : niveau, série, ou les deux ; les totaux des boutons suivent", () => {
  const filtrer = (demande: object) => organiserEleves(CLASSE, { ...DEMANDE_VIDE, ...demande });
  const terminale = filtrer({ niveau: "terminale" });
  assert.equal(terminale.trouves, 6);
  assert.equal(terminale.tousNiveaux, CLASSE.length);
  assert.deepEqual(terminale.series, [
    { id: "S1", nombre: 1 },
    { id: "S2", nombre: 3 },
    { id: "L2", nombre: 1 },
    { id: "sans", nombre: 1 },
  ]);
  assert.deepEqual(filtrer({ serie: "S2" }).groupes.map(({ cle }) => cle), ["seconde-S2", "terminale-S2"]);
  assert.deepEqual(filtrer({ niveau: "terminale", serie: "S2" }).groupes.map(({ cle }) => cle), ["terminale-S2"]);
  // Un élève de 3ème n'a pas de série : il n'est pas « à préciser ».
  assert.deepEqual(filtrer({ serie: "sans" }).groupes.map(({ cle }) => cle), ["terminale-sans"]);
  assert.deepEqual(filtrer({ niveau: "sans" }).groupes.map(({ cle }) => cle), ["sans"]);
  assert.deepEqual(filtrer({ niveau: "3eme" }).series, []);
});

test("recherche : accents, morceaux de mots, e-mail, téléphone et numéro d'élève", () => {
  const [, awa] = CLASSE;
  for (const saisie of ["", "ndeye", "DIOP awa", "awa@test", "8f3a-21c4", "n° 8F3A 21C4", "21c4"]) {
    assert.equal(correspond(awa, saisie), true, saisie);
  }
  assert.equal(correspond(awa, "awa fall"), false);
  const telephone = CLASSE[7];
  assert.equal(correspond(telephone, "70 000 00 00"), true);
  assert.equal(correspond(telephone, "+221 70 000 00 00"), true);
  assert.equal(correspond(telephone, "77 000"), false);

  const liste = organiserEleves(CLASSE, { ...DEMANDE_VIDE, recherche: "awa" });
  assert.deepEqual([liste.total, liste.trouves, liste.groupes.length], [CLASSE.length, 1, 1]);
  assert.equal(liste.niveaux.find(({ id }) => id === "terminale")?.nombre, 1);
});

test("beaucoup d'élèves : le groupe est coupé, son total reste exact, « voir plus » le déplie", () => {
  const eleves = Array.from({ length: 1500 }, () => eleve());
  const debut = organiserEleves(eleves, DEMANDE_VIDE).groupes[0];
  assert.deepEqual([debut.nombre, debut.eleves.length], [1500, PAR_GROUPE]);
  const suite = organiserEleves(eleves, { ...DEMANDE_VIDE, limites: { "terminale-S2": 70 } }).groupes[0];
  assert.equal(suite.eleves.length, 70);
  assert.deepEqual(suite.eleves.slice(0, PAR_GROUPE), debut.eleves);
});

test("demande du navigateur : les valeurs inconnues sont ignorées", () => {
  assert.deepEqual(lireDemande(null), DEMANDE_VIDE);
  assert.deepEqual(
    lireDemande({ recherche: ` ${"a".repeat(200)}`, niveau: "cp", serie: "S9", limites: { a: -1, b: "9", c: 40 } }),
    { recherche: "a".repeat(100), niveau: null, serie: null, limites: { c: 40 } },
  );
  assert.deepEqual(lireDemande({ niveau: "sans", serie: "Lp1" }), { ...DEMANDE_VIDE, niveau: "sans", serie: "Lp1" });
});
