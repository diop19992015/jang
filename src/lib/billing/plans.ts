import type { Programme } from "@/lib/account/parcours";
import type { Env } from "@/lib/env";

/**
 * Offres et droits d'accès de Kayjang.
 *
 * Politique : apprendre gratuitement, s'entraîner avec Premium.
 * - `gratuit` : compte créé, sans pass en cours : tout le programme (cours,
 *               résumés, formules, quiz, énoncés, indices) et le corrigé du
 *               premier exercice de chaque chapitre (aucun dans les annales) ;
 * - `premium` : tous les corrigés, assistant beaucoup plus généreux. Pass de 30 ou 90 jours payé (prépayé, renouvelé à la main :
 *               le mobile money ne permet pas le prélèvement automatique).
 *
 * - `essai`   : visiteur non connecté. Ce n'est pas une offre : rien ne s'ouvre
 *               sans compte, sauf là où l'on ne peut pas en créer (sans
 *               Supabase, en développement).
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
  /** Corrigés de tous les exercices (sinon : le premier de chaque chapitre). */
  contenuComplet: boolean;
  /** Visiteur non connecté alors qu'il peut créer un compte : rien ne s'ouvre. */
  compteRequis: boolean;
  /** Niveau et série que le compte peut ouvrir. */
  programme: Programme;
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
 * Plafond par adresse IP sans compte (comptes fermés) : empêche de contourner le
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
 * `comptesOuverts` : là où l'on ne peut pas créer de compte, en exiger un
 * fermerait toute l'application ; rien n'est donc exigé.
 */
export function droitsPour(
  plan: PlanId,
  env: Env = process.env,
  comptesOuverts = true,
  programme: Programme = "libre",
): Droits {
  return {
    plan,
    contenuComplet: plan === "premium" || !paywallActif(env),
    compteRequis: plan === "essai" && comptesOuverts,
    programme,
    ia: limitesIa(plan, env),
  };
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
