import { ORDRE_MATIERES } from "@/lib/subjects";
import {
  MATIERES_DU_NIVEAU,
  NIVEAUX,
  SERIE_LABELS,
  SERIES,
  SERIES_L,
  SERIES_TECHNO,
  niveauADesSeries,
  type MatiereId,
  type NiveauId,
  type SerieId,
} from "@/lib/types";

/**
 * Rangement des contenus dans l'espace administrateur :
 * niveau → série → matière → chapitres dans l'ordre du programme.
 *
 * La règle de visibilité est celle de l'élève (`getChapitresPour`) : un
 * chapitre sans série est commun à toutes les séries. L'administrateur voit
 * en plus les brouillons.
 */

/** Ce dont le rangement a besoin d'un chapitre (sous-ensemble de `Chapitre`). */
export interface ChapitreRange {
  id: string;
  niveau: NiveauId;
  matiere: MatiereId;
  series: SerieId[];
  slug: string;
  titre: string;
  accroche?: string;
  ordre: number;
  statut: "brouillon" | "publie";
  enPreparation: boolean;
  hasResume: boolean;
  hasCours: boolean;
}

export const SERIES_S = ["S1", "S2", "S3", "S4", "S5"] as const satisfies readonly SerieId[];

/** Familles de séries, dans l'ordre d'affichage. */
export const FAMILLES_SERIES: { libelle: string; series: readonly SerieId[] }[] = [
  { libelle: "Scientifiques", series: SERIES_S },
  { libelle: "Littéraires", series: SERIES_L },
  { libelle: "Technologiques", series: SERIES_TECHNO },
];

/** Lecture d'un paramètre d'URL : niveau valide, Terminale par défaut. */
export function lireNiveau(valeur: string | undefined): NiveauId {
  return (NIVEAUX as readonly string[]).includes(valeur ?? "") ? (valeur as NiveauId) : "terminale";
}

/** Lecture d'un paramètre d'URL : série valide pour ce niveau, sinon aucune (toutes). */
export function lireSerie(valeur: string | undefined, niveau: NiveauId): SerieId | null {
  if (!niveauADesSeries(niveau)) return null;
  return (SERIES as readonly string[]).includes(valeur ?? "") ? (valeur as SerieId) : null;
}

/** Le chapitre est-il proposé aux élèves de cette série ? (sans série : à tous) */
export function visiblePour(chapitre: Pick<ChapitreRange, "series">, serie: SerieId | null): boolean {
  return serie === null || chapitre.series.length === 0 || chapitre.series.includes(serie);
}

/**
 * Résumé lisible des séries d'un chapitre : « Toutes les séries »,
 * « Séries S », « Séries L · STEG », « S1 · S3 · STIDD »…
 */
export function resumeSeries(series: readonly SerieId[], niveau: NiveauId): string {
  if (!niveauADesSeries(niveau)) return "Pas de série";
  if (series.length === 0 || series.length === SERIES.length) return "Toutes les séries";
  const reste = new Set(series);
  const morceaux: string[] = [];
  for (const [famille, libelle] of [
    [SERIES_S, "Séries S"],
    [SERIES_L, "Séries L"],
    [SERIES_TECHNO, "Séries techno"],
  ] as const) {
    if (famille.every((serie) => reste.has(serie))) {
      morceaux.push(libelle);
      famille.forEach((serie) => reste.delete(serie));
    }
  }
  for (const serie of SERIES) if (reste.has(serie)) morceaux.push(SERIE_LABELS[serie]);
  return morceaux.join(" · ");
}

export interface GroupeMatiere<C extends ChapitreRange = ChapitreRange> {
  matiere: MatiereId;
  /** Matière sans programme officiel à ce niveau (voir MATIERES_DU_NIVEAU). */
  horsProgramme: boolean;
  chapitres: C[];
}

export type RaisonVerification = "hors-programme" | "brouillon" | "en-preparation" | "sans-contenu" | "sans-serie";

export const RAISONS: Record<RaisonVerification, string> = {
  "hors-programme": "Matière sans programme officiel à ce niveau : invisible pour les élèves",
  brouillon: "Brouillon : invisible pour les élèves",
  "en-preparation": "Marqué « en préparation »",
  "sans-contenu": "Ni résumé ni cours",
  "sans-serie": "Aucune série cochée : proposé à toutes les séries",
};

