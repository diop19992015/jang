import { getPaymentProvider, verifyWaveSignature, waveSessionState } from "@/lib/billing/provider";
import { reconcile } from "@/lib/billing/reconcile";
import { optionalEnv } from "@/lib/env";
import { getStore, StoreError } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Webhook Wave (à déclarer dans le portail Wave Business avec un « signing
 * secret » : WAVE_WEBHOOK_SECRET).
 *
 * - La signature est vérifiée sur le corps BRUT, avant tout parsing.
 * - Wave peut renvoyer le même événement plusieurs fois : le traitement est
 *   idempotent (`apply_payment`).
 * - Le montant et la devise sont revérifiés en base contre l'offre achetée.
 * - Réponse rapide (Wave attend < 5 s) ; en cas d'erreur interne on renvoie
 *   500 pour que Wave réessaie.
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const secret = optionalEnv("WAVE_WEBHOOK_SECRET");

  if (
    !verifyWaveSignature({
      header: request.headers.get("wave-signature"),
      rawBody,
      secret,
    })
  ) {
    return new Response("signature invalide", { status: 401 });
  }

  let event: { id?: string; type?: string; data?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return new Response("corps invalide", { status: 400 });
  }

  const type = event.type ?? "";
  if (!type.startsWith("checkout.session.") || !event.data) {
    // Autres événements (test.test_event, b2b…) : accusé de réception.
    return new Response("ok", { status: 200 });
  }

  const state = waveSessionState(event.data as unknown as Parameters<typeof waveSessionState>[0]);
  if (!state.paymentId) return new Response("ok", { status: 200 });

  const store = getStore();
  try {
    const payment = await store.getPayment(state.paymentId);
    if (!payment || payment.fournisseur !== "wave") {
      console.warn(JSON.stringify({ scope: "wave-webhook", event: event.id, erreur: "paiement inconnu" }));
      return new Response("ok", { status: 200 });
    }

    // Défense en profondeur : on relit la session chez Wave plutôt que de se
    // fier uniquement au contenu de l'événement.
    const provider = getPaymentProvider();
    const confirmed = provider?.id === "wave" ? await provider.retrieve(state.sessionRef) : state;

    const result = await reconcile(store, payment.id, confirmed);
    console.info(
      JSON.stringify({ scope: "wave-webhook", event: event.id, type, statut: result.statut }),
    );
    return new Response("ok", { status: 200 });
  } catch (caught) {
    console.warn(
      JSON.stringify({
        scope: "wave-webhook",
        event: event.id,
        erreur: caught instanceof Error ? caught.message : "inconnue",
      }),
    );
    // Erreur métier (montant incorrect, session incohérente) : réessayer ne
    // changera rien → 200 et alerte dans les journaux. Erreur technique → 500.
    if (caught instanceof StoreError && caught.status < 500) {
      return new Response("rejete", { status: 200 });
    }
    return new Response("erreur", { status: 500 });
  }
}
