import { cookies } from "next/headers";

import { lireParcours, type Programme } from "@/lib/account/parcours";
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
  /** Profil enregistré dans le compte (`null` : niveau à choisir). */
  profil: unknown;
  droits: Droits;
}

export async function viewerFromAccount(compte: AccountSession | null): Promise<Viewer> {
  let actifJusquAu: string | null = null;
  let profil: unknown = null;
  let programme: Programme = "libre";
  if (compte) {
    const store = getStore();
    const [abonnement, enregistre] = await Promise.allSettled([
      store.getSubscriptionEnd(compte.userId),
      store.getProfil(compte.userId),
    ]);
    // Base indisponible : on dégrade vers le plan gratuit (fail-closed sur le premium).
    if (abonnement.status === "fulfilled") actifJusquAu = abonnement.value;
    // Idem pour le niveau : sans réponse, on n'ouvre pas un autre programme.
    if (enregistre.status === "fulfilled") {
      profil = enregistre.value;
      programme = lireParcours(profil) ?? "a-choisir";
    } else {
      programme = "indisponible";
    }
  }
  const plan = planDepuisAbonnement(Boolean(compte), actifJusquAu);
  return {
    compte,
    actifJusquAu,
    profil,
    droits: droitsPour(plan, process.env, accountsEnabled(), programme),
  };
}

/** Pour les Server Components / pages (cookies de next/headers). */
export async function getViewer(): Promise<Viewer> {
  const store = await cookies();
  return viewerFromAccount(verifyAccountToken(store.get(ACCOUNT_COOKIE)?.value));
}
