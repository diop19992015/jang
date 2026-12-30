/**
 * Connexion proposée selon l'appareil : Google sur Android, Apple (compte
 * iCloud) sur iPhone et iPad, les deux ailleurs (ordinateur). Si la connexion
 * habituelle de l'appareil n'est pas activée, on propose celles qui le sont :
 * sans compte rien ne s'ouvre, un élève ne doit jamais rester sans bouton.
 * Module pur.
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
  const habituels = PAR_PLATEFORME[plateforme].filter((fournisseur) => actifs.includes(fournisseur));
  return habituels.length > 0 ? habituels : [...actifs];
}
