import type { AiMode } from "@/lib/types";
import type { AiQuality, AiThinkingLevel } from "@/lib/ai/provider";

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
}

export interface AiProfile {
  quality: AiQuality;
  thinkingLevel: AiThinkingLevel;
  maxOutputTokens: number;
}

export function selectProfile(input: ProfileInput): AiProfile {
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

  if (input.messageLength > 320) {
    return { quality: "lite", thinkingLevel: "medium", maxOutputTokens: 6_000 };
  }

  return { quality: "lite", thinkingLevel: "low", maxOutputTokens: 3_000 };
}
