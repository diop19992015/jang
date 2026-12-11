/**
 * Connexion proposée selon l'appareil : Google sur Android, Apple (compte
 * iCloud) sur iPhone et iPad, les deux ailleurs (ordinateur). Module pur.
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

const PAR_PLATEFORME: Record<Plateforme, FournisseurConnexion[]> = {
  android: ["google"],
  ios: ["apple"],
  autre: ["google", "apple"],
};

/** Boutons à afficher : ceux de l'appareil, parmi les connexions activées. */
export function boutonsConnexion(
  plateforme: Plateforme,
  actifs: readonly FournisseurConnexion[],
): FournisseurConnexion[] {
  return PAR_PLATEFORME[plateforme].filter((fournisseur) => actifs.includes(fournisseur));
}
