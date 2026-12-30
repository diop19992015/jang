import { dansParcours } from "@/lib/account/parcours";
import type { Droits } from "@/lib/billing/plans";
import { getChapitreById } from "@/lib/content/loader";
import type { Chapitre, ChapterMeta, Exercice, Verrou } from "@/lib/types";

/**
 * Contrôle d'accès au contenu, appliqué CÔTÉ SERVEUR avant tout envoi au
 * navigateur : un corrigé Premium ou un chapitre d'un autre niveau n'est pas
 * masqué en CSS, il n'est jamais envoyé.
 *
 * - Sans compte : rien ne s'ouvre (si l'on peut créer un compte).
 * - Avec un compte : seulement le niveau et la série choisis à son ouverture.
 * - Compte gratuit : cours, résumé, formules, quiz, énoncés et indices de tous
 *   ces chapitres, avec le corrigé du premier exercice de chacun.
 * - Premium (ou paywall inactif) : tous les corrigés de ces chapitres.
 */

/** Ce qui ferme ce chapitre, ou `null` s'il s'ouvre. */
export function verrouChapitre(
  chapitre: Pick<ChapterMeta, "niveau" | "series">,
  droits: Droits,
): Verrou | null {
  if (droits.compteRequis) return "compte";
  const { programme } = droits;
  if (programme === "libre") return null;
  if (programme === "a-choisir") return "parcours";
  if (programme === "indisponible") return "indisponible";
  return dansParcours(chapitre, programme) ? null : "hors-parcours";
}

function exercicePour(
  exercice: Exercice,
  droits: Droits,
  verrou: Verrou | null,
  premier: boolean,
): Exercice {
  if (verrou) {
    return { ...exercice, enonce: "", solution: "", indices: [], exerciceVerrouille: verrou };
  }
  if (droits.contenuComplet || premier || !exercice.solution) return exercice;
  return { ...exercice, solution: "", solutionVerrouillee: true };
}

/** Exercice chargé seul (/api/exercices) : la règle est celle de son chapitre. */
export function exercicePourDroits(exercice: Exercice, droits: Droits): Exercice {
  const chapitre = getChapitreById(exercice.chapitreId);
  return exercicePour(
    exercice,
    droits,
    verrouChapitre(chapitre ?? exercice, droits),
    chapitre?.exercices[0]?.id === exercice.id,
  );
}

export function chapitrePourDroits(chapitre: Chapitre, droits: Droits): Chapitre {
  const verrou = verrouChapitre(chapitre, droits);
  const exercices = chapitre.exercices.map((exercice, index) =>
    exercicePour(exercice, droits, verrou, index === 0),
  );
  if (!verrou) return { ...chapitre, exercices };
  return {
    ...chapitre,
    resume: "",
    cours: "",
    formules: "",
    quiz: [],
    chapitreVerrouille: verrou,
    exercices,
  };
}
