import type { SessionState } from "@/lib/billing/provider";
import type { Store } from "@/lib/server/store";

/**
 * Applique l'état d'une session de paiement au paiement local.
 * Idempotent : appelé par le webhook ET par la page de retour, dans
 * n'importe quel ordre, autant de fois que nécessaire.
 */
export async function reconcile(
  store: Store,
  paymentId: string,
  state: SessionState,
): Promise<{ statut: "en_attente" | "paye" | "echoue"; actifJusquAu: string | null }> {
  if (state.paymentId && state.paymentId !== paymentId) {
    throw new Error("La session ne correspond pas à ce paiement.");
  }
  if (state.statut === "paye") {
    const actifJusquAu = await store.applyPayment({
      paymentId,
      sessionRef: state.sessionRef,
      montant: state.montant,
      devise: state.devise,
    });
    return { statut: "paye", actifJusquAu };
  }
  if (state.statut === "echoue") {
    await store.failPayment(paymentId);
    return { statut: "echoue", actifJusquAu: null };
  }
  return { statut: "en_attente", actifJusquAu: null };
}
