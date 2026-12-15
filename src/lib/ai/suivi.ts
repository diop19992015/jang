import { getStore, type AiAppel } from "@/lib/server/store";

/**
 * Enregistre un appel à l'IA pour la page de suivi (/admin/suivi).
 *
 * Ne bloque jamais l'élève : l'écriture est bornée dans le temps et une
 * erreur de base est seulement journalisée.
 */
export async function enregistrerAppel(appel: AiAppel, delaiMs = 1500): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      getStore().recordAiCall(appel),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("délai dépassé")), delaiMs);
      }),
    ]);
  } catch (caught) {
    console.warn(JSON.stringify({ scope: "suivi", erreur: (caught as Error)?.message ?? "inconnue" }));
  } finally {
    if (timer) clearTimeout(timer);
  }
}
