import { readAccountSession } from "@/lib/account/session";
import { json, jsonError, readJson, sameOrigin } from "@/lib/server/http";
import { getStore, type SyncKey } from "@/lib/server/store";
import { mergeNotes, mergeProfile, mergeProgress, SYNC_MAX_BYTES } from "@/lib/sync/merge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

class TooLarge extends Error {
  constructor(readonly key: SyncKey) {
    super("trop volumineux");
  }
}

/** Données synchronisées du compte (progression, notes, profil). */
export async function GET(request: Request) {
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour synchroniser.", 401);
  try {
    const data = await getStore().getUserData(compte.userId);
    return json({
      progress: data.progress?.valeur ?? null,
      notes: data.notes?.valeur ?? null,
      profile: data.profile?.valeur ?? null,
    });
  } catch {
    return jsonError("Synchronisation indisponible.", 503);
  }
}

/**
 * Envoi depuis un appareil : chaque clé est FUSIONNÉE avec la version en
 * base avant écriture, puis la version fusionnée est renvoyée.
 */
export async function PUT(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour synchroniser.", 401);

  let body: Record<string, unknown>;
  try {
    const parsed = await readJson(request, SYNC_MAX_BYTES * 3);
    if (!parsed || typeof parsed !== "object") throw new Error("invalide");
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError("Données trop volumineuses ou invalides.", 413);
  }

  const store = getStore();
  try {
    const stored = await store.getUserData(compte.userId);
    const out: Record<SyncKey, unknown> = {
      progress: stored.progress?.valeur ?? null,
      notes: stored.notes?.valeur ?? null,
      profile: stored.profile?.valeur ?? null,
    };

    const writes: Promise<void>[] = [];
    const write = (key: SyncKey, value: unknown) => {
      if (JSON.stringify(value).length > SYNC_MAX_BYTES) throw new TooLarge(key);
      out[key] = value;
      writes.push(store.putUserData(compte.userId, key, value));
    };

    if ("progress" in body) write("progress", mergeProgress(out.progress, body.progress));
    if ("notes" in body) write("notes", mergeNotes(out.notes, body.notes));
    if ("profile" in body) {
      const profile = mergeProfile(body.profile, out.profile);
      if (profile) write("profile", profile);
    }
    await Promise.all(writes);
    return json(out);
  } catch (caught) {
    if (caught instanceof TooLarge) {
      return jsonError(
        caught.key === "notes"
          ? "Tes notes sont trop volumineuses pour être synchronisées (512 Ko maximum)."
          : "Données trop volumineuses pour la synchronisation.",
        413,
      );
    }
    return jsonError("Synchronisation indisponible.", 503);
  }
}
