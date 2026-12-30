/**
 * Modèle de données de Kayjang.
 *
 * Hiérarchie : Niveau → Série → Matière → Chapitre.
 * La 3ème n'a pas de série ; les séries S1/S2 n'existent qu'au lycée.
 * Ajouter un niveau, une série ou une matière = ajouter une entrée dans
 * les constantes ci-dessous, sans toucher aux pages.
 */

export const NIVEAUX = ["3eme", "seconde", "premiere", "terminale"] as const;
export type NiveauId = (typeof NIVEAUX)[number];

/**
 * Séries du cursus sénégalais.
 *
 * Les séries littéraires sont distinctes car leurs matières diffèrent
 * (épreuves du BAC, Office du bac) :
 * - L1a : grec, latin ou arabe classique ; pas de sciences ni d'économie ;
 * - L1b : latin ou arabe classique, LV2 ;
 * - L'1 (identifiant `Lp1`) : langues vivantes renforcées (LV1 et LV2) ;
 * - L2  : histoire-géographie dominante, sciences de la nature
 *         (physique-chimie ou SVT) et LV2 ou économie ;
 * - LA  : franco-arabe (langue et littérature arabes, civilisation
 *         arabo-islamique ; français en LV1, anglais en LV2).
 * Les mathématiques (épreuve commune), le français, la philosophie et
 * l'histoire-géographie suivent le même programme dans toutes les séries L.
 * Les séries scientifiques et techniques sont distinctes car leurs programmes
 * de mathématiques, de physique-chimie et de SVT diffèrent.
 *
 * Séries technologiques (lycées techniques, orientation par la CNOT) :
 * - STEG  : sciences et technologies de l'économie et de la gestion
 *           (ex-série G) : gestion comptable et financière, économie, maths ;
 * - STIDD : sciences et technologies industrielles du développement durable
 *           (remplace T1 et T2, décret de 2022) : maths, physique-chimie
 *           et technologie industrielle.
 */
export const SERIES = [
  "L1a",
  "L1b",
  "Lp1",
  "L2",
  "LA",
  "S1",
  "S2",
  "S3",
  "S4",
  "S5",
  "STEG",
  "STIDD",
] as const;
export type SerieId = (typeof SERIES)[number];

/** Séries littéraires. */
export const SERIES_L = ["L1a", "L1b", "Lp1", "L2", "LA"] as const satisfies readonly SerieId[];

/** Séries technologiques des lycées techniques. */
export const SERIES_TECHNO = ["STEG", "STIDD"] as const satisfies readonly SerieId[];

export function estSerieTechno(serie: SerieId | null | undefined): boolean {
  return !!serie && (SERIES_TECHNO as readonly string[]).includes(serie);
}

export function estSerieL(serie: SerieId | null | undefined): boolean {
  return !!serie && (SERIES_L as readonly string[]).includes(serie);
}

/**
 * Lit une série écrite dans le contenu ou l'administration.
 * `L` (ancienne série unique) vaut toutes les séries littéraires ;
 * `L'1` s'écrit aussi `L’1` ou `Lp1` ; `L1` vaut L1a et L1b.
 */
