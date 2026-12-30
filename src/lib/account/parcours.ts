import { isProfile } from "@/lib/sync/merge";
import {
  SERIES,
  examenDuNiveau,
  niveauADesSeries,
  type NiveauId,
  type Profile,
  type SerieId,
} from "@/lib/types";

/**
 * Parcours d'un compte : un seul niveau et une seule série, choisis à
 * l'ouverture du compte et définitifs. La version de référence est celle de la
 * base ; ce que le navigateur envoie ensuite ne la change jamais. Module pur.
 */
export interface Parcours {
  niveau: NiveauId;
  /** `null` seulement en 3ème, qui n'a pas de série. */
  serie: SerieId | null;
}

/**
 * Ce qu'un visiteur peut ouvrir :
 * - `libre`        : tout (comptes fermés, en développement) ;
 * - `a-choisir`    : compte ouvert, niveau pas encore choisi ;
 * - `indisponible` : base injoignable, on ne sait pas ;
 * - un parcours    : ce niveau et cette série, rien d'autre.
 */
export type Programme = "libre" | "a-choisir" | "indisponible" | Parcours;

function serieValide(value: unknown): value is SerieId {
  return typeof value === "string" && (SERIES as readonly string[]).includes(value);
}

/**
 * Parcours enregistré, ou `null` s'il reste à choisir. Un lycéen sans série
 * verrait toutes les séries, et l'ancienne série « L » n'est pas précise :
 * dans les deux cas, le choix reste à faire.
 */
export function lireParcours(profil: unknown): Parcours | null {
  if (!isProfile(profil)) return null;
  if (!niveauADesSeries(profil.niveau)) return { niveau: profil.niveau, serie: null };
  if (!serieValide(profil.serie) || profil.serieAPreciser) return null;
  return { niveau: profil.niveau, serie: profil.serie };
}

export function memeParcours(a: Parcours, b: Parcours): boolean {
  return a.niveau === b.niveau && a.serie === b.serie;
}

/** Le contenu fait-il partie du parcours ? (sans série indiquée : à toutes) */
export function dansParcours(
  contenu: { niveau: NiveauId; series: readonly SerieId[] },
  parcours: Parcours,
): boolean {
  if (contenu.niveau !== parcours.niveau) return false;
  if (contenu.series.length === 0 || parcours.serie === null) return true;
  return contenu.series.includes(parcours.serie);
}

/**
 * Profil avec le niveau et la série du compte. S'il date d'une autre classe
 * (changée par l'administrateur), sa date d'examen n'est plus la bonne.
 */
export function figerParcours(profil: Profile, parcours: Parcours): Profile {
  return {
    ...profil,
    niveau: parcours.niveau,
    serie: parcours.serie,
    serieAPreciser: false,
    dateExamen: profil.niveau === parcours.niveau ? (profil.dateExamen ?? null) : null,
    examen: examenDuNiveau(parcours.niveau),
  };
}

function texte(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Demande d'ouverture de parcours → profil complet, ou `null` si invalide. */
export function profilDepuisDemande(value: unknown, now = new Date()): Profile | null {
  const parcours = lireParcours(value);
  if (!parcours) return null;
  const demande = value as Record<string, unknown>;
  const date = texte(demande.dateExamen, 10);
  return {
    prenom: texte(demande.prenom, 40),
    ...parcours,
    serieAPreciser: false,
    dateExamen: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    examen: examenDuNiveau(parcours.niveau),
    objectif: texte(demande.objectif, 80) || null,
    createdAt: now.toISOString(),
  };
}
