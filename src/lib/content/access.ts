import type { Droits } from "@/lib/billing/plans";
import { getChapitreById } from "@/lib/content/loader";
import type { Chapitre, Exercice } from "@/lib/types";

/**
 * Contrôle d'accès au contenu, appliqué CÔTÉ SERVEUR avant tout envoi au
 * navigateur : un corrigé Premium n'est pas masqué en CSS, il n'est jamais
 * envoyé à un non-abonné.
 *
 * - Sans compte : rien ne s'ouvre (si l'on peut créer un compte).
 * - Compte gratuit : cours, résumé, formules, quiz, énoncés et indices de tous
 *   les chapitres, avec le corrigé du premier exercice de chacun.
 * - Premium (ou paywall inactif) : tout.
 */

function exercicePour(exercice: Exercice, droits: Droits, premier: boolean): Exercice {
  if (droits.compteRequis) {
    return { ...exercice, enonce: "", solution: "", indices: [], exerciceVerrouille: true };
  }
  if (droits.contenuComplet || premier || !exercice.solution) return exercice;
  return { ...exercice, solution: "", solutionVerrouillee: true };
}

/** Exercice chargé seul (/api/exercices) : sa place est relue dans son chapitre. */
export function exercicePourDroits(exercice: Exercice, droits: Droits): Exercice {
  const premier = getChapitreById(exercice.chapitreId)?.exercices[0]?.id === exercice.id;
  return exercicePour(exercice, droits, premier);
}

export function chapitrePourDroits(chapitre: Chapitre, droits: Droits): Chapitre {
  const exercices = chapitre.exercices.map((exercice, index) =>
    exercicePour(exercice, droits, index === 0),
  );
  if (!droits.compteRequis) return { ...chapitre, exercices };
  return {
    ...chapitre,
    resume: "",
    cours: "",
    formules: "",
    quiz: [],
    chapitreVerrouille: true,
    exercices,
  };
}
