import assert from "node:assert/strict";
import test from "node:test";

import {
  paydunyaInvoiceState,
  paydunyaKeys,
  paydunyaTokenFromNotification,
  PaydunyaProvider,
  PaymentError,
} from "@/lib/billing/provider";
import { reconcile } from "@/lib/billing/reconcile";
import { MemoryStore } from "@/lib/server/store";

const cles = { masterKey: "maitre-factice", privateKey: "test_private_factice", token: "jeton-factice", mode: "test" as const };

/** Faux PayDunya : enregistre les appels et rejoue les réponses données. */
function fauxPaydunya(reponses: Record<string, unknown>) {
  const appels: { url: string; init?: RequestInit }[] = [];
  const fetcher = (async (url: string | URL, init?: RequestInit) => {
    appels.push({ url: String(url), init });
    const cle = Object.keys(reponses).find((motif) => String(url).includes(motif));
    return new Response(JSON.stringify(cle ? reponses[cle] : { response_code: "1001" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  return { appels, fetcher };
}

test("PayDunya : création de facture en mode test, montant serveur et référence du paiement", async () => {
  const { appels, fetcher } = fauxPaydunya({
    "/create": { response_code: "00", response_text: "https://paydunya.com/sandbox-checkout/invoice/abc123", token: "abc123" },
  });
  const session = await new PaydunyaProvider(cles, fetcher).createCheckout({
    paymentId: "pay-1",
    montant: 1500,
    successUrl: "https://jang.test/compte?paiement=pay-1",
    errorUrl: "https://jang.test/compte?paiement=pay-1&echec=1",
    callbackUrl: "https://jang.test/api/paiement/paydunya",
  });
  assert.deepEqual(session, { sessionRef: "abc123", url: "https://paydunya.com/sandbox-checkout/invoice/abc123" });

  const { url, init } = appels[0];
  assert.equal(url, "https://app.paydunya.com/sandbox-api/v1/checkout-invoice/create");
  const entetes = init?.headers as Record<string, string>;
  assert.equal(entetes["PAYDUNYA-MASTER-KEY"], "maitre-factice");
  assert.equal(entetes["PAYDUNYA-PRIVATE-KEY"], "test_private_factice");
  assert.equal(entetes["PAYDUNYA-TOKEN"], "jeton-factice");
  const corps = JSON.parse(String(init?.body));
  assert.equal(corps.invoice.total_amount, 1500);
  assert.equal(corps.custom_data.paiement, "pay-1");
  assert.equal(corps.actions.callback_url, "https://jang.test/api/paiement/paydunya");
});

test("PayDunya : en mode live, l'API de production est utilisée", async () => {
  const { appels, fetcher } = fauxPaydunya({ "/confirm/": { response_code: "00", status: "pending", invoice: { total_amount: 1500 } } });
  await new PaydunyaProvider({ ...cles, mode: "live" }, fetcher).retrieve("abc123");
  assert.equal(appels[0].url, "https://app.paydunya.com/api/v1/checkout-invoice/confirm/abc123");
});

test("PayDunya : refus ou réponse inattendue → erreur claire, sans détail des clés", async () => {
  const { fetcher } = fauxPaydunya({ "/create": { response_code: "1001", response_text: "Invalid Masterkey" } });
  await assert.rejects(
    new PaydunyaProvider(cles, fetcher).createCheckout({ paymentId: "p", montant: 1500, successUrl: "https://a", errorUrl: "https://b" }),
    (erreur: unknown) => erreur instanceof PaymentError && !erreur.message.includes("Masterkey"),
  );
  await assert.rejects(new PaydunyaProvider(cles, fetcher).retrieve("../../etc"), PaymentError);
});

test("PayDunya : statuts de facture → statuts de paiement", () => {
  const base = { response_code: "00", invoice: { total_amount: "1500" }, custom_data: { paiement: "pay-1" } };
  assert.deepEqual(paydunyaInvoiceState("abc123", { ...base, status: "completed" }), {
    sessionRef: "abc123",
    paymentId: "pay-1",
    montant: 1500,
    devise: "XOF",
    statut: "paye",
  });
  assert.equal(paydunyaInvoiceState("abc123", { ...base, status: "pending" }).statut, "en_attente");
  assert.equal(paydunyaInvoiceState("abc123", { ...base, status: "cancelled" }).statut, "echoue");
  assert.equal(paydunyaInvoiceState("abc123", { ...base, custom_data: [] }).paymentId, null);
});

test("PayDunya : le jeton de facture se lit dans une notification JSON ou formulaire", () => {
  assert.equal(paydunyaTokenFromNotification(JSON.stringify({ data: { invoice: { token: "abc123" } } }), "application/json"), "abc123");
  assert.equal(
    paydunyaTokenFromNotification("data%5Binvoice%5D%5Btoken%5D=abc123&data%5Bstatus%5D=completed", "application/x-www-form-urlencoded"),
    "abc123",
  );
  assert.equal(paydunyaTokenFromNotification("data%5Binvoice%5D%5Btoken%5D=..%2F..", "application/x-www-form-urlencoded"), null);
  assert.equal(paydunyaTokenFromNotification("{pas du json", "application/json"), null);
});

test("PayDunya : clés absentes → paiement fermé ; mode test par défaut", () => {
  assert.equal(paydunyaKeys({} as NodeJS.ProcessEnv), null);
  const env = { PAYDUNYA_MASTER_KEY: "a", PAYDUNYA_PRIVATE_KEY: "b", PAYDUNYA_TOKEN: "c" } as unknown as NodeJS.ProcessEnv;
  assert.equal(paydunyaKeys(env)?.mode, "test");
  assert.equal(paydunyaKeys({ ...env, PAYDUNYA_MODE: "live" } as NodeJS.ProcessEnv)?.mode, "live");
});

test("PayDunya : une facture payée active le Premium, une seule fois, au bon montant", async () => {
  const store = new MemoryStore();
  const payment = await store.createPayment({
    userId: "eleve-1",
    offre: "premium-30",
    montant: 1500,
    devise: "XOF",
    jours: 30,
    fournisseur: "paydunya",
  });
  await store.attachSession(payment.id, "abc123");
  const paye = paydunyaInvoiceState("abc123", {
    status: "completed",
    invoice: { total_amount: 1500 },
    custom_data: { paiement: payment.id },
  });
  const premier = await reconcile(store, payment.id, paye);
  const second = await reconcile(store, payment.id, paye);
  assert.equal(premier.statut, "paye");
  assert.equal(second.actifJusquAu, premier.actifJusquAu, "la notification rejouée ne prolonge pas l'abonnement");

  const autre = await store.createPayment({ userId: "eleve-1", offre: "premium-30", montant: 1500, devise: "XOF", jours: 30, fournisseur: "paydunya" });
  await store.attachSession(autre.id, "def456");
  await assert.rejects(
    reconcile(store, autre.id, paydunyaInvoiceState("def456", { status: "completed", invoice: { total_amount: 100 }, custom_data: { paiement: autre.id } })),
    "un montant inférieur au prix de l'offre est refusé",
  );
});
