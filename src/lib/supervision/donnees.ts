/**
 * Données de la supervision (/admin/supervision) : types et lecture du JSON
 * renvoyé par les fonctions SQL `supervision_*` (voir supabase/schema.sql).
 */

export interface Instantane {
  ia: {
    minute: number;
    heure: number;
    jour: number;
    erreursHeure: number;
    gemini15: number;
    geminiErreurs15: number;
    deepseek15: number;
    deepseekErreurs15: number;
    premierMotMs: number | null;
  };
  /** Élèves connectés maintenant, par offre. */
  presence: { essai: number; gratuit: number; premium: number };
  /** Élèves actifs (au moins une visite) aujourd'hui, sur 7 jours, sur 30 jours. */
  actifs: { jour: number; semaine: number; mois: number };
  comptes: { total: number; jour: number; semaine: number };
  premiumActifs: number;
  paiements: {
    revenusJour: number;
    revenus30j: number;
    payesJour: number;
    /** En attente depuis plus de 30 minutes : paiement probablement abandonné ou bloqué. */
    bloques: number;
    echouesJour: number;
  };
  erreurs: { heure: number; jour: number };
  erreursTop: { chemin: string; nombre: number; dernier: string }[];
}

export interface SerieJour {
  jour: string;
  actifs: number;
  inscriptions: number;
  revenus: number;
  questions: number;
  erreurs: number;
}

export type TypeEvenement = "inscription" | "paiement" | "erreur_ia" | "erreur_serveur";

export interface EvenementFil {
  type: TypeEvenement;
  quand: string;
  detail: string;
  /** Statut du paiement, ou type de route pour une erreur serveur. */
  niveau: string | null;
}

export interface ErreurServeur {
  chemin: string;
  methode: string;
  typeRoute: string | null;
  message: string;
  digest: string | null;
}

const n = (valeur: unknown): number => {
  const nombre = Number(valeur);
  return Number.isFinite(nombre) ? nombre : 0;
};

type Brut = Record<string, unknown>;
const objet = (valeur: unknown): Brut =>
  valeur && typeof valeur === "object" ? (valeur as Brut) : {};

/** Lit le JSON de `supervision_instantane` (noms SQL en snake_case). */
export function lireInstantane(json: unknown): Instantane {
  const racine = objet(json);
  const ia = objet(racine.ia);
  const presence = objet(racine.presence);
  const actifs = objet(racine.actifs);
  const comptes = objet(racine.comptes);
  const paiements = objet(racine.paiements);
  const erreurs = objet(racine.erreurs);
  const premierMot = ia.premier_mot_ms;
  return {
    ia: {
      minute: n(ia.minute),
      heure: n(ia.heure),
      jour: n(ia.jour),
      erreursHeure: n(ia.erreurs_heure),
      gemini15: n(ia.gemini_15),
      geminiErreurs15: n(ia.gemini_erreurs_15),
      deepseek15: n(ia.deepseek_15),
      deepseekErreurs15: n(ia.deepseek_erreurs_15),
      premierMotMs: premierMot === null || premierMot === undefined ? null : Math.round(n(premierMot)),
    },
    presence: { essai: n(presence.essai), gratuit: n(presence.gratuit), premium: n(presence.premium) },
    actifs: { jour: n(actifs.jour), semaine: n(actifs.semaine), mois: n(actifs.mois) },
    comptes: { total: n(comptes.total), jour: n(comptes.jour), semaine: n(comptes.semaine) },
    premiumActifs: n(racine.premium_actifs),
    paiements: {
      revenusJour: n(paiements.revenus_jour),
      revenus30j: n(paiements.revenus_30j),
      payesJour: n(paiements.payes_jour),
      bloques: n(paiements.bloques),
      echouesJour: n(paiements.echoues_jour),
    },
    erreurs: { heure: n(erreurs.heure), jour: n(erreurs.jour) },
    erreursTop: (Array.isArray(racine.erreurs_top) ? racine.erreurs_top : []).map((ligne) => {
      const l = objet(ligne);
      return { chemin: String(l.chemin ?? ""), nombre: n(l.nombre), dernier: String(l.dernier ?? "") };
    }),
  };
}

export function lireSeries(json: unknown): SerieJour[] {
  return (Array.isArray(json) ? json : []).map((ligne) => {
    const l = objet(ligne);
    return {
      jour: String(l.jour ?? ""),
      actifs: n(l.actifs),
      inscriptions: n(l.inscriptions),
      revenus: n(l.revenus),
      questions: n(l.questions),
      erreurs: n(l.erreurs),
    };
  });
}

const TYPES = new Set<TypeEvenement>(["inscription", "paiement", "erreur_ia", "erreur_serveur"]);

export function lireFil(json: unknown): EvenementFil[] {
  return (Array.isArray(json) ? json : []).flatMap((ligne) => {
    const l = objet(ligne);
    const type = String(l.type ?? "") as TypeEvenement;
    const quand = Date.parse(String(l.quand ?? ""));
    if (!TYPES.has(type) || !Number.isFinite(quand)) return [];
    return [
      {
        type,
        quand: new Date(quand).toISOString(),
        detail: String(l.detail ?? ""),
        niveau: l.niveau === null || l.niveau === undefined ? null : String(l.niveau),
      },
    ];
  });
}

/** Instantané vide (aucune donnée encore). */
export function instantaneVide(): Instantane {
  return lireInstantane({});
}
