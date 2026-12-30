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

/**
 * Erreurs serveur (pages, routes API, Server Actions) : enregistrées pour la
 * page de supervision. Seul le chemin est gardé, sans les paramètres d'URL
 * (qui peuvent contenir des données personnelles), avec un message tronqué.
 */
export async function onRequestError(
  error: unknown,
  request: { path: string; method: string },
  context: { routeType?: string },
) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const digest =
    typeof error === "object" && error !== null && "digest" in error
      ? String((error as { digest: unknown }).digest)
      : null;
  // Redirections et pages introuvables passent aussi par des erreurs internes.
  if (digest?.startsWith("NEXT_")) return;

  const { enregistrerErreurServeur } = await import("@/lib/supervision/journal");
  await enregistrerErreurServeur({
    chemin: request.path.split("?")[0] || "/",
    methode: request.method,
    typeRoute: context.routeType ?? null,
    message: error instanceof Error ? error.message : String(error),
    digest,
  });
}