export interface Organisation<C extends ChapitreRange = ChapitreRange> {
  niveau: NiveauId;
  serie: SerieId | null;
  /** Chapitres par niveau (tous, brouillons compris). */
  parNiveau: Record<NiveauId, number>;
  /** Chapitres proposés à chaque série du niveau. */
  parSerie: Record<SerieId, number>;
  totalNiveau: number;
  /** Chapitres affichés (après série et recherche). */
  total: number;
  groupes: GroupeMatiere<C>[];
  aVerifier: { chapitre: C; raisons: RaisonVerification[] }[];
}

function normaliser(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export function organiserContenus<C extends ChapitreRange>(
  chapitres: C[],
  options: { niveau: NiveauId; serie: SerieId | null; recherche?: string },
): Organisation<C> {
  const { niveau, serie } = options;
  const aiguille = normaliser((options.recherche ?? "").trim());

  const parNiveau = Object.fromEntries(NIVEAUX.map((n) => [n, 0])) as Record<NiveauId, number>;
  for (const chapitre of chapitres) parNiveau[chapitre.niveau] += 1;

  const duNiveau = chapitres.filter((chapitre) => chapitre.niveau === niveau);
  const parSerie = Object.fromEntries(
    SERIES.map((s) => [s, duNiveau.filter((chapitre) => visiblePour(chapitre, s)).length]),
  ) as Record<SerieId, number>;

  const affiches = duNiveau.filter(
    (chapitre) =>
      visiblePour(chapitre, serie) &&
      (!aiguille ||
        normaliser(`${chapitre.titre} ${chapitre.accroche ?? ""} ${chapitre.slug}`).includes(aiguille)),
  );

  const programme = MATIERES_DU_NIVEAU[niveau];
  const ordreMatiere = (matiere: MatiereId) => {
    const index = ORDRE_MATIERES.indexOf(matiere);
    // Hors programme : à la fin, pour ne pas se mêler aux matières enseignées.
    return (programme.includes(matiere) ? 0 : 1000) + (index === -1 ? 999 : index);
  };

  const groupes = new Map<MatiereId, GroupeMatiere<C>>();
  for (const chapitre of affiches) {
    const groupe = groupes.get(chapitre.matiere) ?? {
      matiere: chapitre.matiere,
      horsProgramme: !programme.includes(chapitre.matiere),
      chapitres: [],
    };
    groupe.chapitres.push(chapitre);
    groupes.set(chapitre.matiere, groupe);
  }
  for (const groupe of groupes.values()) {
    groupe.chapitres.sort((a, b) => a.ordre - b.ordre || a.titre.localeCompare(b.titre, "fr"));
  }

  const aVerifier = affiches.flatMap((chapitre) => {
    const raisons: RaisonVerification[] = [];
    if (!programme.includes(chapitre.matiere)) raisons.push("hors-programme");
    if (chapitre.statut === "brouillon") raisons.push("brouillon");
    if (chapitre.enPreparation) raisons.push("en-preparation");
    if (!chapitre.hasResume && !chapitre.hasCours) raisons.push("sans-contenu");
    if (niveauADesSeries(niveau) && chapitre.series.length === 0) raisons.push("sans-serie");
    return raisons.length ? [{ chapitre, raisons }] : [];
  });

  return {
    niveau,
    serie,
    parNiveau,
    parSerie,
    totalNiveau: duNiveau.length,
    total: affiches.length,
    groupes: [...groupes.values()].sort((a, b) => ordreMatiere(a.matiere) - ordreMatiere(b.matiere)),
    aVerifier,
  };
}

/** Une création de chapitre est-elle cohérente avec le programme ? Message d'erreur, sinon `null`. */
export function verifierCreation(input: {
  niveau: string;
  matiere: string;
  series: string[];
}): string | null {
  if (!(NIVEAUX as readonly string[]).includes(input.niveau)) return "Niveau inconnu.";
  const niveau = input.niveau as NiveauId;
  if (!MATIERES_DU_NIVEAU[niveau].includes(input.matiere as MatiereId)) {
    return "Cette matière n'a pas de programme officiel à ce niveau.";
  }
  const inconnues = input.series.filter((serie) => !(SERIES as readonly string[]).includes(serie));
  if (inconnues.length) return `Série inconnue : ${inconnues.join(", ")}.`;
  if (niveauADesSeries(niveau) && input.series.length === 0) {
    return "Coche au moins une série.";
  }
  return null;
}
