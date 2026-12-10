/**
 * Prochaine session des examens nationaux.
 *
 * `debut` reste `null` tant que l'arrêté ministériel fixant les dates n'est
 * pas publié : l'accueil n'affiche alors aucun compte à rebours général
 * (seulement celui de l'élève, s'il a saisi sa date). Dès la publication,
 * renseigner la date du premier jour d'épreuves au format AAAA-MM-JJ.
 */
export const SESSIONS_EXAMENS: Record<"BAC" | "BFEM", { annee: number; debut: string | null }> = {
  BAC: { annee: 2027, debut: null },
  BFEM: { annee: 2027, debut: null },
};
