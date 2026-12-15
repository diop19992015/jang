import type { LignePresence, LigneStatsIa, PicIa } from "@/lib/server/store";

/**
 * Indicateurs de la page de suivi (/admin/suivi), calculés à partir des
 * agrégats de la base. Fonctions pures : faciles à tester.
 */

export interface SeuilsSuivi {
  /** Questions par minute acceptées par Gemini (gratuit : ~15 pour Flash-Lite). */
  geminiParMinute: number;
  /** Questions par jour acceptées par Gemini (gratuit : ~1 000 pour Flash-Lite). */
  geminiParJour: number;
  /** Réponses DeepSeek en cours en même temps (limite officielle : 2 500). */
  deepseekSimultanes: number;
}

/** Fenêtre « connectés maintenant » : deux signaux de présence manqués au plus. */
export const FENETRE_PRESENCE_S = 180;

/** Ratio à partir duquel une jauge passe en attention, puis en critique. */
export const SEUIL_ATTENTION = 0.6;
export const SEUIL_CRITIQUE = 0.85;
/** Ratio à partir duquel on recommande de passer Gemini au palier payant. */
export const SEUIL_PASSAGE_PAYANT = 0.7;

function entier(valeur: string | undefined, defaut: number): number {
  const nombre = Number(valeur);
  return Number.isFinite(nombre) && nombre > 0 ? Math.round(nombre) : defaut;
}

/**
 * Limites réelles du projet : à recopier depuis AI Studio (page « Rate limit »)
 * quand elles changent, sans toucher au code.
 */
export function seuilsDepuisEnv(env: NodeJS.ProcessEnv = process.env): SeuilsSuivi {
  return {
    geminiParMinute: entier(env.GEMINI_LIMITE_MINUTE, 15),
    geminiParJour: entier(env.GEMINI_LIMITE_JOUR, 1000),
    deepseekSimultanes: entier(env.DEEPSEEK_LIMITE_SIMULTANEE, 2500),
  };
}

export type Niveau = "ok" | "attention" | "critique";

export function niveauDe(ratio: number): Niveau {
  if (ratio >= SEUIL_CRITIQUE) return "critique";
  if (ratio >= SEUIL_ATTENTION) return "attention";
  return "ok";
}

export interface Jauge {
  id: "gemini-jour" | "gemini-minute" | "deepseek-simultanes";
  libelle: string;
  detail: string;
  valeur: number;
  limite: number;
  ratio: number;
  niveau: Niveau;
}

export interface Barre {
  debut: string;
  gemini: number;
  deepseek: number;
  erreurs: number;
}

export interface Suivi {
  connectes: number;
  aujourdhui: number;
  parPlan: { plan: string; actifs: number; aujourdhui: number }[];
  derniereHeure: { appels: number; gemini: number; deepseek: number };
  jour: {
    appels: number;
    erreurs: number;
    /** Questions simples refusées par Gemini et passées chez DeepSeek. */
    refusGemini: number;
    /** Questions complexes refusées par DeepSeek et passées chez Gemini. */
    refusDeepseek: number;
    premierMotMoyenMs: number | null;
    partSimple: number | null;
    jetonsDeepseek: number;
  };
  mois: { appels: number; jetonsDeepseek: number };
  jauges: Jauge[];
  heures: Barre[];
  jours: Barre[];
  /** Raisons de passer Gemini au palier payant (vide : rien à faire). */
  passagePayant: string[];
}

/** Minuit à Los Angeles : l'heure où Google remet à zéro le quota journalier de Gemini. */
export function minuitPacifique(maintenant: Date): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hourCycle: "h23",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(maintenant);
  const lire = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const ecoule = (lire("hour") * 3600 + lire("minute") * 60 + lire("second")) * 1000;
  return new Date(maintenant.getTime() - ecoule - maintenant.getMilliseconds());
}

function somme<T>(lignes: T[], valeur: (ligne: T) => number): number {
  return lignes.reduce((total, ligne) => total + valeur(ligne), 0);
}

/** Barres régulières (une par heure ou par jour), y compris les périodes vides. */
function barres(lignes: LigneStatsIa[], depuis: Date, pasMs: number, nombre: number): Barre[] {
  const sortie: Barre[] = [];
  for (let i = 0; i < nombre; i += 1) {
    sortie.push({
      debut: new Date(depuis.getTime() + i * pasMs).toISOString(),
      gemini: 0,
      deepseek: 0,
      erreurs: 0,
    });
  }
  for (const ligne of lignes) {
    const index = Math.floor((Date.parse(ligne.periode) - depuis.getTime()) / pasMs);
    const barre = sortie[index];
    if (!barre) continue;
    if (ligne.fournisseur === "gemini") barre.gemini += ligne.appels;
    else barre.deepseek += ligne.appels;
    barre.erreurs += ligne.erreurs;
  }
  return sortie;
}

const HEURE = 60 * 60 * 1000;
const JOUR = 24 * HEURE;

/** Début de la fenêtre des 24 barres horaires (heure pleine, UTC). */
export function debutHeures(maintenant: Date): Date {
  const d = new Date(maintenant);
  d.setUTCMinutes(0, 0, 0);
  return new Date(d.getTime() - 23 * HEURE);
}

/** Début de la fenêtre des 30 barres journalières (minuit UTC). */
export function debutJours(maintenant: Date): Date {
  const d = new Date(maintenant);
  d.setUTCHours(0, 0, 0, 0);
  return new Date(d.getTime() - 29 * JOUR);
}

