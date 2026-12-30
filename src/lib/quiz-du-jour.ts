import type { ChapterMeta, ProgressState } from "@/lib/types";

/** Quiz du jour déjà tiré sur cet appareil (clé `quizDuJour` du stockage). */
export interface TirageQuiz {
  date: string;
  id: string;
}

function empreinte(texte: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < texte.length; i += 1) {
    hash = Math.imul(hash ^ texte.charCodeAt(i), 0x01000193);
  }
  // Brassage final : deux textes voisins donnent des valeurs éloignées.
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  return (hash ^ (hash >>> 13)) >>> 0;
}

/**
 * Chapitre dont le quiz est proposé aujourd'hui.
 *
 * On interroge d'abord sur ce que l'élève a déjà ouvert ; s'il débute, sur le
 * premier chapitre de chaque matière. Le tirage déjà fait dans la journée est
 * gardé (ouvrir un nouveau chapitre ne change pas le quiz), et celui de la
 * veille n'est pas reproposé tant qu'il y a le choix.
 */
export function choisirQuizDuJour(
  chapitres: ChapterMeta[],
  progress: Pick<ProgressState, "statuts" | "visites">,
  date: string,
  tirage: TirageQuiz | null,
): ChapterMeta | null {
  const avecQuiz = chapitres.filter((chapitre) => chapitre.hasQuiz && !chapitre.enPreparation);
  if (!avecQuiz.length) return null;

  if (tirage?.date === date) {
    const garde = avecQuiz.find((chapitre) => chapitre.id === tirage.id);
    if (garde) return garde;
  }

  const etudies = avecQuiz.filter(
    (chapitre) => progress.visites[chapitre.id] || progress.statuts[chapitre.id] === "maitrise",
  );
  let choix = etudies;
  if (!choix.length) {
    const premiers = new Map<string, ChapterMeta>();
    for (const chapitre of avecQuiz) {
      const actuel = premiers.get(chapitre.matiere);
      if (!actuel || chapitre.ordre < actuel.ordre) premiers.set(chapitre.matiere, chapitre);
    }
    choix = [...premiers.values()];
  }
  if (choix.length > 1) choix = choix.filter((chapitre) => chapitre.id !== tirage?.id);

  return choix.reduce((meilleur, chapitre) =>
    empreinte(`${date}|${chapitre.id}`) > empreinte(`${date}|${meilleur.id}`) ? chapitre : meilleur,
  );
}
