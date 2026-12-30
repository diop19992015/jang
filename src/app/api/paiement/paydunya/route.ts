import { getPaymentProvider, paydunyaTokenFromNotification } from "@/lib/billing/provider";
import { reconcile } from "@/lib/billing/reconcile";
import { getStore, StoreError } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Notification de paiement PayDunya (`callback_url` de la facture).
 *
 * Son contenu n'est PAS cru sur parole : on n'en retient que le jeton de la
 * facture, puis on relit la facture chez PayDunya avec nos propres clés.
 * Une notification forgée ne peut donc rien activer : au pire, elle déclenche
 * une vérification de plus. Traitement idempotent (`apply_payment`), montant
 * revérifié contre l'offre achetée.
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  if (rawBody.length > 20_000) return new Response("trop long", { status: 413 });
  const token = paydunyaTokenFromNotification(rawBody, request.headers.get("content-type") ?? "");
  if (!token) return new Response("ok", { status: 200 });

  const provider = getPaymentProvider();
  if (provider?.id !== "paydunya") return new Response("ok", { status: 200 });

  try {
    const state = await provider.retrieve(token);
    if (!state.paymentId) return new Response("ok", { status: 200 });

    const store = getStore();
    const payment = await store.getPayment(state.paymentId);
    if (!payment || payment.fournisseur !== "paydunya" || payment.sessionRef !== token) {
      console.warn(JSON.stringify({ scope: "paydunya-ipn", erreur: "facture sans paiement correspondant" }));
      return new Response("ok", { status: 200 });
    }

    const result = await reconcile(store, payment.id, state);
    console.info(JSON.stringify({ scope: "paydunya-ipn", statut: result.statut }));
    return new Response("ok", { status: 200 });
  } catch (caught) {
    console.warn(
      JSON.stringify({ scope: "paydunya-ipn", erreur: caught instanceof Error ? caught.message : "inconnue" }),
    );
    // Erreur métier (montant incorrect…) : réessayer ne changera rien.
    if (caught instanceof StoreError && caught.status < 500) return new Response("rejete", { status: 200 });
    return new Response("erreur", { status: 500 });
  }
}
