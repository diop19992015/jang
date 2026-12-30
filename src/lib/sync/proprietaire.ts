import {
  STORAGE_KEYS,
  STORAGE_RESERVE,
  readStorage,
  removeStorage,
  writeStorage,
} from "@/lib/storage";

/**
 * Un téléphone sert souvent à plusieurs élèves. Les données locales
 * appartiennent à UN compte : quand un autre élève se connecte, celles du
 * précédent sont mises de côté (elles l'attendent), jamais mélangées.
 */
const PERSONNELLES = [
  STORAGE_KEYS.profile,
  STORAGE_KEYS.progress,
  STORAGE_KEYS.notes,
  STORAGE_KEYS.notesSupprimees,
  STORAGE_KEYS.aiHistory,
  "jang:v1:ai-context",
] as const;

/** Compte supprimé : rien de cet élève ne reste sur l'appareil. */
export function oublierDonnees() {
  for (const cle of [...PERSONNELLES, STORAGE_KEYS.proprietaire]) removeStorage(cle);
}

/**
 * À appeler dès que le compte est connu. Renvoie `true` si les données de
 * l'appareil ont changé d'élève : la page doit alors être rechargée.
 */
export function attribuerDonnees(compteId: string): boolean {
  const precedent = readStorage<string | null>(STORAGE_KEYS.proprietaire, null);
  if (precedent === compteId) return false;
  // Données sans propriétaire : celles de l'élève avant son inscription.
  if (!precedent) {
    writeStorage(STORAGE_KEYS.proprietaire, compteId);
    return false;
  }

  const reserve: Record<string, unknown> = {};
  for (const cle of PERSONNELLES) {
    const valeur = readStorage<unknown>(cle, null);
    if (valeur !== null) reserve[cle] = valeur;
    removeStorage(cle);
  }
  // Après l'effacement, pour que la place soit libre. Si même cela échoue, on
  // ne recharge pas, pour ne pas tourner en boucle.
  if (!writeStorage(STORAGE_KEYS.proprietaire, compteId)) return false;
  writeStorage(STORAGE_RESERVE + precedent, reserve);

  const retrouvees = readStorage<Record<string, unknown>>(STORAGE_RESERVE + compteId, {});
  for (const cle of PERSONNELLES) if (cle in retrouvees) writeStorage(cle, retrouvees[cle]);
  removeStorage(STORAGE_RESERVE + compteId);
  return true;
}
