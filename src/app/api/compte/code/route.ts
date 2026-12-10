import { z } from "zod";

import { AttemptLimiter } from "@/lib/admin/attempts";
import { OtpError, parseIdentifiant, sendCode } from "@/lib/account/otp";
import { clientIp } from "@/lib/server/ip";
import { jsonError, json, readJson, sameOrigin } from "@/lib/server/http";
import { accountsEnabled } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({ identifiant: z.string().min(3).max(200) });

// Freins contre l'envoi massif de codes (coût e-mail/SMS, harcèlement).
const parIp = new AttemptLimiter(8, 15 * 60 * 1000);
const parIdentifiant = new AttemptLimiter(3, 15 * 60 * 1000);

/** Envoie un code de connexion à 6 chiffres. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  if (!accountsEnabled()) return jsonError("Les comptes ne sont pas encore ouverts.", 503);

  let identifiant;
  try {
    const parsed = schema.safeParse(await readJson(request, 2_000));
    identifiant = parsed.success ? parseIdentifiant(parsed.data.identifiant) : null;
  } catch {
    identifiant = null;
  }
  if (!identifiant) {
    return jsonError("Indique une adresse e-mail valide (ou un numéro au format +221…).", 400);
  }

  const ip = clientIp(request.headers);
  if (!parIp.allowed(ip) || !parIdentifiant.allowed(identifiant.valeur)) {
    return jsonError("Trop de demandes de code. Réessaie dans quelques minutes.", 429);
  }
  parIp.fail(ip);
  parIdentifiant.fail(identifiant.valeur);

  try {
    await sendCode(identifiant);
  } catch (caught) {
    if (caught instanceof OtpError) return jsonError(caught.message, caught.status);
    return jsonError("Impossible d'envoyer le code pour le moment.", 502);
  }
  return json({ ok: true, type: identifiant.type });
}
