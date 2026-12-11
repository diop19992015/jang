import { NextResponse } from "next/server";

import { OAUTH_COOKIE, echangerCode, lireCookieOauth, origine } from "@/lib/account/oauth";
import {
  ACCOUNT_COOKIE,
  accountCookieOptions,
  createAccountToken,
  readCookie,
} from "@/lib/account/session";
import { accountsEnabled } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Retour de Google ou d'Apple (via Supabase) : échange du code, ouverture de
 * la session de compte, puis retour à la page Compte.
 */
export async function GET(request: Request) {
  const base = origine(request);
  const code = new URL(request.url).searchParams.get("code");
  const pkce = lireCookieOauth(readCookie(request.headers.get("cookie"), OAUTH_COOKIE));

  const fin = (etat: "ok" | "echec") => {
    const response = NextResponse.redirect(new URL(`/compte?connexion=${etat}`, base));
    // Le vérificateur ne sert qu'une fois.
    response.cookies.set(OAUTH_COOKIE, "", { ...accountCookieOptions(0), path: "/api/compte/oauth" });
    return response;
  };

  // Pas de code : l'élève a annulé, ou le fournisseur a refusé (`?error=…`).
  if (!code || !pkce || !accountsEnabled()) return fin("echec");

  try {
    const { userId, identifiant } = await echangerCode(code, pkce.verifier);
    const { token } = createAccountToken(userId, identifiant);
    const response = fin("ok");
    response.cookies.set(ACCOUNT_COOKIE, token, accountCookieOptions());
    return response;
  } catch {
    return fin("echec");
  }
}
