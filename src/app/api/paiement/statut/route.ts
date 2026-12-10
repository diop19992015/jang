import { readAccountSession } from "@/lib/account/session";
import { getPaymentProvider } from "@/lib/billing/provider";
import { reconcile } from "@/lib/billing/reconcile";
import { json, jsonError } from "@/lib/server/http";
import { getStore } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Statut d'un paiement, appelé par la page Compte au retour de Wave.
 * Si le webhook n'est pas encore arrivé, on interroge le fournisseur
 * directement (rapprochement) : l'élève n'attend pas.
 */
export async function GET(request: Request) {
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Connecte-toi.", 401);

  const id = new URL(request.url).searchParams.get("id") ?? "";
  const store = getStore();
  const payment = await store.getPayment(id).catch(() => null);
  // Même réponse pour « introuvable » et « pas à toi » : rien à deviner.
  if (!payment || payment.userId !== compte.userId) return jsonError("Paiement introuvable.", 404);

  if (payment.statut !== "en_attente" || !payment.sessionRef) {
    const actifJusquAu = await store.getSubscriptionEnd(compte.userId).catch(() => null);
    return json({ statut: payment.statut, actifJusquAu });
  }

  const provider = getPaymentProvider();
  if (!provider || provider.id !== payment.fournisseur) {
    return json({ statut: payment.statut, actifJusquAu: null });
  }

  try {
    const state = await provider.retrieve(payment.sessionRef);
    return json(await reconcile(store, payment.id, state));
  } catch {
    return json({ statut: "en_attente", actifJusquAu: null });
  }
}
