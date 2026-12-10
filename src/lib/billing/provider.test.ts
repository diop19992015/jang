import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";

import { verifyWaveSignature, waveSessionState, WaveProvider } from "@/lib/billing/provider";
import { reconcile } from "@/lib/billing/reconcile";
import { MemoryStore } from "@/lib/server/store";

const secret = "wave_sn_WHS_test";
const body = JSON.stringify({ id: "AE_1", type: "checkout.session.completed", data: {} });
const t = 1_700_000_000;
const sign = (timestamp: number, payload: string, key = secret) =>
  createHmac("sha256", key).update(`${timestamp}${payload}`).digest("hex");

test("signature Wave valide acceptée", () => {
  const header = `t=${t},v1=${sign(t, body)}`;
  assert.equal(verifyWaveSignature({ header, rawBody: body, secret, nowSeconds: t + 10 }), true);
});

test("plusieurs v1 (rotation de secret) : une seule suffit", () => {
  const header = `t=${t},v1=${"0".repeat(64)},v1=${sign(t, body)}`;
  assert.equal(verifyWaveSignature({ header, rawBody: body, secret, nowSeconds: t }), true);
});

test("signature Wave refusée : corps modifié, mauvais secret, trop vieille, absente", () => {
  const header = `t=${t},v1=${sign(t, body)}`;
  assert.equal(verifyWaveSignature({ header, rawBody: `${body} `, secret, nowSeconds: t }), false);
  assert.equal(verifyWaveSignature({ header, rawBody: body, secret: "autre", nowSeconds: t }), false);
  assert.equal(verifyWaveSignature({ header, rawBody: body, secret, nowSeconds: t + 301 }), false);
  assert.equal(verifyWaveSignature({ header: null, rawBody: body, secret, nowSeconds: t }), false);
  assert.equal(verifyWaveSignature({ header: "v1=abc", rawBody: body, secret, nowSeconds: t }), false);
});

test("états de session Wave", () => {
  const base = {
    id: "cos-1",
    amount: "1500",
    currency: "XOF",
    client_reference: "p1",
    wave_launch_url: "https://pay.wave.com/x",
  };
  assert.equal(
    waveSessionState({ ...base, checkout_status: "complete", payment_status: "succeeded" }).statut,
    "paye",
  );
  assert.equal(
    waveSessionState({ ...base, checkout_status: "open", payment_status: "processing" }).statut,
    "en_attente",
  );
  assert.equal(waveSessionState({ ...base, checkout_status: "expired" }).statut, "echoue");
});

test("création de session Wave : montant entier en chaîne, XOF, référence", async () => {
  let sent: { url: string; init: RequestInit } | null = null;
  const fake = (async (url: string, init: RequestInit) => {
    sent = { url, init };
    return new Response(
      JSON.stringify({ id: "cos-abc", wave_launch_url: "https://pay.wave.com/c/cos-abc" }),
      { status: 200 },
    );
  }) as unknown as typeof fetch;
  const provider = new WaveProvider("wave_sn_prod_test", fake);
  const session = await provider.createCheckout({
    paymentId: "p1",
    montant: 1500,
    successUrl: "https://jang.sn/compte?paiement=p1",
    errorUrl: "https://jang.sn/compte?paiement=p1&echec=1",
  });
  assert.equal(session.sessionRef, "cos-abc");
  assert.ok(sent);
  const { url, init } = sent as { url: string; init: RequestInit };
  assert.equal(url, "https://api.wave.com/v1/checkout/sessions");
  assert.equal((init.headers as Record<string, string>).Authorization, "Bearer wave_sn_prod_test");
  assert.deepEqual(JSON.parse(String(init.body)), {
    amount: "1500",
    currency: "XOF",
    client_reference: "p1",
    success_url: "https://jang.sn/compte?paiement=p1",
    error_url: "https://jang.sn/compte?paiement=p1&echec=1",
  });
});

test("paiement : idempotent, prolonge le pass, refuse un montant trop faible", async () => {
  let now = Date.parse("2026-12-09T12:00:00Z");
  const store = new MemoryStore(() => now);
  const paiement = await store.createPayment({
    userId: "u1",
    offre: "premium-30",
    montant: 1500,
    devise: "XOF",
    jours: 30,
    fournisseur: "wave",
  });
  await store.attachSession(paiement.id, "cos-1");

  const etat = { sessionRef: "cos-1", paymentId: paiement.id, montant: 1500, devise: "XOF", statut: "paye" as const };
  const premier = await reconcile(store, paiement.id, etat);
  const rejoue = await reconcile(store, paiement.id, etat);
  assert.equal(premier.actifJusquAu, "2027-01-08T12:00:00.000Z");
  assert.equal(rejoue.actifJusquAu, premier.actifJusquAu, "un webhook rejoué ne prolonge pas deux fois");

  // Deuxième achat avant la fin : on prolonge à partir de la date de fin.
  now = Date.parse("2026-12-20T00:00:00Z");
  const second = await store.createPayment({
    userId: "u1",
    offre: "premium-30",
    montant: 1500,
    devise: "XOF",
    jours: 30,
    fournisseur: "wave",
  });
  const fin = await reconcile(store, second.id, { ...etat, sessionRef: "cos-2", paymentId: second.id });
  assert.equal(fin.actifJusquAu, "2027-02-07T12:00:00.000Z");

  const triche = await store.createPayment({
    userId: "u2",
    offre: "premium-90",
    montant: 4000,
    devise: "XOF",
    jours: 90,
    fournisseur: "wave",
  });
  await assert.rejects(
    reconcile(store, triche.id, { ...etat, sessionRef: "cos-3", paymentId: triche.id, montant: 100 }),
  );
  assert.equal(await store.getSubscriptionEnd("u2"), null);
});

test("une session d'un autre paiement est refusée", async () => {
  const store = new MemoryStore();
  const paiement = await store.createPayment({
    userId: "u1",
    offre: "premium-30",
    montant: 1500,
    devise: "XOF",
    jours: 30,
    fournisseur: "wave",
  });
  await assert.rejects(
    reconcile(store, paiement.id, {
      sessionRef: "cos-9",
      paymentId: "autre",
      montant: 1500,
      devise: "XOF",
      statut: "paye",
    }),
  );
});
