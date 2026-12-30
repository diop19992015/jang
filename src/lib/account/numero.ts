/**
 * Numéro d'élève : début de l'identifiant du compte (« 8F3A-21C4 »). L'élève
 * le lit dans sa page Compte et le donne à l'administrateur : il départage
 * deux élèves qui portent le même nom. Module pur.
 */
export function numeroEleve(compteId: string): string {
  const debut = compteId.replace(/-/g, "").slice(0, 8).toUpperCase();
  return `${debut.slice(0, 4)}-${debut.slice(4)}`;
}

/** Les huit caractères d'un numéro écrit à la main, ou `null`. */
export function lireNumero(texte: string): string | null {
  const brut = texte.trim().replace(/^n[°o]\s*/i, "").replace(/[\s-]/g, "").toLowerCase();
  return /^[0-9a-f]{8}$/.test(brut) ? brut : null;
}
