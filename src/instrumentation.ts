/**
 * Exécuté une fois au démarrage de chaque instance serveur (Next.js 16).
 *
 * Production fail-closed : si un secret ou une configuration obligatoire
 * manque, l'instance refuse de démarrer au lieu de tourner avec des valeurs
 * de démonstration. La phase `next build` est ignorée.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { assertProductionConfig } = await import("@/lib/env");
  assertProductionConfig();
}
