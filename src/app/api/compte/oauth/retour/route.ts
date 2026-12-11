import { NextResponse } from "next/server";

import {
  OAUTH_COOKIE,
  OAUTH_SUITE_COOKIE,
  echangerCode,
  lireCookieOauth,
  origine,
  pageRetour,
} from "@/lib/account/oauth";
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
  const cookies = request.headers.get("cookie");
  const pkce = lireCookieOauth(readCookie(cookies, OAUTH_COOKIE));
  const retour = pageRetour(readCookie(cookies, OAUTH_SUITE_COOKIE));

  const fin = (etat: "ok" | "echec") => {
    const response = NextResponse.redirect(new URL(`${retour}?connexion=${etat}`, base));
    // Le vérificateur ne sert qu'une fois.
    const efface = { ...accountCookieOptions(0), path: "/api/compte/oauth" };
    response.cookies.set(OAUTH_COOKIE, "", efface);
    response.cookies.set(OAUTH_SUITE_COOKIE, "", efface);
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
