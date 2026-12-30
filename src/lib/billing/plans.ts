import type { Env } from "@/lib/env";

/**
 * Offres et droits d'accès de Kayjang.
 *
 * Trois niveaux :
 * - `essai`   : sans compte (identifiant d'appareil) ;
 * - `gratuit` : compte créé, sans pass en cours ;
 * - `premium` : pass de 30 ou 90 jours payé (prépayé, renouvelé à la main :
 *               le mobile money ne permet pas le prélèvement automatique).
 *
 * Tous les seuils sont surchargeables par variables d'environnement pour
 * ajuster l'économie sans redéployer de code. Module pur, testable.
 */

export type PlanId = "essai" | "gratuit" | "premium";

export interface Offre {
  id: "premium-30" | "premium-90";
  libelle: string;
  /** Montant en FCFA (XOF, sans décimales). */
  montant: number;
  jours: number;
}

export interface LimitesIa {
  jour: number;
  mois: number;
}

export interface Droits {
  plan: PlanId;
  /** Cours complets et corrigés de tous les chapitres. */
  contenuComplet: boolean;
  /**
   * Mode invité (sans compte, quand la création de compte est ouverte) :
   * seuls les chapitres d'essai s'ouvrent, avec tout ce qui s'y rattache
   * (résumé, cours, formules, exercices, quiz).
   */
  limiteInvite: boolean;
  /** Messages à l'assistant ; `null` : illimité (Premium). */
  ia: LimitesIa | null;
}

function entier(raw: string | undefined, fallback: number): number {
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
}

export function offres(env: Env = process.env): Offre[] {
  return [
    {
      id: "premium-30",
      libelle: "Premium 30 jours",
      montant: entier(env.PRIX_PREMIUM_30, 1500),
      jours: 30,
    },
    {
      id: "premium-90",
      libelle: "Premium 90 jours",
      montant: entier(env.PRIX_PREMIUM_90, 4000),
      jours: 90,
    },
  ];
}

export function trouverOffre(id: string, env: Env = process.env): Offre | null {
  return offres(env).find((offre) => offre.id === id) ?? null;
}

/**
 * Limites de l'assistant par offre. Premium a un plafond d'usage raisonnable
 * (30 messages par jour, 600 par mois par défaut) qui protège le quota de
 * tokens partagé ; `AI_PREMIUM_JOUR` / `AI_PREMIUM_MOIS` l'ajustent.
 */
export function limitesIa(plan: PlanId, env: Env = process.env): LimitesIa | null {
  switch (plan) {
    case "premium":
      return {
        jour: entier(env.AI_PREMIUM_JOUR, 30),
        mois: entier(env.AI_PREMIUM_MOIS, 600),
      };
    case "gratuit":
      return {
        jour: entier(env.AI_GRATUIT_JOUR, 5),
        mois: entier(env.AI_GRATUIT_MOIS, 60),
      };
    default:
      return {
        jour: entier(env.AI_ESSAI_JOUR, 3),
        mois: entier(env.AI_ESSAI_MOIS, 30),
      };
  }
}

/**
 * Plafond par adresse IP pour l'essai sans compte : empêche de contourner le
 * quota en effaçant le cookie. Volontairement large, car beaucoup d'élèves
 * partagent une IP (opérateurs mobiles en CGNAT, wifi d'établissement).
 */
export function limiteIpEssai(env: Env = process.env): number {
  return entier(env.AI_ESSAI_IP_JOUR, 40);
}

/** Une photo d'exercice coûte plus cher à analyser : elle compte pour 3. */
export function coutMessage(input: { images: number }, env: Env = process.env): number {
  return input.images > 0 ? entier(env.AI_COUT_PHOTO, 3) : 1;
}

/**
 * Le paywall n'a de sens que si l'on peut payer : il est actif quand un
 * moyen de paiement est configuré, sauf PAYWALL=off explicite.
 */
export function paywallActif(env: Env = process.env): boolean {
  if ((env.PAYWALL ?? "").toLowerCase() === "off") return false;
  if ((env.PAYWALL ?? "").toLowerCase() === "on") return true;
  return (env.PAYMENT_PROVIDER ?? "").trim() !== "";
}

/**
 * `comptesOuverts` : sans création de compte possible, l'invité n'aurait
 * aucun moyen de lever la limite ; elle ne s'applique donc pas.
 */
export function droitsPour(
  plan: PlanId,
  env: Env = process.env,
  comptesOuverts = true,
): Droits {
  return {
    plan,
    contenuComplet: plan === "premium" || !paywallActif(env),
    limiteInvite: plan === "essai" && comptesOuverts,
    ia: limitesIa(plan, env),
  };
}

/** Nombre de chapitres offerts en entier par (niveau, matière). */
export function chapitresEssaiParMatiere(env: Env = process.env): number {
  return entier(env.CHAPITRES_ESSAI, 2);
}

/**
 * Chapitres d'essai : les N premiers (ordre du programme) de chaque groupe
 * niveau × matière × série, pour qu'un élève de S2 comme de L ait des
 * chapitres complets à découvrir. Ils servent de vitrine : à relire en priorité.
 */
export function idsChapitresEssai(
  chapitres: {
    id: string;
    niveau: string;
    matiere: string;
    series: readonly string[];
    ordre: number;
    slug: string;
  }[],
  parMatiere = chapitresEssaiParMatiere(),
): Set<string> {
  const groupes = new Map<string, typeof chapitres>();
  for (const chapitre of chapitres) {
    const series = chapitre.series.length > 0 ? chapitre.series : ["*"];
    for (const serie of series) {
      const cle = `${chapitre.niveau}/${chapitre.matiere}/${serie}`;
      const groupe = groupes.get(cle) ?? [];
      groupe.push(chapitre);
      groupes.set(cle, groupe);
    }
  }
  const ids = new Set<string>();
  for (const groupe of groupes.values()) {
    groupe
      .slice()
      .sort((a, b) => a.ordre - b.ordre || a.slug.localeCompare(b.slug))
      .slice(0, parMatiere)
      .forEach((chapitre) => ids.add(chapitre.id));
  }
  return ids;
}

/** Fin de pass → plan effectif. */
export function planDepuisAbonnement(
  connecte: boolean,
  actifJusquAu: string | null,
  now = Date.now(),
): PlanId {
  if (!connecte) return "essai";
  if (actifJusquAu && Date.parse(actifJusquAu) > now) return "premium";
  return "gratuit";
}
