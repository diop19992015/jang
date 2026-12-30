import { NextResponse } from "next/server";

import { ACCOUNT_COOKIE, readAccountSession } from "@/lib/account/session";
import { MOT_SUPPRESSION, supprimerCompte } from "@/lib/account/suppression";
import { supabaseConfig } from "@/lib/env";
import { jsonError, readJson, sameOrigin } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Suppression définitive du compte connecté, demandée par l'élève. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour supprimer ton compte.", 401);

  const corps = (await readJson(request, 1024).catch(() => null)) as {
    compteId?: unknown;
    confirmation?: unknown;
  } | null;
  // Téléphone partagé : jamais le compte d'un autre élève.
  if (corps?.compteId !== compte.userId) {
    return jsonError("Un autre élève est connecté sur cet appareil.", 409);
  }
  if (corps.confirmation !== MOT_SUPPRESSION) return jsonError("Confirmation manquante.", 400);

  const config = supabaseConfig();
  if (!config) return jsonError("Comptes indisponibles.", 503);
  try {
    await supprimerCompte(compte.userId, config);
  } catch {
    return jsonError("Suppression impossible pour le moment. Réessaie dans un instant.", 503);
  }
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(ACCOUNT_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
