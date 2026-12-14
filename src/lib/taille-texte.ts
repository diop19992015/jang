import type { Settings } from "@/lib/types";

/**
 * Facteur appliqué à la taille de police de la racine (<html>). Tout le site
 * est dimensionné en rem : textes, marges et boutons grandissent ensemble.
 */
export const ECHELLE_TEXTE: Record<Settings["tailleTexte"], number> = {
  petit: 0.9,
  normal: 1,
  grand: 1.15,
  tresGrand: 1.3,
};

export function echelleTexte(taille: string | undefined): number {
  return ECHELLE_TEXTE[taille as Settings["tailleTexte"]] ?? 1;
}
