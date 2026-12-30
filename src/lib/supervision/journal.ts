import { getStore } from "@/lib/server/store";
import type { ErreurServeur } from "@/lib/supervision/donnees";

/**
 * Enregistre une erreur serveur pour la supervision, sans jamais en provoquer
 * une autre : écriture bornée à 1,5 s, échec seulement journalisé.
 */
export async function enregistrerErreurServeur(erreur: ErreurServeur): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      getStore().recordServerError(erreur),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("délai dépassé")), 1500);
      }),
    ]);
  } catch (caught) {
    console.warn(JSON.stringify({ scope: "journal", erreur: (caught as Error)?.message ?? "inconnue" }));
  } finally {
    if (timer) clearTimeout(timer);
  }
}
