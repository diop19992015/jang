import { lireParcours, memeParcours, profilDepuisDemande } from "@/lib/account/parcours";
import { readAccountSession } from "@/lib/account/session";
import { json, jsonError, readJson, sameOrigin } from "@/lib/server/http";
import { getStore } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Choix du niveau et de la série, à l'ouverture du compte. Une seule fois :
 * ensuite, toute demande différente est refusée (409).
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi pour choisir ton niveau.", 401);

  const corps = await readJson(request, 4096).catch(() => null);
  const demande = profilDepuisDemande(corps);
  if (!demande) return jsonError("Choisis ton niveau et ta série.", 400);

  // Choix définitif : jamais pour un autre compte que celui affiché à l'élève.
  if ((corps as { compteId?: unknown }).compteId !== compte.userId) {
    return jsonError("Un autre élève est connecté sur cet appareil.", 409);
  }

  const store = getStore();
  try {
    const enregistre = lireParcours(await store.getProfil(compte.userId));
    if (enregistre) {
      return memeParcours(enregistre, demande)
        ? json({ ok: true })
        : jsonError("Le niveau et la série de ce compte sont déjà choisis.", 409);
    }
    await store.putUserData(compte.userId, "profile", demande);
    return json({ ok: true });
  } catch {
    return jsonError("Enregistrement impossible pour le moment. Réessaie dans un instant.", 503);
  }
}
