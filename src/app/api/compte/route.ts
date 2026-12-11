import { NextResponse } from "next/server";

import { fournisseursActifs } from "@/lib/account/oauth";
import { codeEnabled } from "@/lib/account/otp";
import { chapitresEssaiParMatiere, limitesIa, offres, paywallActif } from "@/lib/billing/plans";
import { readAccountSession, ACCOUNT_COOKIE } from "@/lib/account/session";
import { viewerFromAccount } from "@/lib/account/viewer";
import { paymentProviderId } from "@/lib/billing/provider";
import { json, sameOrigin, jsonError } from "@/lib/server/http";
import { accountsEnabled } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * État du compte : connecté ?, offre, échéance, limites, offres à vendre et
 * connexions disponibles (Google / Apple, code par e-mail ou SMS).
 */
export async function GET(request: Request) {
  const compte = readAccountSession(request);
  const comptesOuverts = accountsEnabled();
  const [viewer, fournisseurs] = await Promise.all([
    viewerFromAccount(compte),
    comptesOuverts && !compte ? fournisseursActifs() : Promise.resolve([]),
  ]);
  return json({
    comptesOuverts,
    fournisseurs,
    parCode: comptesOuverts && !compte && codeEnabled(),
    connecte: Boolean(compte),
    identifiant: compte?.identifiant ?? null,
    plan: viewer.droits.plan,
    actifJusquAu: viewer.actifJusquAu,
    limites: viewer.droits.ia,
    contenuComplet: viewer.droits.contenuComplet,
    paywall: paywallActif(),
    paiement: paymentProviderId(),
    offres: offres(),
    // Pour la fenêtre « mode invité » : ce que change un compte.
    comparatif: {
      chapitresInvite: chapitresEssaiParMatiere(),
      iaInvite: limitesIa("essai")?.jour ?? 0,
      iaGratuit: limitesIa("gratuit")?.jour ?? 0,
    },
  });
}

/** Déconnexion. Les données restent sur l'appareil et dans le compte. */
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(ACCOUNT_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
