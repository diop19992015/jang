/**
 * Fusion des données élève entre appareils (progression, notes, profil).
 *
 * Utilisée des deux côtés : le navigateur fusionne avant d'afficher, le
 * serveur fusionne avant d'enregistrer. Deux téléphones qui envoient en même
 * temps ne s'écrasent donc pas : chaque envoi est fusionné avec la version
 * en base. Les fonctions sont pures, commutatives autant que possible, et
 * tolèrent des données mal formées (anciennes versions, JSON abîmé).
 */

import type { Note, ProgressState, Profile, StatutChapitre } from "@/lib/types";

const RANG: Record<StatutChapitre, number> = { "a-faire": 0, "en-cours": 1, maitrise: 2 };

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function normalizeProgress(value: unknown): ProgressState {
  const input = record(value);
  const statuts: ProgressState["statuts"] = {};
  for (const [id, statut] of Object.entries(record(input.statuts))) {
    if (typeof statut === "string" && statut in RANG) statuts[id] = statut as StatutChapitre;
  }
  const visites: ProgressState["visites"] = {};
  for (const [id, date] of Object.entries(record(input.visites))) {
    if (typeof date === "string") visites[id] = date;
  }
  const quiz: ProgressState["quiz"] = {};
  for (const [id, raw] of Object.entries(record(input.quiz))) {
    const entry = record(raw);
    if (typeof entry.score === "number" && typeof entry.total === "number") {
      quiz[id] = {
        score: entry.score,
        total: entry.total,
        at: typeof entry.at === "string" ? entry.at : "",
      };
    }
  }
  return {
    statuts,
    visites,
    quiz,
    jours: strings(input.jours),
    revisions: strings(input.revisions),
  };
}

/** Statut le plus avancé, visite et quiz les plus récents, jours réunis. */
export function mergeProgress(a: unknown, b: unknown): ProgressState {
  const left = normalizeProgress(a);
  const right = normalizeProgress(b);

  const statuts = { ...left.statuts };
  for (const [id, statut] of Object.entries(right.statuts)) {
    const current = statuts[id];
    if (!current || RANG[statut] > RANG[current]) statuts[id] = statut;
  }

  const visites = { ...left.visites };
  for (const [id, date] of Object.entries(right.visites)) {
    if (!visites[id] || date > visites[id]) visites[id] = date;
  }

  const quiz = { ...left.quiz };
  for (const [id, entry] of Object.entries(right.quiz)) {
    if (!quiz[id] || entry.at > quiz[id].at) quiz[id] = entry;
  }

  return {
    statuts,
    visites,
    quiz,
    jours: [...new Set([...left.jours, ...right.jours])].sort(),
    revisions: [...new Set([...left.revisions, ...right.revisions])],
  };
}

export interface NotesPayload {
  notes: Note[];
  /** Notes supprimées : identifiant → date ISO de suppression. */
  supprimees: Record<string, string>;
}

function isNote(value: unknown): value is Note {
  const note = record(value);
  return typeof note.id === "string" && typeof note.contenu === "string";
}

export function normalizeNotes(value: unknown): NotesPayload {
  const input = record(value);
  const supprimees: Record<string, string> = {};
  for (const [id, date] of Object.entries(record(input.supprimees))) {
    if (typeof date === "string") supprimees[id] = date;
  }
  const notes = (Array.isArray(input.notes) ? input.notes : []).filter(isNote);
  return { notes, supprimees };
}

/**
 * Notes : par identifiant, la version modifiée le plus récemment gagne ; une
 * suppression plus récente que la dernière modification l'emporte.
 */
export function mergeNotes(a: unknown, b: unknown): NotesPayload {
  const left = normalizeNotes(a);
  const right = normalizeNotes(b);

  const supprimees = { ...left.supprimees };
  for (const [id, date] of Object.entries(right.supprimees)) {
    if (!supprimees[id] || date > supprimees[id]) supprimees[id] = date;
  }

  const parId = new Map<string, Note>();
  for (const note of [...left.notes, ...right.notes]) {
    const current = parId.get(note.id);
    if (!current || (note.updatedAt ?? "") > (current.updatedAt ?? "")) parId.set(note.id, note);
  }

  const notes = [...parId.values()].filter((note) => {
    const supprimeeLe = supprimees[note.id];
    return !supprimeeLe || (note.updatedAt ?? "") > supprimeeLe;
  });

  // On ne garde que 90 jours de suppressions : au-delà, plus d'appareil en retard.
  const limite = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
  for (const [id, date] of Object.entries(supprimees)) {
    if (date < limite) delete supprimees[id];
  }

  return { notes, supprimees };
}

export function isProfile(value: unknown): value is Profile {
  const profile = record(value);
  return (
    typeof profile.niveau === "string" &&
    ["3eme", "seconde", "premiere", "terminale"].includes(profile.niveau)
  );
}

/** Profil : celui de l'appareil s'il existe (choix récent), sinon celui du compte. */
export function mergeProfile(local: unknown, remote: unknown): Profile | null {
  if (isProfile(local)) return local;
  if (isProfile(remote)) return remote;
  return null;
}

/** Taille maximale acceptée par clé synchronisée (octets JSON). */
export const SYNC_MAX_BYTES = 512 * 1024;
