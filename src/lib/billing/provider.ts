import { createHmac, timingSafeEqual } from "node:crypto";

import { isProduction, optionalEnv, type Env } from "@/lib/env";

/**
 * Moyens de paiement.
 *
 * - `wave` : Wave Checkout API (https://docs.wave.com/checkout). L'élève est
 *   redirigé vers `wave_launch_url`, paie dans l'application Wave, puis Wave
 *   appelle notre webhook signé (`checkout.session.completed`).
 * - `simulation` : développement uniquement, le paiement est accepté
 *   immédiatement. Interdit en production (voir src/lib/env.ts).
 *
 * - `paydunya` : PayDunya Checkout (facture hébergée). L'élève choisit sur
 *   la page PayDunya : Wave, Orange Money, Free Money ou carte bancaire.
 *   Mode test tant que PAYDUNYA_MODE ≠ live.
 */

export type PaymentProviderId = "wave" | "paydunya" | "simulation";

export interface CheckoutSession {
  sessionRef: string;
  url: string;
}

export interface SessionState {
  sessionRef: string;
  paymentId: string | null;
  montant: number;
  devise: string;
  /** `paye` seulement si le fournisseur confirme le succès. */
  statut: "en_attente" | "paye" | "echoue";
}

export interface PaymentProvider {
  readonly id: PaymentProviderId;
  createCheckout(input: {
    paymentId: string;
    montant: number;
    successUrl: string;
    errorUrl: string;
    /** Adresse de notification serveur à serveur, pour qui en a besoin. */
    callbackUrl?: string;
  }): Promise<CheckoutSession>;
  retrieve(sessionRef: string): Promise<SessionState>;
}

export class PaymentError extends Error {
  constructor(
    message: string,
    readonly status = 502,
  ) {
    super(message);
    this.name = "PaymentError";
  }
}

export function paymentProviderId(env: Env = process.env): PaymentProviderId | null {
  const value = (env.PAYMENT_PROVIDER ?? "").trim().toLowerCase();
  if (value === "wave") return "wave";
  if (value === "paydunya") return "paydunya";
  if (value === "simulation" && !isProduction(env)) return "simulation";
  return null;
}

// ---------------------------------------------------------------------------
// Wave
// ---------------------------------------------------------------------------

interface WaveSession {
  id: string;
  amount: string;
  currency: string;
  checkout_status: "open" | "complete" | "expired";
  payment_status?: "processing" | "cancelled" | "succeeded" | null;
  client_reference: string | null;
  wave_launch_url: string;
}

export function waveSessionState(session: WaveSession): SessionState {
  const paye = session.checkout_status === "complete" && session.payment_status === "succeeded";
  const echoue =
    session.checkout_status === "expired" ||
    (session.payment_status === "cancelled" && session.checkout_status !== "open");
  return {
    sessionRef: session.id,
    paymentId: session.client_reference,
    montant: Number(session.amount),
    devise: (session.currency ?? "").toUpperCase(),
    statut: paye ? "paye" : echoue ? "echoue" : "en_attente",
  };
}

export class WaveProvider implements PaymentProvider {
  readonly id = "wave" as const;
  private readonly base = "https://api.wave.com/v1/checkout/sessions";

