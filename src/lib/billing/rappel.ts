const JOUR = 24 * 60 * 60 * 1000;
/** Prévenir dans les derniers jours du pass, puis encore un peu après sa fin. */
export const RAPPEL_AVANT_JOURS = 5;
export const RAPPEL_APRES_JOURS = 7;

export type RappelPremium = { type: "bientot"; jours: number } | { type: "termine" };

/** Rappel à afficher selon la fin du pass, ou `null`. Module pur. */
export function rappelPremium(
  actifJusquAu: string | null,
  maintenant = Date.now(),
): RappelPremium | null {
  const fin = actifJusquAu ? Date.parse(actifJusquAu) : NaN;
  if (!Number.isFinite(fin)) return null;
  const reste = fin - maintenant;
  if (reste > 0) {
    const jours = Math.ceil(reste / JOUR);
    return jours <= RAPPEL_AVANT_JOURS ? { type: "bientot", jours } : null;
  }
  return -reste <= RAPPEL_APRES_JOURS * JOUR ? { type: "termine" } : null;
}
