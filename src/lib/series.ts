import type { MatiereId, SerieId } from "@/lib/types";

/** Courte présentation de chaque série (choix de la série, réglages). */
export const SERIE_DETAIL: Record<SerieId, string> = {
  L1a: "Lettres classiques : grec et latin (ou arabe classique), français et philosophie dominants.",
  L1b: "Lettres : latin ou arabe classique, deux langues vivantes, français et philosophie dominants.",
  Lp1: "Langues modernes : LV1 et LV2 renforcées (oral de LV1), français dominant.",
  L2: "Sciences sociales : histoire-géographie et philosophie dominantes, sciences et économie (option).",
  LA: "Franco-arabe : langue et littérature arabes, civilisation arabo-islamique, français en LV1.",
  S1: "Sciences exactes : maths et physique-chimie renforcées.",
  S2: "Sciences expérimentales : SVT dominante, avec maths et physique-chimie.",
  S3: "Sciences et techniques (lycée technique) : maths, physique-chimie et technologie.",
  S4: "Sciences et technologies de l’agriculture et de l’environnement.",
  S5: "Sciences et technologies du produit agroalimentaire.",
  STEG: "Économie et gestion : gestion comptable et financière, économie et maths dominantes.",
  STIDD: "Technologie industrielle (ex-T1 et T2) : maths, physique-chimie et technologie.",
};

/** Une épreuve du premier groupe du BAC pour une série. */
export interface EpreuveBac {
  libelle: string;
  coefficient: number;
  /** Matière dominante (au sens de l'Office du bac). */
  dominante: boolean;
  /** Matière Kayjang correspondante, si l'épreuve est couverte. */
  matiere?: MatiereId;
  /** Autres matières Kayjang qui préparent la même épreuve (option au choix). */
  alternatives?: MatiereId[];
  /** Coefficient de l'épreuve orale associée, s'il y en a une. */
  oral?: number;
  /** Précision : épreuve au choix, oral… */
  note?: string;
}

/**
 * Épreuves du premier groupe du BAC des séries littéraires, d'après les
 * tableaux de l'Office du bac (relevés par samabac.sn, recoupés avec
 * senebac.com et les en-têtes des sujets officiels 2024-2026).
 * Éducation physique : notée à part, hors de ce tableau.
 */
export const EPREUVES_BAC_L: Partial<Record<SerieId, EpreuveBac[]>> = {
  L1a: [
    { libelle: "Français", coefficient: 6, dominante: true, matiere: "francais" },
    { libelle: "Philosophie", coefficient: 6, dominante: true, matiere: "philosophie" },
    { libelle: "Grec", coefficient: 5, dominante: true, matiere: "grec" },
    { libelle: "Latin ou arabe classique", coefficient: 5, dominante: true, matiere: "latin", alternatives: ["arabe"], note: "latin ou arabe sur Kayjang" },
    { libelle: "Histoire-géographie", coefficient: 2, dominante: false, matiere: "histoire" },
    { libelle: "Langue vivante 1", coefficient: 2, dominante: false, matiere: "anglais", note: "anglais sur Kayjang" },
    { libelle: "Mathématiques", coefficient: 2, dominante: false, matiere: "maths" },
  ],
  L1b: [
    { libelle: "Français", coefficient: 6, dominante: true, matiere: "francais" },
    { libelle: "Philosophie", coefficient: 6, dominante: true, matiere: "philosophie" },
    { libelle: "Latin ou arabe classique", coefficient: 5, dominante: true, matiere: "latin", alternatives: ["arabe"], note: "latin ou arabe sur Kayjang" },
    { libelle: "Langue vivante 1", coefficient: 3, dominante: false, matiere: "anglais", note: "anglais sur Kayjang" },
    { libelle: "Histoire-géographie", coefficient: 2, dominante: false, matiere: "histoire" },
    { libelle: "Langue vivante 2", coefficient: 2, dominante: false, matiere: "espagnol", note: "espagnol sur Kayjang" },
    { libelle: "Mathématiques", coefficient: 2, dominante: false, matiere: "maths" },
  ],
  Lp1: [
    { libelle: "Français", coefficient: 6, dominante: true, matiere: "francais" },
    { libelle: "Philosophie", coefficient: 4, dominante: true, matiere: "philosophie" },
    { libelle: "Langue vivante 1", coefficient: 4, dominante: true, matiere: "anglais", oral: 2, note: "anglais sur Kayjang ; plus un oral, coef 2" },
    { libelle: "Langue vivante 2", coefficient: 4, dominante: true, matiere: "espagnol", note: "espagnol sur Kayjang" },
    { libelle: "Histoire-géographie", coefficient: 2, dominante: false, matiere: "histoire" },
    { libelle: "Mathématiques", coefficient: 2, dominante: false, matiere: "maths" },
  ],
  L2: [
    { libelle: "Philosophie", coefficient: 6, dominante: true, matiere: "philosophie" },
    { libelle: "Histoire-géographie", coefficient: 6, dominante: true, matiere: "histoire" },
    { libelle: "Français", coefficient: 5, dominante: true, matiere: "francais" },
    { libelle: "Langue vivante 1", coefficient: 4, dominante: true, matiere: "anglais", note: "anglais sur Kayjang" },
    { libelle: "Langue vivante 2 ou économie", coefficient: 2, dominante: false, matiere: "economie", alternatives: ["espagnol"], note: "au choix" },
    { libelle: "Sciences physiques ou SVT", coefficient: 2, dominante: false, matiere: "pc", note: "au choix" },
    { libelle: "Mathématiques", coefficient: 2, dominante: false, matiere: "maths" },
  ],
  LA: [
    { libelle: "Langue et littérature arabes", coefficient: 6, dominante: true, matiere: "arabe" },
    { libelle: "Philosophie", coefficient: 6, dominante: true, matiere: "philosophie" },
    { libelle: "Histoire-géographie", coefficient: 4, dominante: true, matiere: "histoire" },
    { libelle: "Français (langue vivante 1)", coefficient: 3, dominante: false, matiere: "francais", oral: 1, note: "plus un oral, coef 1" },
    { libelle: "Anglais (langue vivante 2)", coefficient: 2, dominante: false, matiere: "anglais" },
    { libelle: "Civilisation arabo-islamique", coefficient: 2, dominante: false, matiere: "civilisation" },
    { libelle: "Mathématiques", coefficient: 2, dominante: false, matiere: "maths" },
  ],
};

/** Coefficient au BAC d'une matière Kayjang dans une série (si connu). */
export function coefficientBac(serie: SerieId | null, matiere: MatiereId): number | null {
  if (!serie) return null;
  const epreuves = EPREUVES_BAC_L[serie];
  if (!epreuves) return null;
  const cible = matiere === "geographie" ? "histoire" : matiere === "svt" ? "pc" : matiere;
  const epreuve =
    epreuves.find((e) => e.matiere === cible) ??
    epreuves.find((e) => e.alternatives?.includes(cible));
  return epreuve?.coefficient ?? null;
}
