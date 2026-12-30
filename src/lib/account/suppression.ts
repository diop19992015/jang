/**
 * Suppression définitive d'un compte élève. Supprimer l'utilisateur dans
 * Supabase Auth efface tout ce qui en dépend (`on delete cascade`, voir
 * supabase/schema.sql) : profil, progression, notes, abonnement et paiements.
 */
export class SuppressionError extends Error {}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Mot que l'élève doit écrire pour confirmer. */
export const MOT_SUPPRESSION = "SUPPRIMER";

export async function supprimerCompte(
  userId: string,
  config: { url: string; serviceKey: string },
  fetcher: typeof fetch = fetch,
): Promise<void> {
  if (!UUID.test(userId)) throw new SuppressionError("Compte invalide.");
  const response = await fetcher(`${config.url}/auth/v1/admin/users/${userId}`, {
    method: "DELETE",
    headers: {
      apikey: config.serviceKey,
      "Content-Type": "application/json",
      ...(config.serviceKey.startsWith("eyJ")
        ? { Authorization: `Bearer ${config.serviceKey}` }
        : {}),
    },
    // Vraie suppression : sans cela, Supabase pourrait garder l'utilisateur.
    body: JSON.stringify({ should_soft_delete: false }),
    signal: AbortSignal.timeout(10_000),
  });
  // 404 : déjà supprimé (double envoi, autre appareil).
  if (response.ok || response.status === 404) return;
  console.warn(JSON.stringify({ scope: "compte", etape: "suppression", status: response.status }));
  throw new SuppressionError("Suppression impossible pour le moment. Réessaie dans un instant.");
}
