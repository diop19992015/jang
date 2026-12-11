import { NextResponse } from "next/server";

import {
  OAUTH_COOKIE,
  OAUTH_MAX_AGE,
  OAUTH_SUITE_COOKIE,
  cookieOauth,
  creerPkce,
  estFournisseur,
  fournisseursActifs,
  origine,
  pageRetour,
  urlAutorisation,
} from "@/lib/account/oauth";
import { accountCookieOptions } from "@/lib/account/session";
import { accountsEnabled } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Début de la connexion avec Google ou Apple : redirection vers Supabase Auth. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ fournisseur: string }> },
) {
  const { fournisseur } = await params;
  const base = origine(request);
  const suite = new URL(request.url).searchParams.get("suite");
  const retour = pageRetour(suite);
  const echec = () => NextResponse.redirect(new URL(`${retour}?connexion=echec`, base));

  if (!estFournisseur(fournisseur) || !accountsEnabled()) return echec();
  if (!(await fournisseursActifs()).includes(fournisseur)) return echec();

  const { verifier, challenge } = creerPkce();
  const response = NextResponse.redirect(
    urlAutorisation(fournisseur, `${base}/api/compte/oauth/retour`, challenge),
  );
  const temporaire = { ...accountCookieOptions(OAUTH_MAX_AGE), path: "/api/compte/oauth" };
  response.cookies.set(OAUTH_COOKIE, cookieOauth(fournisseur, verifier), temporaire);
  response.cookies.set(OAUTH_SUITE_COOKIE, retour === "/commencer" ? "commencer" : "compte", temporaire);
  return response;
}
