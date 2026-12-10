import { NextResponse } from "next/server";
import { z } from "zod";

import { AttemptLimiter } from "@/lib/admin/attempts";
import { OtpError, parseIdentifiant, verifyCode } from "@/lib/account/otp";
import { ACCOUNT_COOKIE, accountCookieOptions, createAccountToken } from "@/lib/account/session";
import { jsonError, readJson, sameOrigin } from "@/lib/server/http";
import { accountsEnabled } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  identifiant: z.string().min(3).max(200),
  code: z.string().trim().regex(/^\d{6}$/, "Le code contient 6 chiffres."),
});

// 5 codes faux par identifiant et par quart d'heure, puis blocage.
const echecs = new AttemptLimiter(5, 15 * 60 * 1000);

/** Vérifie le code et ouvre la session de compte (cookie httpOnly). */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  if (!accountsEnabled()) return jsonError("Les comptes ne sont pas encore ouverts.", 503);

  let body: z.infer<typeof schema>;
  try {
    const parsed = schema.safeParse(await readJson(request, 2_000));
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Requête invalide.", 400);
    }
    body = parsed.data;
  } catch {
    return jsonError("Requête invalide.", 400);
  }

  const identifiant = parseIdentifiant(body.identifiant);
  if (!identifiant) return jsonError("Identifiant invalide.", 400);

  if (!echecs.allowed(identifiant.valeur)) {
    return jsonError("Trop d'essais. Demande un nouveau code dans quelques minutes.", 429);
  }

  try {
    const { userId } = await verifyCode(identifiant, body.code);
    echecs.succeed(identifiant.valeur);
    const { token } = createAccountToken(userId, identifiant.valeur);
    const response = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(ACCOUNT_COOKIE, token, accountCookieOptions());
    return response;
  } catch (caught) {
    if (caught instanceof OtpError) {
      if (caught.status === 401) echecs.fail(identifiant.valeur);
      return jsonError(caught.message, caught.status);
    }
    return jsonError("Connexion impossible pour le moment.", 502);
  }
}
