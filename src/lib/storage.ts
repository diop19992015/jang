"use client";

/**
 * Petite couche de stockage local tolérante aux erreurs (mode privé,
 * quota dépassé, JSON corrompu…). Les notes et la progression fonctionnent
 * hors ligne grâce à elle.
 */

const PREFIX = "jang:v1:";

export const STORAGE_KEYS = {
  profile: `${PREFIX}profile`,
  progress: `${PREFIX}progress`,
  notes: `${PREFIX}notes`,
  settings: `${PREFIX}settings`,
  aiHistory: `${PREFIX}ai-history`,
  aiUsage: `${PREFIX}ai-usage`,
  bubbles: `${PREFIX}bubbles`,
  intro: `${PREFIX}intro`,
  notesSupprimees: `${PREFIX}notes-supprimees`,
  /** Identité visuelle déjà appliquée sur cet appareil (migration unique). */
  identite: `${PREFIX}identite`,
} as const;

/** Clés synchronisées avec le compte (voir sync-provider). */
export const SYNCED_KEYS = [STORAGE_KEYS.progress, STORAGE_KEYS.notes, STORAGE_KEYS.profile] as const;

/** Émis après chaque écriture locale d'une clé synchronisée. */
export const STORAGE_WRITE_EVENT = "jang:storage-write";
/** Émis quand la synchronisation a remplacé des données locales : relire. */
export const STORAGE_SYNCED_EVENT = "jang:storage-synced";

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    if ((SYNCED_KEYS as readonly string[]).includes(key)) {
      window.dispatchEvent(new CustomEvent(STORAGE_WRITE_EVENT, { detail: key }));
    }
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
