import { readAccountSession } from "@/lib/account/session";
import { viewerFromAccount } from "@/lib/account/viewer";
import { exercicePourDroits } from "@/lib/content/access";
import { getExercicesParIds } from "@/lib/content/loader";
import { json, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_IDS = 30;

/**
 * Énoncés et corrigés à la demande : GET /api/exercices?ids=a,b,c
 * Les corrigés réservés aux abonnés sont retirés côté serveur.
 */
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("ids") ?? "";
  const ids = [...new Set(raw.split(",").map((id) => id.trim()).filter(Boolean))];
  if (ids.length === 0) return json({ exercices: [] });
  if (ids.length > MAX_IDS) return jsonError(`${MAX_IDS} exercices maximum par requête.`, 400);

  const viewer = await viewerFromAccount(readAccountSession(request));
  const exercices = getExercicesParIds(ids).map((exercice) =>
    exercicePourDroits(exercice, viewer.droits),
  );
  return json({ exercices });
}
