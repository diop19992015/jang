import { idsChapitresEssai, type Droits } from "@/lib/billing/plans";
import { getChapitres } from "@/lib/content/loader";
import type { Chapitre, Exercice } from "@/lib/types";

/**
 * Contrôle d'accès au contenu, appliqué CÔTÉ SERVEUR avant tout envoi au
 * navigateur : un non-abonné ne reçoit jamais le texte d'un cours premium
 * ni d'un corrigé premium (ils ne sont pas simplement masqués en CSS).
 *
 * Toujours gratuits : résumé, formules, quiz, énoncés, indices.
 * Réservés (hors chapitres d'essai) : cours complet, corrigés.
 */

let essaiCache: { cle: string; ids: Set<string> } | null = null;

export function chapitresEssai(): Set<string> {
  const chapitres = getChapitres();
  // getChapitres() renvoie un nouveau tableau à chaque appel : clé de contenu.
  const cle = `${chapitres.length}:${chapitres[0]?.id ?? ""}:${chapitres.at(-1)?.id ?? ""}`;
  if (!essaiCache || essaiCache.cle !== cle) {
    essaiCache = { cle, ids: idsChapitresEssai(chapitres) };
  }
  return essaiCache.ids;
}

export function accesComplet(droits: Droits, chapitreId: string): boolean {
  return droits.contenuComplet || chapitresEssai().has(chapitreId);
}

export function exercicePourDroits(exercice: Exercice, droits: Droits): Exercice {
  if (accesComplet(droits, exercice.chapitreId) || !exercice.solution) return exercice;
  return { ...exercice, solution: "", solutionVerrouillee: true };
}

export function chapitrePourDroits(chapitre: Chapitre, droits: Droits): Chapitre {
  if (accesComplet(droits, chapitre.id)) return chapitre;
  return {
    ...chapitre,
    cours: "",
    coursVerrouille: chapitre.hasCours,
    exercices: chapitre.exercices.map((exercice) => exercicePourDroits(exercice, droits)),
  };
}
