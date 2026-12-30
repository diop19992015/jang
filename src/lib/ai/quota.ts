import { coutMessage, limiteIpEssai, type Droits } from "@/lib/billing/plans";
import { dayKey } from "@/lib/ai/limiter";
import type { QuotaEntry } from "@/lib/server/store";

/** Compteurs d'un compte : messages du jour et du mois en cours. */
export function clesCompte(userId: string, now: Date): { jour: string; mois: string } {
  const jour = dayKey(now);
  return { jour: `u:${userId}:j:${jour}`, mois: `u:${userId}:m:${jour.slice(0, 7)}` };
}

/**
 * Construit les compteurs de quota à consommer pour un message (aucun pour
 * une offre illimitée).
 *
 * - Compte connecté : jour + mois du compte (le quota suit l'élève sur tous
 *   ses appareils et ne se contourne pas en effaçant les cookies).
 * - Sans compte (là où l'on ne peut pas en créer) : jour + mois de l'appareil, plus un plafond journalier
 *   par adresse IP hachée (contre l'effacement répété du cookie).
 */
export function quotaEntries(input: {
  droits: Droits;
  userId: string | null;
  deviceId: string;
  ipHash: string | null;
  now?: Date;
}): QuotaEntry[] {
  const now = input.now ?? new Date();
  const jour = dayKey(now);
  const mois = jour.slice(0, 7);
  const finJour = dayKey(new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000));
  const finMois = dayKey(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 2)));
  const { ia } = input.droits;
  if (!ia) return [];

  if (input.userId) {
    const cles = clesCompte(input.userId, now);
    return [
      { cle: cles.jour, limite: ia.jour, expireLe: finJour },
      { cle: cles.mois, limite: ia.mois, expireLe: finMois },
    ];
  }

  const entries: QuotaEntry[] = [
    { cle: `a:${input.deviceId}:j:${jour}`, limite: ia.jour, expireLe: finJour },
    { cle: `a:${input.deviceId}:m:${mois}`, limite: ia.mois, expireLe: finMois },
  ];
  if (input.ipHash) {
    entries.push({ cle: `ip:${input.ipHash}:j:${jour}`, limite: limiteIpEssai(), expireLe: finJour });
  }
  return entries;
}

export { coutMessage };

/**
 * Une seule réponse en cours par élève (en mémoire, par instance) : protège
 * contre les doubles clics. Le quota, lui, est en base.
 */
export class InFlightGuard {
  private readonly active = new Set<string>();

  begin(id: string): boolean {
    if (this.active.has(id)) return false;
    this.active.add(id);
    return true;
  }

  end(id: string): void {
    this.active.delete(id);
  }
}