  constructor(
    private readonly apiKey: string,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  private async call<T>(url: string, init: RequestInit = {}): Promise<T> {
    const response = await this.fetcher(url, {
      ...init,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      const detail = (await response.json().catch(() => null)) as { code?: string } | null;
      console.warn(JSON.stringify({ scope: "wave", status: response.status, code: detail?.code ?? null }));
      throw new PaymentError("Wave est momentanément indisponible. Réessaie dans un instant.");
    }
    return (await response.json()) as T;
  }

  async createCheckout(input: {
    paymentId: string;
    montant: number;
    successUrl: string;
    errorUrl: string;
  }): Promise<CheckoutSession> {
    const session = await this.call<WaveSession>(this.base, {
      method: "POST",
      body: JSON.stringify({
        // XOF : montant entier, en chaîne, sans zéro initial.
        amount: String(Math.round(input.montant)),
        currency: "XOF",
        client_reference: input.paymentId,
        success_url: input.successUrl,
        error_url: input.errorUrl,
      }),
    });
    if (!session.wave_launch_url || !session.id) {
      throw new PaymentError("Réponse Wave inattendue.");
    }
    return { sessionRef: session.id, url: session.wave_launch_url };
  }

  async retrieve(sessionRef: string): Promise<SessionState> {
    if (!/^cos-[A-Za-z0-9]+$/.test(sessionRef)) throw new PaymentError("Session invalide.", 400);
    return waveSessionState(await this.call<WaveSession>(`${this.base}/${sessionRef}`));
  }
}

/**
 * Vérifie l'en-tête `Wave-Signature: t=<secondes>,v1=<hex>[,v1=<hex>]`.
 * Chaîne signée : horodatage + corps brut, HMAC-SHA256 (hex) avec le secret
 * du webhook. Rejette les messages de plus de 5 minutes (rejeu).
 */
export function verifyWaveSignature(input: {
  header: string | null;
  rawBody: string;
  secret: string;
  nowSeconds?: number;
  toleranceSeconds?: number;
}): boolean {
  if (!input.header || !input.secret) return false;
  let timestamp = "";
  const signatures: string[] = [];
  for (const part of input.header.split(",")) {
    const [key, ...rest] = part.trim().split("=");
    const value = rest.join("=");
    if (key === "t") timestamp = value;
    else if (key === "v1" && value) signatures.push(value);
  }
  if (!/^\d+$/.test(timestamp) || signatures.length === 0) return false;

  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const tolerance = input.toleranceSeconds ?? 300;
  const age = now - Number(timestamp);
  if (age > tolerance || age < -60) return false;

  const expected = Buffer.from(
    createHmac("sha256", input.secret).update(timestamp + input.rawBody).digest("hex"),
    "utf8",
  );
  return signatures.some((signature) => {
    const received = Buffer.from(signature, "utf8");
    return received.length === expected.length && timingSafeEqual(received, expected);
  });
}

// ---------------------------------------------------------------------------
// PayDunya
// ---------------------------------------------------------------------------
//
// API HTTP/JSON (d'après le kit Node officiel `paydunya`, v1.0.12) :
//   POST {base}/checkout-invoice/create  → { response_code: "00", response_text: <url>, token }
//   GET  {base}/checkout-invoice/confirm/<token>
//        → { response_code: "00", status, invoice: { total_amount }, custom_data }
// En-têtes : PAYDUNYA-MASTER-KEY, PAYDUNYA-PRIVATE-KEY, PAYDUNYA-TOKEN.
// La notification de paiement (callback_url) n'est JAMAIS crue sur parole :
// on relit toujours la facture chez PayDunya avec nos clés (voir la route
// /api/paiement/paydunya).

export interface PaydunyaKeys {
  masterKey: string;
  privateKey: string;
  token: string;
  /** `test` (sandbox) tant que le compte n'est pas validé. */
  mode: "test" | "live";
}

export interface PaydunyaInvoice {
  response_code?: string;
  response_text?: string;
  token?: string;
  status?: string;
  invoice?: { total_amount?: number | string; token?: string };
  custom_data?: Record<string, unknown> | unknown[];
}

const PAYDUNYA_TOKEN = /^[A-Za-z0-9_-]{6,80}$/;

export function paydunyaInvoiceState(token: string, invoice: PaydunyaInvoice): SessionState {
  const statut = (invoice.status ?? "").toLowerCase();
  const custom = invoice.custom_data && !Array.isArray(invoice.custom_data) ? invoice.custom_data : {};
  return {
    sessionRef: token,
    paymentId: typeof custom.paiement === "string" ? custom.paiement : null,
    montant: Number(invoice.invoice?.total_amount ?? 0),
    // PayDunya au Sénégal encaisse en FCFA (XOF) ; la facture ne le répète pas.
    devise: "XOF",
    statut:
      statut === "completed"
        ? "paye"
        : statut === "cancelled" || statut === "failed" || statut === "expired"
          ? "echoue"
          : "en_attente",
  };
}

export class PaydunyaProvider implements PaymentProvider {
  readonly id = "paydunya" as const;
  private readonly base: string;

  constructor(
    private readonly keys: PaydunyaKeys,
    private readonly fetcher: typeof fetch = fetch,
  ) {
    this.base =
      keys.mode === "live"
        ? "https://app.paydunya.com/api/v1/checkout-invoice"
        : "https://app.paydunya.com/sandbox-api/v1/checkout-invoice";
  }

  private async call(url: string, init: RequestInit = {}): Promise<PaydunyaInvoice> {
    const response = await this.fetcher(url, {
      ...init,
      headers: {
        "PAYDUNYA-MASTER-KEY": this.keys.masterKey,
        "PAYDUNYA-PRIVATE-KEY": this.keys.privateKey,
        "PAYDUNYA-TOKEN": this.keys.token,
        "Content-Type": "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await response.json().catch(() => null)) as PaydunyaInvoice | null;
    if (!response.ok || !body || body.response_code !== "00") {
      console.warn(JSON.stringify({ scope: "paydunya", status: response.status, code: body?.response_code ?? null }));
      throw new PaymentError("PayDunya est momentanément indisponible. Réessaie dans un instant.");
    }
    return body;
  }

  async createCheckout(input: {
    paymentId: string;
    montant: number;
    successUrl: string;
    errorUrl: string;
    callbackUrl?: string;
  }): Promise<CheckoutSession> {
    const body = await this.call(`${this.base}/create`, {
      method: "POST",
      body: JSON.stringify({
        invoice: { total_amount: Math.round(input.montant), description: "Kayjang Premium" },
        store: { name: "Kayjang" },
        actions: {
          return_url: input.successUrl,
          cancel_url: input.errorUrl,
          ...(input.callbackUrl ? { callback_url: input.callbackUrl } : {}),
        },
        custom_data: { paiement: input.paymentId },
      }),
    });
    const url = body.response_text ?? "";
    if (!body.token || !url.startsWith("https://")) throw new PaymentError("Réponse PayDunya inattendue.");
    return { sessionRef: body.token, url };
  }

  async retrieve(sessionRef: string): Promise<SessionState> {
    if (!PAYDUNYA_TOKEN.test(sessionRef)) throw new PaymentError("Facture invalide.", 400);
    return paydunyaInvoiceState(sessionRef, await this.call(`${this.base}/confirm/${sessionRef}`));
  }
}

/** Jeton de facture dans une notification PayDunya (JSON ou formulaire `data[...]`). */
export function paydunyaTokenFromNotification(rawBody: string, contentType: string): string | null {
  let candidats: unknown[];
  if (contentType.includes("json")) {
    type Bloc = { invoice?: { token?: unknown }; token?: unknown };
    try {
      const parsed = JSON.parse(rawBody) as Bloc & { data?: Bloc };
      const data: Bloc = parsed.data ?? parsed;
      candidats = [data.invoice?.token, data.token, parsed.token];
    } catch {
      return null;
    }
  } else {
    const form = new URLSearchParams(rawBody);
    candidats = [form.get("data[invoice][token]"), form.get("data[token]"), form.get("token")];
  }
  const token = candidats.find((valeur) => typeof valeur === "string" && PAYDUNYA_TOKEN.test(valeur));
  return typeof token === "string" ? token : null;
}

// ---------------------------------------------------------------------------
// Simulation (développement)
// ---------------------------------------------------------------------------

export class SimulationProvider implements PaymentProvider {
  readonly id = "simulation" as const;
  private sessions = new Map<string, SessionState>();

  async createCheckout(input: {
    paymentId: string;
    montant: number;
    successUrl: string;
  }): Promise<CheckoutSession> {
    if (isProduction()) throw new PaymentError("Simulation interdite en production.", 403);
    const sessionRef = `sim-${input.paymentId}`;
    this.sessions.set(sessionRef, {
      sessionRef,
      paymentId: input.paymentId,
      montant: input.montant,
      devise: "XOF",
      statut: "paye",
    });
    return { sessionRef, url: input.successUrl };
  }

  async retrieve(sessionRef: string): Promise<SessionState> {
    const state = this.sessions.get(sessionRef);
    if (!state) throw new PaymentError("Session inconnue.", 404);
    return state;
  }
}

const globalProviders = globalThis as unknown as { __jangSimulation?: SimulationProvider };

export function getPaymentProvider(): PaymentProvider | null {
  const id = paymentProviderId();
  if (id === "wave") {
    const key = optionalEnv("WAVE_API_KEY");
    return key ? new WaveProvider(key) : null;
  }
  if (id === "paydunya") {
    const keys = paydunyaKeys();
    return keys ? new PaydunyaProvider(keys) : null;
  }
  if (id === "simulation") {
    globalProviders.__jangSimulation ??= new SimulationProvider();
    return globalProviders.__jangSimulation;
  }
  return null;
}

export function paydunyaKeys(env: Env = process.env): PaydunyaKeys | null {
  const masterKey = optionalEnv("PAYDUNYA_MASTER_KEY", env);
  const privateKey = optionalEnv("PAYDUNYA_PRIVATE_KEY", env);
  const token = optionalEnv("PAYDUNYA_TOKEN", env);
  if (!masterKey || !privateKey || !token) return null;
  const mode = optionalEnv("PAYDUNYA_MODE", env).toLowerCase() === "live" ? "live" : "test";
  return { masterKey, privateKey, token, mode };
}

/** URL publique de l'application (retours de paiement). */
export function appUrl(request: Request): string {
  const configured = optionalEnv("APP_URL").replace(/\/+$/, "");
  if (configured) return configured;
  if (isProduction()) throw new PaymentError("APP_URL manquant.", 500);
  return new URL(request.url).origin;
}
