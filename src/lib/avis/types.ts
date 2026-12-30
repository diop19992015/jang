/** Avis des élèves : ce que partagent le serveur et les pages. Module pur. */
export const TYPES_AVIS = ["ajout", "amelioration", "erreur", "autre"] as const;
export type TypeAvis = (typeof TYPES_AVIS)[number];

export const AVIS_MIN = 5;
export const AVIS_MAX = 1000;
/** Avis acceptés par élève sur 24 heures. */
export const AVIS_PAR_JOUR = 5;

export interface Avis {
  id: number;
  type: TypeAvis;
  message: string;
  page: string | null;
  creeLe: string;
  reponse: string | null;
  reponduLe: string | null;
  lueLe: string | null;
}

export function lireType(valeur: unknown): TypeAvis | null {
  return TYPES_AVIS.find((type) => type === valeur) ?? null;
}

/** Seules les pages de chapitre sont gardées : jamais une adresse libre. */
export function lirePageAvis(valeur: unknown): string | null {
  return typeof valeur === "string" &&
    valeur.length <= 200 &&
    /^\/chapitre\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(valeur)
    ? valeur
    : null;
}

/** Page « Ton avis », prête à signaler une erreur dans ce chapitre. */
export function signalerHref(chapitre: string): string {
  return `/avis?type=erreur&page=${encodeURIComponent(chapitre)}`;
}
