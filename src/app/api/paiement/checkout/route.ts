import { z } from "zod";

import { readAccountSession } from "@/lib/account/session";
import { trouverOffre } from "@/lib/billing/plans";
import { appUrl, getPaymentProvider, PaymentError } from "@/lib/billing/provider";
import { json, jsonError, readJson, sameOrigin } from "@/lib/server/http";
import { getStore } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({ offre: z.string().max(40) });

/**
 * Démarre un paiement : crée la ligne `payments` (en attente), puis la
 * session chez le fournisseur avec `client_reference` = identifiant du
 * paiement. Le montant vient du serveur, jamais du navigateur.
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Origine refusée.", 403);
  const compte = readAccountSession(request);
  if (!compte) return jsonError("Crée ton compte (gratuit) avant de payer.", 401);

  const provider = getPaymentProvider();
  if (!provider) return jsonError("Le paiement n'est pas encore ouvert.", 503);

  let offreId = "";
  try {
    const parsed = schema.safeParse(await readJson(request, 1_000));
    offreId = parsed.success ? parsed.data.offre : "";
  } catch {
    /* corps invalide */
  }
  const offre = trouverOffre(offreId);
  if (!offre) return jsonError("Offre inconnue.", 400);

  const store = getStore();
  try {
    const payment = await store.createPayment({
      userId: compte.userId,
      offre: offre.id,
      montant: offre.montant,
      devise: "XOF",
      jours: offre.jours,
      fournisseur: provider.id,
    });
    const base = appUrl(request);
    const session = await provider.createCheckout({
      paymentId: payment.id,
      montant: offre.montant,
      successUrl: `${base}/compte?paiement=${payment.id}`,
      errorUrl: `${base}/compte?paiement=${payment.id}&echec=1`,
      // PayDunya prévient le serveur dès le paiement (sans attendre le retour de l'élève).
      callbackUrl: provider.id === "paydunya" ? `${base}/api/paiement/paydunya` : undefined,
    });
    await store.attachSession(payment.id, session.sessionRef);
    return json({ url: session.url, paiement: payment.id });
  } catch (caught) {
    if (caught instanceof PaymentError) return jsonError(caught.message, caught.status);
    return jsonError("Paiement indisponible pour le moment.", 503);
  }
}
