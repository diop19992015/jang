import { readAccountSession } from "@/lib/account/session";
import { AvisError, envoyerAvis, marquerLues, mesAvis } from "@/lib/avis/avis";
import { supabaseConfig } from "@/lib/env";
import { json, jsonError, readJson, sameOrigin } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function echec(error: unknown) {
  return error instanceof AvisError
    ? jsonError(error.message, error.status)
    : jsonError("Service indisponible pour le moment. Réessaie dans un instant.", 503);
}

/** Avis de l'élève connecté, avec les réponses. */
export async function GET(request: Request) {
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour donner ton avis.", 401);
  const config = supabaseConfig();
  if (!config) return jsonError("Comptes indisponibles.", 503);
  try {
    return json({ avis: await mesAvis(compte.userId, config) });
  } catch (error) {
    return echec(error);
  }
}

/** Nouvel avis. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour donner ton avis.", 401);
  const corps = (await readJson(request, 8192).catch(() => null)) as Record<string, unknown> | null;
  // Téléphone partagé : jamais au nom d'un autre élève.
  if (corps?.compteId !== compte.userId) {
    return jsonError("Un autre élève est connecté sur cet appareil. Recharge la page.", 409);
  }
  const config = supabaseConfig();
  if (!config) return jsonError("Comptes indisponibles.", 503);
  try {
    return json({ avis: await envoyerAvis(compte.userId, corps, config) }, 201);
  } catch (error) {
    return echec(error);
  }
}

/** L'élève a ouvert la page : ses réponses ne sont plus nouvelles. */
export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour donner ton avis.", 401);
  const config = supabaseConfig();
  if (!config) return jsonError("Comptes indisponibles.", 503);
  try {
    await marquerLues(compte.userId, config);
    return json({ ok: true });
  } catch (error) {
    return echec(error);
  }
}
