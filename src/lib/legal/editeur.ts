import type { Env } from "@/lib/env";

/**
 * Qui tient Kayjang : nom, adresse et contacts affichés dans les pages légales.
 * Lus dans l'environnement, car le code est public sur GitHub et ces
 * informations personnelles doivent pouvoir changer sans rester dans
 * l'historique. Module pur.
 */
export interface Editeur {
  nom: string;
  adresse: string;
  email: string;
  whatsapp: string;
}

/** Variables exigées en ligne : la loi 2008-08 impose de les afficher. */
export const VARIABLES_EDITEUR = {
  nom: "LEGAL_NOM",
  adresse: "LEGAL_ADRESSE",
  email: "LEGAL_EMAIL",
  whatsapp: "LEGAL_WHATSAPP",
} as const satisfies Record<keyof Editeur, string>;

export function editeur(env: Env = process.env): Editeur {
  const lire = (champ: keyof Editeur) => env[VARIABLES_EDITEUR[champ]]?.trim() ?? "";
  return {
    nom: lire("nom"),
    adresse: lire("adresse"),
    email: lire("email"),
    whatsapp: lire("whatsapp"),
  };
}

/** Lien qui ouvre la discussion, ou `null` si le numéro est inutilisable. */
export function lienWhatsapp(numero: string): string | null {
  const chiffres = numero.replace(/\D/g, "");
  return chiffres.length >= 9 && chiffres.length <= 15 ? `https://wa.me/${chiffres}` : null;
}