export function lireSeries(value: string): SerieId[] {
  const brut = value.trim().replace(/^L['’]1$/i, "Lp1");
  if (brut === "L") return [...SERIES_L];
  if (brut === "L1") return ["L1a", "L1b"];
  const exact = SERIES.find((serie) => serie.toLowerCase() === brut.toLowerCase());
  return exact ? [exact] : [];
}

/**
 * Série d'un profil enregistré. L'ancienne série unique `L` devient `L2` :
 * c'est la série L qui voit le plus de chapitres, donc l'élève ne perd rien ;
 * il est invité à préciser sa série.
 */
export function serieDuProfil(value: unknown): SerieId | null {
  if (value === "L") return "L2";
  return typeof value === "string" && (SERIES as readonly string[]).includes(value)
    ? (value as SerieId)
    : null;
}

/**
 * Matières du cursus officiel sénégalais, de la 3ème à la Terminale.
 * Histoire et Géographie ont des référentiels distincts, donc deux identifiants.
 */
export const MATIERES = [
  "maths",
  "pc",
  "svt",
  "francais",
  "histoire",
  "geographie",
  "anglais",
  "philosophie",
  "economie",
  "gestion",
  "construction",
  "agronomie",
  "agroalimentaire",
  "droit",
  "management",
  "informatique",
  "latin",
  "grec",
  "arabe",
  "civilisation",
  "espagnol",
  "annales",
] as const;
export type MatiereId = (typeof MATIERES)[number];

export const DIFFICULTES = [1, 2, 3] as const;
export type Difficulte = (typeof DIFFICULTES)[number];

/** Types d'exercices : entraînement, épreuve type BAC, épreuve type BFEM. */
export const EXERCICE_TYPES = ["entrainement", "bac", "bfem"] as const;
export type ExerciceType = (typeof EXERCICE_TYPES)[number];

export const STATUTS = ["a-faire", "en-cours", "maitrise"] as const;
export type StatutChapitre = (typeof STATUTS)[number];

export const NIVEAU_LABELS: Record<NiveauId, string> = {
  "3eme": "3ème",
  seconde: "2nde",
  premiere: "1ère",
  terminale: "Terminale",
};

export const SERIE_LABELS: Record<SerieId, string> = {
  L1a: "L1a",
  L1b: "L1b",
  Lp1: "L'1",
  L2: "L2",
  LA: "LA",
  S1: "S1",
  S2: "S2",
  S3: "S3",
  S4: "S4",
  S5: "S5",
  STEG: "STEG",
  STIDD: "STIDD",
};

export const MATIERE_LABELS: Record<MatiereId, string> = {
  maths: "Mathématiques",
  pc: "Physique-Chimie",
  svt: "SVT",
  francais: "Français",
  histoire: "Histoire",
  geographie: "Géographie",
  anglais: "Anglais",
  philosophie: "Philosophie",
  economie: "Économie",
  gestion: "Gestion comptable et financière",
  construction: "Construction mécanique",
  agronomie: "Sciences et techniques agricoles",
  agroalimentaire: "Technologie agroalimentaire",
  droit: "Droit",
  management: "Management des organisations",
  informatique: "Informatique de gestion",
  latin: "Latin",
  grec: "Grec ancien",
  arabe: "Arabe",
  civilisation: "Civilisation arabo-islamique",
  espagnol: "Espagnol",
  annales: "Annales",
};

/**
 * Matières effectivement enseignées à chaque niveau du cursus sénégalais.
 * Une matière absente de cette liste n'a pas de programme officiel à ce niveau.
 */
export const MATIERES_DU_NIVEAU: Record<NiveauId, MatiereId[]> = {
  "3eme": ["francais", "maths", "histoire", "geographie", "anglais", "pc", "svt", "annales"],
  seconde: [
    "francais",
    "maths",
    "histoire",
    "geographie",
    "economie",
    "gestion",
    "droit",
    "management",
    "informatique",
    "anglais",
    "espagnol",
    "pc",
    "svt",
  ],
  premiere: [
    "francais",
    "maths",
    "histoire",
    "geographie",
    "economie",
    "gestion",
    // Matières propres à la série STEG.
    "droit",
    "management",
    "informatique",
    "anglais",
    // Matières propres aux séries littéraires (L1a, L1b, L'1, L2, LA).
    "latin",
    "grec",
    "arabe",
    "civilisation",
    "espagnol",
    // Pas de philosophie : son passage en Première est suspendu (programme officiel,
    // note de 2006) ; la matière s'enseigne en Terminale. Les chapitres de Première
    // restent en brouillon dans src/content/premiere/philosophie.
    "pc",
    "svt",
  ],
  terminale: [
    "francais",
    "maths",
    "histoire",
    "geographie",
    "economie",
    "gestion",
    "construction",
    "agronomie",
    "agroalimentaire",
    "droit",
    "management",
    "informatique",
    "anglais",
    "philosophie",
    "latin",
    "grec",
    "arabe",
    "civilisation",
    "espagnol",
    "pc",
    "svt",
    "annales",
  ],
};

/** Examen préparé selon le niveau. */
export function examenDuNiveau(niveau: NiveauId): "BAC" | "BFEM" | null {
  if (niveau === "terminale") return "BAC";
  if (niveau === "3eme") return "BFEM";
  return null;
}

export function niveauADesSeries(niveau: NiveauId): boolean {
  return niveau === "terminale" || niveau === "seconde" || niveau === "premiere";
}

/** Identifiant stable et lisible d'un chapitre. */
export function chapterKey(input: {
  niveau: NiveauId;
  matiere: MatiereId;
  slug: string;
}): string {
  return `${input.niveau}-${input.matiere}-${input.slug}`;
}

export interface ChapterMeta {
  id: string;
  niveau: NiveauId;
  series: SerieId[];
  matiere: MatiereId;
  slug: string;
  titre: string;
  accroche: string;
  ordre: number;
  duree: number;
  objectifs: string[];
  prerequis: string[];
  demo: boolean;
  coefficient: number;
  exerciceCount: number;
  hasResume: boolean;
  hasCours: boolean;
  hasFormules: boolean;
  hasQuiz: boolean;
  /**
   * Chapitre du programme officiel dont les cours ne sont pas encore rédigés :
   * le chapitre reste consultable (objectifs, ordre dans le programme), mais
   * l'interface annonce que le contenu arrive.
   */
  enPreparation: boolean;
  /** Un brouillon reste visible dans l'espace administrateur, pas côté élève. */
  statut: "brouillon" | "publie";
}

/**
 * Contenu fermé : `compte` (pas connecté), `parcours` (niveau à choisir),
 * `hors-parcours` (autre niveau ou autre série), `indisponible` (base injoignable).
 */
export type Verrou = "compte" | "parcours" | "hors-parcours" | "indisponible";

export interface Exercice {
  id: string;
  chapitreId: string;
  niveau: NiveauId;
  series: SerieId[];
  matiere: MatiereId;
  chapitreSlug: string;
  titre: string;
  enonce: string;
  solution: string;
  indices: string[];
  difficulte: Difficulte;
  type: ExerciceType;
  annee?: number;
  demo: boolean;
  /** Corrigé réservé aux abonnés : `solution` est vide côté navigateur. */
  solutionVerrouillee?: boolean;
  /** Pourquoi l'exercice est fermé : énoncé, indices et corrigé vides. */
  exerciceVerrouille?: Verrou;
}

/** Exercice sans énoncé ni corrigé : ce qui part dans l'index global. */
export type ExerciceMeta = Omit<Exercice, "enonce" | "solution" | "indices">;

export interface QuizQuestion {
  id: string;
  enonce: string;
  options: string[];
  bonneReponse: number;
  explication: string;
}

export interface Chapitre extends ChapterMeta {
  resume: string;
  cours: string;
  /** Pourquoi le chapitre est fermé : tout le contenu est vide. */
  chapitreVerrouille?: Verrou;
  /** Annale : corrigé et fiche de révision retirés (réservés à Premium). */
  corrigeVerrouille?: boolean;
  formules: string;
  exercices: Exercice[];
  quiz: QuizQuestion[];
}

/**
 * Index léger envoyé au client (recherche, palette, exercices).
 * Les énoncés et corrigés n'y sont PAS : ils se chargent à la demande
 * (`/api/exercices`), ce qui allège le premier chargement de ~7 Mo et
 * empêche de lire les corrigés premium dans le code de la page.
 */
export interface ContentIndex {
  chapitres: ChapterMeta[];
  exercices: ExerciceMeta[];
}

export interface Profile {
  prenom: string;
  niveau: NiveauId;
  serie: SerieId | null;
  /** Ancienne série « L » convertie : l'élève doit préciser sa série L. */
  serieAPreciser?: boolean;
  dateExamen: string | null;
  examen: "BAC" | "BFEM" | null;
  objectif: string | null;
  createdAt: string;
}

export interface Note {
  id: string;
  titre: string;
  contenu: string;
  etiquettes: string[];
  chapitreId: string | null;
  couleur: NoteCouleur;
  epinglee: boolean;
  createdAt: string;
  updatedAt: string;
}

export const NOTE_COULEURS = ["neutre", "indigo", "ambre", "emeraude"] as const;
export type NoteCouleur = (typeof NOTE_COULEURS)[number];

export type AiMode = "question" | "correction" | "expliquer" | "interroger";

export const AI_MODE_LABELS: Record<AiMode, string> = {
  question: "Poser une question",
  correction: "Corriger mon exercice",
  expliquer: "Expliquer le chapitre",
  interroger: "M'interroger",
};

export interface AiMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  imageUrl?: string;
  createdAt: string;
  mode?: AiMode;
  demo?: boolean;
}

export interface AiConversation {
  id: string;
  chapitreId: string | null;
  titre: string;
  messages: AiMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface StudyContext {
  niveau: NiveauId;
  serie: SerieId | null;
  matiere: MatiereId | null;
  chapitreId: string | null;
  chapitreTitre: string | null;
}

export interface ProgressState {
  /** Statut par identifiant de chapitre. */
  statuts: Record<string, StatutChapitre>;
  /** Dernière visite ISO par chapitre. */
  visites: Record<string, string>;
  /** Scores de quiz par chapitre (0-100). */
  quiz: Record<string, { score: number; total: number; at: string }>;
  /** Jours d'étude au format YYYY-MM-DD. */
  jours: string[];
  /** Chapitres terminés (révision faite). */
  revisions: string[];
}

export interface Settings {
  theme: "sombre" | "clair" | "systeme";
  modeLeger: "auto" | "actif" | "inactif";
  tailleTexte: "petit" | "normal" | "grand" | "tresGrand";
  animations: "auto" | "reduites";
}
