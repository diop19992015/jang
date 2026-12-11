import { cookies } from "next/headers";

import { droitsPour, planDepuisAbonnement, type Droits } from "@/lib/billing/plans";
import { ACCOUNT_COOKIE, verifyAccountToken, type AccountSession } from "@/lib/account/session";
import { accountsEnabled, getStore } from "@/lib/server/store";

/**
 * « Qui regarde ? » — calculé côté serveur à chaque requête.
 * Les droits (contenu complet, quota IA) ne sont JAMAIS lus depuis le
 * navigateur : ils découlent de la session signée et de la base.
 */
export interface Viewer {
  compte: AccountSession | null;
  actifJusquAu: string | null;
  droits: Droits;
}

export async function viewerFromAccount(compte: AccountSession | null): Promise<Viewer> {
  let actifJusquAu: string | null = null;
  if (compte) {
    try {
      actifJusquAu = await getStore().getSubscriptionEnd(compte.userId);
    } catch {
      // Base indisponible : on dégrade vers le plan gratuit (fail-closed sur le premium).
      actifJusquAu = null;
    }
  }
  const plan = planDepuisAbonnement(Boolean(compte), actifJusquAu);
  return { compte, actifJusquAu, droits: droitsPour(plan, process.env, accountsEnabled()) };
}

/** Pour les Server Components / pages (cookies de next/headers). */
export async function getViewer(): Promise<Viewer> {
  const store = await cookies();
  return viewerFromAccount(verifyAccountToken(store.get(ACCOUNT_COOKIE)?.value));
}
