import type { AiMode } from "@/lib/types";
import type { AiComplexite, AiQuality, AiThinkingLevel } from "@/lib/ai/provider";

/**
 * Choix du modèle, du niveau de réflexion et du budget de sortie.
 *
 * Le budget de sortie couvre la réflexion **et** la réponse : Gemini compte
 * les jetons de réflexion dans `max_output_tokens`. Un budget trop juste
 * coupait la réponse en pleine phrase (une correction à 2 000 jetons avec
 * réflexion haute s'arrêtait après quelques lignes). Les budgets ci-dessous
 * laissent donc toujours de la place à la réponse finale.
 *
 * La réflexion reste modérée : sur le programme sénégalais, une réflexion
 * basse ou moyenne donne déjà une réponse juste, et le premier mot arrive
 * beaucoup plus vite. La réflexion haute est réservée aux photos, plus
 * difficiles à lire.
 */
export interface ProfileInput {
  mode: AiMode;
  messageLength: number;
  hasImages: boolean;
  hintOnly?: boolean;
  /** Texte de l'élève : sert à repérer une question qui demande du raisonnement. */
  message?: string;
}

export interface AiProfile {
  quality: AiQuality;
  thinkingLevel: AiThinkingLevel;
  maxOutputTokens: number;
  /** `simple` → Gemini d'abord ; `complexe` → DeepSeek d'abord. */
  complexite: AiComplexite;
}

/**
 * Consignes qui demandent un raisonnement rédigé (et non une définition) :
 * « démontre », « résous », « justifie », « calcule »… Le simple nom d'une
 * notion (« c'est quoi une dérivée ? ») ne suffit pas.
 */
const RAISONNEMENT =
  /\b(d[ée]montr|prouv|r[ée]sou[dst]|justifi|calcul|factoris|d[ée]velopp|simplifi|[ée]tudi|dissertation|commentaire compos|r[ée]dig)/i;

/** Une expression mathématique : signe égal, puissance, racine, ou opération entre nombres. */
const FORMULE = /[=^√∫∑≤≥]|\d\s*[+\-*/×÷]\s*\d/;

/** Longueur au-delà de laquelle une question est traitée comme un énoncé. */
export const QUESTION_LONGUE = 320;

export function questionComplexe(message: string): boolean {
  return message.length > QUESTION_LONGUE || RAISONNEMENT.test(message) || FORMULE.test(message);
}

/**
 * Répartition entre les modèles, pour ménager le crédit DeepSeek :
 * - complexe (DeepSeek) : photos, corrections complètes, énoncés longs,
 *   consignes de raisonnement ou formules ;
 * - simple (Gemini) : questions courtes, quiz, explication de chapitre
 *   (l'extrait de cours est déjà fourni), simple indice.
 */
export function complexiteDe(input: ProfileInput): AiComplexite {
  if (input.hasImages) return "complexe";
  if (input.mode === "correction") return input.hintOnly ? "simple" : "complexe";
  if (input.mode === "expliquer" || input.mode === "interroger") return "simple";
  const message = input.message ?? "";
  return input.messageLength > QUESTION_LONGUE || questionComplexe(message) ? "complexe" : "simple";
}

export function selectProfile(input: ProfileInput): AiProfile {
  return { ...reglages(input), complexite: complexiteDe(input) };
}

function reglages(input: ProfileInput): Omit<AiProfile, "complexite"> {
  if (input.hasImages) {
    return {
      quality: "full",
      // Une photo est plus difficile à lire qu'un énoncé tapé : la réflexion
      // haute y est utile. Le fournisseur se replie vite sur le modèle
      // économique si le modèle complet tarde à répondre.
      thinkingLevel: input.hintOnly ? "medium" : "high",
      maxOutputTokens: 16_000,
    };
  }

  if (input.mode === "correction") {
    // Sur le forfait gratuit, le modèle complet reste muet plus de trente
    // secondes une fois sur deux (mesuré : 3.5-flash > 45 s). La correction
    // écrite part donc directement sur le modèle économique, avec une
    // réflexion moyenne : la réponse reste juste et arrive en quelques
    // secondes. Seules les photos tentent encore le modèle complet.
    return {
      quality: "lite",
      thinkingLevel: input.hintOnly ? "low" : "medium",
      maxOutputTokens: 8_000,
    };
  }

  if (input.mode === "expliquer") {
    // Le modèle complet met parfois plus de vingt secondes à dire le premier
    // mot sur le forfait gratuit. Une explication de chapitre est mieux servie
    // par le modèle économique, beaucoup plus réactif et déjà pertinent avec
    // l'extrait de cours envoyé dans le contexte.
    return { quality: "lite", thinkingLevel: "low", maxOutputTokens: 6_000 };
  }

  if (input.mode === "interroger") {
    return { quality: "lite", thinkingLevel: "low", maxOutputTokens: 3_000 };
  }

  if (input.messageLength > QUESTION_LONGUE) {
    return { quality: "lite", thinkingLevel: "medium", maxOutputTokens: 6_000 };
  }

  return { quality: "lite", thinkingLevel: "low", maxOutputTokens: 3_000 };
}
