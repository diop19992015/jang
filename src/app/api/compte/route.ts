import { NextResponse } from "next/server";

import { fournisseursActifs } from "@/lib/account/oauth";
import { codeEnabled } from "@/lib/account/otp";
import { offres, paywallActif } from "@/lib/billing/plans";
import { readAccountSession, ACCOUNT_COOKIE } from "@/lib/account/session";
import { viewerFromAccount } from "@/lib/account/viewer";
import { paymentProviderId } from "@/lib/billing/provider";
import { reponsesNonLues } from "@/lib/avis/avis";
import { supabaseConfig } from "@/lib/env";
import { lireParcours } from "@/lib/account/parcours";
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
  const config = supabaseConfig();
  const [viewer, fournisseurs, reponsesAvis] = await Promise.all([
    viewerFromAccount(compte),
    comptesOuverts && !compte ? fournisseursActifs() : Promise.resolve([]),
    // Les avis ne doivent jamais empêcher un élève d'ouvrir son compte.
    compte && config ? reponsesNonLues(compte.userId, config).catch(() => 0) : Promise.resolve(0),
  ]);
  // Niveau inconnu : mieux vaut une erreur (l'appareil garde ses données) que
  // proposer à un élève déjà inscrit de choisir de nouveau.
  if (viewer.droits.programme === "indisponible") return jsonError("Compte indisponible.", 503);
  return json({
    comptesOuverts,
    fournisseurs,
    parCode: comptesOuverts && !compte && codeEnabled(),
    connecte: Boolean(compte),
    identifiant: compte?.identifiant ?? null,
    compteId: compte?.userId ?? null,
    // Niveau et série définitifs ; absents tant que l'élève n'a pas choisi.
    profil: lireParcours(viewer.profil) ? viewer.profil : null,
    parcoursRequis: viewer.droits.programme === "a-choisir",
    plan: viewer.droits.plan,
    actifJusquAu: viewer.actifJusquAu,
    limites: viewer.droits.ia,
    compteRequis: viewer.droits.compteRequis,
    contenuComplet: viewer.droits.contenuComplet,
    paywall: paywallActif(),
    paiement: paymentProviderId(),
    offres: offres(),
    reponsesAvis,
  });
}

/** Déconnexion. Les données restent sur l'appareil et dans le compte. */
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(ACCOUNT_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
