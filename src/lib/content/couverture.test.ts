import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { SERIES, lireSeries, type MatiereId, type SerieId } from "../types";

/**
 * Garde-fou : aucune série ne doit se retrouver sans les matières de son
 * programme. On lit directement les en-têtes des chapitres publiés.
 */
const RACINE = path.join(process.cwd(), "src", "content");
const NIVEAUX = ["seconde", "premiere", "terminale"] as const;

interface Chapitre {
  niveau: string;
  matiere: string;
  series: SerieId[];
}

function lireChapitres(): Chapitre[] {
  const chapitres: Chapitre[] = [];
  for (const niveau of NIVEAUX) {
    for (const matiere of fs.readdirSync(path.join(RACINE, niveau))) {
      const dossier = path.join(RACINE, niveau, matiere);
      if (!fs.statSync(dossier).isDirectory()) continue;
      for (const slug of fs.readdirSync(dossier)) {
        const fichier = path.join(dossier, slug, "chapitre.md");
        if (!fs.existsSync(fichier)) continue;
        const entete = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(fichier, "utf8"))?.[1] ?? "";
        const statut = /^statut:\s*(\S+)/m.exec(entete)?.[1] ?? "publie";
        if (statut !== "publie") continue;
        const brut = /^series?:\s*(.*)$/m.exec(entete)?.[1] ?? "";
        const series = brut.split(/[,;]/).flatMap((s) => (s.trim() ? lireSeries(s) : []));
        chapitres.push({ niveau, matiere, series });
      }
    }
  }
  return chapitres;
}

/** Matières attendues pour chaque série, de la Seconde à la Terminale. */
function matieresAttendues(serie: SerieId, niveau: (typeof NIVEAUX)[number]): MatiereId[] {
  const tronc: MatiereId[] = ["francais", "maths", "histoire", "geographie", "anglais"];
  if (niveau === "terminale") tronc.push("philosophie");
  const specialite: MatiereId[] = [];
  if (niveau === "terminale") {
    if (serie === "S3" || serie === "STIDD") specialite.push("construction");
    if (serie === "S4") specialite.push("agronomie");
    if (serie === "S5") specialite.push("agroalimentaire");
    if (serie === "STEG") specialite.push("droit", "management", "informatique");
  }
  if (serie.startsWith("S") && serie !== "STEG" && serie !== "STIDD") return [...tronc, "pc", "svt", ...specialite];
  if (serie === "STIDD") return [...tronc, "pc", ...specialite];
  if (serie === "STEG") {
    // Seconde STEG : maths, comptabilité, économie, droit, management,
    // informatique de gestion, français, histoire, géographie, anglais, espagnol.
    // L'informatique de gestion figure aussi en Seconde STEG sur e-jang.
    if (niveau === "seconde") specialite.push("droit", "management", "informatique", "espagnol");
    // Première STEG (plateforme e-jang du ministère) : comptabilité, économie,
    // droit, management, informatique de gestion, maths, français,
    // connaissance du monde contemporain, anglais ; plus l'espagnol (LV2).
    if (niveau === "premiere") specialite.push("droit", "management", "informatique", "espagnol");
    if (niveau === "terminale") specialite.push("espagnol");
    return [...tronc, "economie", "gestion", ...specialite];
  }
  if (serie === "L2") return [...tronc, "economie"];
  return tronc;
}

test("couverture : chaque série a des cours dans toutes les matières de son programme", () => {
  const chapitres = lireChapitres();
  const manques: string[] = [];
  for (const niveau of NIVEAUX) {
    for (const serie of SERIES) {
      for (const matiere of matieresAttendues(serie, niveau)) {
        const visibles = chapitres.filter(
          (c) =>
            c.niveau === niveau &&
            c.matiere === matiere &&
            (c.series.length === 0 || c.series.includes(serie)),
        );
        if (!visibles.length) manques.push(`${niveau} ${serie} ${matiere}`);
      }
    }
  }
  assert.deepEqual(manques, []);
});

test("couverture : les matières de spécialité restent dans leurs séries", () => {
  const reservees: Partial<Record<MatiereId, SerieId[]>> = {
    gestion: ["STEG"],
    construction: ["S3", "STIDD"],
    agronomie: ["S4"],
    agroalimentaire: ["S5"],
    droit: ["STEG"],
    management: ["STEG"],
    informatique: ["STEG"],
  };
  const chapitres = lireChapitres();
  for (const [matiere, series] of Object.entries(reservees)) {
    const liste = chapitres.filter((c) => c.matiere === matiere);
    assert.ok(liste.length >= 2, `${matiere} : au moins 2 chapitres`);
    for (const chapitre of liste) assert.deepEqual(chapitre.series, series, matiere);
  }
});
