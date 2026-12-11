import { NextResponse } from "next/server";

import {
  NOMS_FOURNISSEURS,
  OAUTH_COOKIE,
  OAUTH_MAX_AGE,
  cookieOauth,
  creerPkce,
  estFournisseur,
  fournisseursActifs,
  origine,
  simulationOauth,
  urlAutorisation,
} from "@/lib/account/oauth";
import { ACCOUNT_COOKIE, accountCookieOptions, createAccountToken } from "@/lib/account/session";
import { accountsEnabled, devUserId } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Début de la connexion avec Google ou Apple : redirection vers Supabase Auth. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ fournisseur: string }> },
) {
  const { fournisseur } = await params;
  const base = origine(request);
  const echec = () => NextResponse.redirect(new URL("/compte?connexion=echec", base));

  if (!estFournisseur(fournisseur) || !accountsEnabled()) return echec();
  if (!(await fournisseursActifs()).includes(fournisseur)) return echec();

  // Développement sans Supabase : compte simulé, pour essayer le parcours.
  if (simulationOauth()) {
    const { token } = createAccountToken(
      devUserId(`${fournisseur}:simulation`),
      `Compte ${NOMS_FOURNISSEURS[fournisseur]} (simulation)`,
    );
    const response = NextResponse.redirect(new URL("/compte?connexion=ok", base));
    response.cookies.set(ACCOUNT_COOKIE, token, accountCookieOptions());
    return response;
  }

  const { verifier, challenge } = creerPkce();
  const response = NextResponse.redirect(
    urlAutorisation(fournisseur, `${base}/api/compte/oauth/retour`, challenge),
  );
  response.cookies.set(OAUTH_COOKIE, cookieOauth(fournisseur, verifier), {
    ...accountCookieOptions(OAUTH_MAX_AGE),
    path: "/api/compte/oauth",
  });
  return response;
}
