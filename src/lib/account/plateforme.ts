/**
 * Connexion proposée selon l'appareil : Google d'abord, sauf sur iPhone et iPad
 * où Apple (compte iCloud) passe en premier. Les deux restent toujours
 * visibles : un élève inscrit avec l'un doit retrouver son compte sur un autre
 * appareil, et sans compte rien ne s'ouvre. Module pur.
 */

export type Plateforme = "android" | "ios" | "autre";
export type FournisseurConnexion = "google" | "apple";

export function detecterPlateforme(userAgent: string, pointsTactiles = 0): Plateforme {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  // iPadOS se présente comme un Mac : on le reconnaît à son écran tactile.
  if (/macintosh/i.test(userAgent) && pointsTactiles > 1) return "ios";
  return "autre";
}

const ORDRE: Record<Plateforme, FournisseurConnexion[]> = {
  android: ["google", "apple"],
  ios: ["apple", "google"],
  autre: ["google", "apple"],
};

/** Boutons à afficher : les connexions activées, celle de l'appareil en premier. */
export function boutonsConnexion(
  plateforme: Plateforme,
  actifs: readonly FournisseurConnexion[],
): FournisseurConnexion[] {
  return ORDRE[plateforme].filter((fournisseur) => actifs.includes(fournisseur));
}