export function calculerSuivi(input: {
  maintenant: Date;
  seuils: SeuilsSuivi;
  presence: LignePresence[];
  /** Par minute, dernière heure (au plus 120 lignes : sous la limite de PostgREST). */
  minutes: LigneStatsIa[];
  /** Par heure, 24 dernières heures (voir `debutHeures`). */
  heures: LigneStatsIa[];
  /** Par jour, 30 derniers jours (voir `debutJours`). */
  jours: LigneStatsIa[];
  /** Pics sur 24 heures. */
  pics: PicIa[];
}): Suivi {
  const { maintenant, seuils } = input;
  const ilYaUneHeure = maintenant.getTime() - HEURE;
  const minuitGoogle = minuitPacifique(maintenant).getTime();

  const derniereHeure = input.minutes.filter((l) => Date.parse(l.periode) >= ilYaUneHeure);
  // Minuit à Los Angeles tombe sur une heure pleine en UTC : les lignes
  // horaires suffisent, sans dépasser la limite de lignes de PostgREST.
  const geminiDepuisMinuit = somme(
    input.heures.filter((l) => l.fournisseur === "gemini" && Date.parse(l.periode) >= minuitGoogle),
    (l) => l.appels,
  );

  const pic = (fournisseur: string) => input.pics.find((p) => p.fournisseur === fournisseur);
  const geminiPicMinute = pic("gemini")?.appelsMinuteMax ?? 0;
  const deepseekPicSimultanes = pic("deepseek")?.simultanesMax ?? 0;

  const jauge = (
    id: Jauge["id"],
    libelle: string,
    detail: string,
    valeur: number,
    limite: number,
  ): Jauge => {
    const ratio = limite > 0 ? valeur / limite : 0;
    return { id, libelle, detail, valeur, limite, ratio, niveau: niveauDe(ratio) };
  };

  const jauges = [
    jauge(
      "gemini-jour",
      "Gemini aujourd'hui",
      "Questions depuis la remise à zéro de Google (minuit heure du Pacifique, 8 h à Dakar).",
      geminiDepuisMinuit,
      seuils.geminiParJour,
    ),
    jauge(
      "gemini-minute",
      "Gemini, minute la plus chargée",
      "Plus grand nombre de questions reçues en une minute sur 24 heures.",
      geminiPicMinute,
      seuils.geminiParMinute,
    ),
    jauge(
      "deepseek-simultanes",
      "DeepSeek, réponses en même temps",
      "Moyenne sur la minute la plus chargée des 24 dernières heures.",
      Math.round(deepseekPicSimultanes * 10) / 10,
      seuils.deepseekSimultanes,
    ),
  ];

  const jour24 = input.heures;
  const appels24 = somme(jour24, (l) => l.appels);
  const simples24 = somme(jour24, (l) => l.simples);
  const classes24 = simples24 + somme(jour24, (l) => l.complexes);
  const premierMotN = somme(jour24, (l) => l.premierMotN);
  // Une question simple refusée par Gemini est servie par DeepSeek, et inversement.
  const refusGemini = somme(
    jour24.filter((l) => l.fournisseur === "deepseek"),
    (l) => l.debordements,
  );
  const refusDeepseek = somme(
    jour24.filter((l) => l.fournisseur === "gemini"),
    (l) => l.debordements,
  );
  const jetons = (lignes: LigneStatsIa[]) =>
    somme(
      lignes.filter((l) => l.fournisseur === "deepseek"),
      (l) => l.jetonsEntree + l.jetonsSortie,
    );

  const passagePayant: string[] = [];
  const [geminiJour, geminiMinute] = jauges;
  if (geminiJour.ratio >= SEUIL_PASSAGE_PAYANT) {
    passagePayant.push(
      `${Math.round(geminiJour.ratio * 100)} % du quota Gemini du jour est déjà utilisé.`,
    );
  }
  if (geminiMinute.ratio >= SEUIL_PASSAGE_PAYANT) {
    passagePayant.push(
      `La minute la plus chargée a atteint ${Math.round(geminiMinute.ratio * 100)} % de la limite par minute de Gemini.`,
    );
  }
  if (refusGemini > 0) {
    passagePayant.push(
      `Gemini a refusé ${refusGemini} question${refusGemini > 1 ? "s" : ""} simple${refusGemini > 1 ? "s" : ""} en 24 h : elles ont été payées chez DeepSeek.`,
    );
  }

  const presence = input.presence;
  return {
    connectes: somme(presence, (p) => p.actifs),
    aujourdhui: somme(presence, (p) => p.aujourdhui),
    parPlan: ["essai", "gratuit", "premium"].map((plan) => {
      const ligne = presence.find((p) => p.plan === plan);
      return { plan, actifs: ligne?.actifs ?? 0, aujourdhui: ligne?.aujourdhui ?? 0 };
    }),
    derniereHeure: {
      appels: somme(derniereHeure, (l) => l.appels),
      gemini: somme(
        derniereHeure.filter((l) => l.fournisseur === "gemini"),
        (l) => l.appels,
      ),
      deepseek: somme(
        derniereHeure.filter((l) => l.fournisseur !== "gemini"),
        (l) => l.appels,
      ),
    },
    jour: {
      appels: appels24,
      erreurs: somme(jour24, (l) => l.erreurs),
      refusGemini,
      refusDeepseek,
      premierMotMoyenMs:
        premierMotN > 0 ? Math.round(somme(jour24, (l) => l.premierMotTotalMs) / premierMotN) : null,
      partSimple: classes24 > 0 ? simples24 / classes24 : null,
      jetonsDeepseek: jetons(jour24),
    },
    mois: { appels: somme(input.jours, (l) => l.appels), jetonsDeepseek: jetons(input.jours) },
    jauges,
    heures: barres(input.heures, debutHeures(maintenant), HEURE, 24),
    jours: barres(input.jours, debutJours(maintenant), JOUR, 30),
    passagePayant,
  };
}
