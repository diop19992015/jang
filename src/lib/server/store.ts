import { supabaseConfig } from "@/lib/env";

/**
 * Couche de données serveur : quota IA, abonnements, paiements, données
 * synchronisées.
 *
 * - `SupabaseStore` : PostgREST avec la clé service_role (serveur uniquement).
 *   Les écritures sensibles passent par des fonctions SQL atomiques
 *   (`consume_ai_quota`, `apply_payment`, voir supabase/schema.sql).
 * - `MemoryStore` : développement local sans base (quota IA). Jamais utilisé
 *   pour des comptes (voir `accountsEnabled`).
 *
 * Aucun SDK : quelques appels `fetch`, faciles à lire et à tester.
 */

export interface QuotaEntry {
  cle: string;
  limite: number;
  /** Date (AAAA-MM-JJ) après laquelle la ligne peut être supprimée. */
  expireLe: string;
}

export interface QuotaResult {
  ok: boolean;
  restant: number;
}

export type PaymentStatus = "en_attente" | "paye" | "echoue";

export interface Payment {
  id: string;
  userId: string;
  offre: string;
  montant: number;
  devise: string;
  jours: number;
  fournisseur: string;
  sessionRef: string | null;
  statut: PaymentStatus;
  createdAt: string;
}

export type SyncKey = "progress" | "notes" | "profile";

export interface SyncRecord {
  valeur: unknown;
  updatedAt: string;
}

export interface Store {
  readonly kind: "supabase" | "memory";
  consumeQuota(entries: QuotaEntry[], cout: number): Promise<QuotaResult>;
  peekQuota(entries: QuotaEntry[]): Promise<number>;
  getSubscriptionEnd(userId: string): Promise<string | null>;
  createPayment(input: Omit<Payment, "id" | "statut" | "createdAt" | "sessionRef">): Promise<Payment>;
  attachSession(paymentId: string, sessionRef: string): Promise<void>;
  getPayment(paymentId: string): Promise<Payment | null>;
  applyPayment(input: {
    paymentId: string;
    sessionRef: string | null;
    montant: number;
    devise: string;
  }): Promise<string | null>;
  failPayment(paymentId: string): Promise<void>;
  getUserData(userId: string): Promise<Partial<Record<SyncKey, SyncRecord>>>;
  putUserData(userId: string, key: SyncKey, valeur: unknown): Promise<void>;
}

export class StoreError extends Error {
  constructor(
    message: string,
    readonly status = 500,
  ) {
    super(message);
    this.name = "StoreError";
  }
}

// ---------------------------------------------------------------------------
// Mémoire (développement)
// ---------------------------------------------------------------------------

export class MemoryStore implements Store {
  readonly kind = "memory" as const;
  private quota = new Map<string, number>();
  private subscriptions = new Map<string, string>();
  private payments = new Map<string, Payment>();
  private data = new Map<string, SyncRecord>();

  constructor(private readonly now: () => number = Date.now) {}

  async consumeQuota(entries: QuotaEntry[], cout: number): Promise<QuotaResult> {
    for (const entry of entries) {
      const courant = this.quota.get(entry.cle) ?? 0;
      if (courant + cout > entry.limite) {
        return { ok: false, restant: Math.max(0, entry.limite - courant) };
      }
    }
    let restant = Number.POSITIVE_INFINITY;
    for (const entry of entries) {
      const next = (this.quota.get(entry.cle) ?? 0) + cout;
      this.quota.set(entry.cle, next);
      restant = Math.min(restant, entry.limite - next);
    }
    return { ok: true, restant: Number.isFinite(restant) ? Math.max(0, restant) : 0 };
  }

  async peekQuota(entries: QuotaEntry[]): Promise<number> {
    let restant = Number.POSITIVE_INFINITY;
    for (const entry of entries) {
      restant = Math.min(restant, entry.limite - (this.quota.get(entry.cle) ?? 0));
    }
    return Number.isFinite(restant) ? Math.max(0, restant) : 0;
  }

  async getSubscriptionEnd(userId: string) {
    return this.subscriptions.get(userId) ?? null;
  }

  async createPayment(input: Omit<Payment, "id" | "statut" | "createdAt" | "sessionRef">) {
    const payment: Payment = {
      ...input,
      id: crypto.randomUUID(),
      statut: "en_attente",
      sessionRef: null,
      createdAt: new Date(this.now()).toISOString(),
    };
    this.payments.set(payment.id, payment);
    return { ...payment };
  }

  async attachSession(paymentId: string, sessionRef: string) {
    const payment = this.payments.get(paymentId);
    if (payment) payment.sessionRef = sessionRef;
  }

  async getPayment(paymentId: string) {
    const payment = this.payments.get(paymentId);
    return payment ? { ...payment } : null;
  }

  async applyPayment(input: {
    paymentId: string;
    sessionRef: string | null;
    montant: number;
    devise: string;
  }) {
    const payment = this.payments.get(input.paymentId);
    if (!payment) throw new StoreError("paiement introuvable", 404);
    if (payment.statut === "paye") return this.subscriptions.get(payment.userId) ?? null;
    if (input.montant < payment.montant || input.devise.toUpperCase() !== payment.devise) {
      throw new StoreError("montant ou devise incorrects", 400);
    }
    if (payment.sessionRef && input.sessionRef && payment.sessionRef !== input.sessionRef) {
      throw new StoreError("session de paiement incohérente", 400);
    }
    payment.statut = "paye";
    payment.sessionRef = payment.sessionRef ?? input.sessionRef;
    const current = Date.parse(this.subscriptions.get(payment.userId) ?? "") || 0;
    const depart = Math.max(current, this.now());
    const fin = new Date(depart + payment.jours * 24 * 60 * 60 * 1000).toISOString();
    this.subscriptions.set(payment.userId, fin);
    return fin;
  }

  async failPayment(paymentId: string) {
    const payment = this.payments.get(paymentId);
    if (payment && payment.statut === "en_attente") payment.statut = "echoue";
  }

  async getUserData(userId: string) {
    const out: Partial<Record<SyncKey, SyncRecord>> = {};
    for (const key of ["progress", "notes", "profile"] as const) {
      const record = this.data.get(`${userId}:${key}`);
      if (record) out[key] = record;
    }
    return out;
  }

  async putUserData(userId: string, key: SyncKey, valeur: unknown) {
    this.data.set(`${userId}:${key}`, {
      valeur,
      updatedAt: new Date(this.now()).toISOString(),
    });
  }
}

// ---------------------------------------------------------------------------
// Supabase (PostgREST)
// ---------------------------------------------------------------------------

type FetchLike = typeof fetch;

interface PaymentRow {
  id: string;
  user_id: string;
  offre: string;
  montant: number;
  devise: string;
  jours: number;
  fournisseur: string;
  session_ref: string | null;
  statut: PaymentStatus;
  created_at: string;
}

function fromRow(row: PaymentRow): Payment {
  return {
    id: row.id,
    userId: row.user_id,
    offre: row.offre,
    montant: row.montant,
    devise: row.devise,
    jours: row.jours,
    fournisseur: row.fournisseur,
    sessionRef: row.session_ref,
    statut: row.statut,
    createdAt: row.created_at,
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertUuid(value: string, label: string): string {
  if (!UUID.test(value)) throw new StoreError(`${label} invalide`, 400);
  return value;
}

export class SupabaseStore implements Store {
  readonly kind = "supabase" as const;

  constructor(
    private readonly url: string,
    private readonly serviceKey: string,
    private readonly fetcher: FetchLike = fetch,
  ) {}

  private async request<T>(
    path: string,
    init: { method?: string; body?: unknown; prefer?: string } = {},
  ): Promise<T> {
    const response = await this.fetcher(`${this.url}/rest/v1/${path}`, {
      method: init.method ?? "GET",
      headers: {
        apikey: this.serviceKey,
        // Ancienne clé service_role (JWT « eyJ… ») : aussi en Bearer. Nouvelle
        // clé secrète (« sb_secret_… ») : ce n'est pas un JWT, l'en-tête apikey suffit.
        ...(this.serviceKey.startsWith("eyJ") ? { Authorization: `Bearer ${this.serviceKey}` } : {}),
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(init.prefer ? { Prefer: init.prefer } : {}),
      },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      // Le détail peut contenir un message SQL : journalisé, jamais renvoyé.
      console.warn(
        JSON.stringify({ scope: "store", path: path.split("?")[0], status: response.status, detail: detail.slice(0, 300) }),
      );
      // `raise exception` côté SQL (montant incorrect…) → PostgREST 400 : erreur métier.
      if (response.status === 400 && detail.includes("P0001")) {
        throw new StoreError("Opération refusée par la base.", 400);
      }
      throw new StoreError("Base de données indisponible.", response.status >= 500 ? 503 : 500);
    }
    if (response.status === 204) return undefined as T;
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  async consumeQuota(entries: QuotaEntry[], cout: number): Promise<QuotaResult> {
    const rows = await this.request<{ ok: boolean; restant: number }[]>("rpc/consume_ai_quota", {
      method: "POST",
      body: {
        p_cles: entries.map((entry) => entry.cle),
        p_limites: entries.map((entry) => entry.limite),
        p_expirations: entries.map((entry) => entry.expireLe),
        p_cout: cout,
      },
    });
    const row = rows?.[0];
    return { ok: Boolean(row?.ok), restant: Number(row?.restant ?? 0) };
  }

  async peekQuota(entries: QuotaEntry[]): Promise<number> {
    if (entries.length === 0) return 0;
    const list = entries.map((entry) => `"${entry.cle.replace(/"/g, "")}"`).join(",");
    const rows = await this.request<{ cle: string; compte: number }[]>(
      `ai_quota?select=cle,compte&cle=in.(${encodeURIComponent(list)})`,
    );
    const counts = new Map(rows.map((row) => [row.cle, row.compte]));
    return Math.max(
      0,
      Math.min(...entries.map((entry) => entry.limite - (counts.get(entry.cle) ?? 0))),
    );
  }

  async getSubscriptionEnd(userId: string) {
    const rows = await this.request<{ actif_jusqu_au: string }[]>(
      `subscriptions?select=actif_jusqu_au&user_id=eq.${assertUuid(userId, "utilisateur")}`,
    );
    return rows[0]?.actif_jusqu_au ?? null;
  }

  async createPayment(input: Omit<Payment, "id" | "statut" | "createdAt" | "sessionRef">) {
    const rows = await this.request<PaymentRow[]>("payments", {
      method: "POST",
      prefer: "return=representation",
      body: {
        user_id: assertUuid(input.userId, "utilisateur"),
        offre: input.offre,
        montant: input.montant,
        devise: input.devise,
        jours: input.jours,
        fournisseur: input.fournisseur,
      },
    });
    if (!rows[0]) throw new StoreError("Paiement non créé.");
    return fromRow(rows[0]);
  }

  async attachSession(paymentId: string, sessionRef: string) {
    await this.request(`payments?id=eq.${assertUuid(paymentId, "paiement")}`, {
      method: "PATCH",
      body: { session_ref: sessionRef },
    });
  }

  async getPayment(paymentId: string) {
    if (!UUID.test(paymentId)) return null;
    const rows = await this.request<PaymentRow[]>(`payments?select=*&id=eq.${paymentId}`);
    return rows[0] ? fromRow(rows[0]) : null;
  }

  async applyPayment(input: {
    paymentId: string;
    sessionRef: string | null;
    montant: number;
    devise: string;
  }) {
    const fin = await this.request<string | null>("rpc/apply_payment", {
      method: "POST",
      body: {
        p_payment_id: assertUuid(input.paymentId, "paiement"),
        p_session_ref: input.sessionRef,
        p_montant: input.montant,
        p_devise: input.devise,
      },
    });
    return fin ?? null;
  }

  async failPayment(paymentId: string) {
    await this.request(
      `payments?id=eq.${assertUuid(paymentId, "paiement")}&statut=eq.en_attente`,
      { method: "PATCH", body: { statut: "echoue" } },
    );
  }

  async getUserData(userId: string) {
    const rows = await this.request<{ cle: SyncKey; valeur: unknown; updated_at: string }[]>(
      `user_data?select=cle,valeur,updated_at&user_id=eq.${assertUuid(userId, "utilisateur")}`,
    );
    const out: Partial<Record<SyncKey, SyncRecord>> = {};
    for (const row of rows) out[row.cle] = { valeur: row.valeur, updatedAt: row.updated_at };
    return out;
  }

  async putUserData(userId: string, key: SyncKey, valeur: unknown) {
    await this.request("user_data?on_conflict=user_id,cle", {
      method: "POST",
      prefer: "resolution=merge-duplicates,return=minimal",
      body: {
        user_id: assertUuid(userId, "utilisateur"),
        cle: key,
        valeur,
        updated_at: new Date().toISOString(),
      },
    });
  }
}

// ---------------------------------------------------------------------------
// Sélection
// ---------------------------------------------------------------------------

const globalStore = globalThis as unknown as { __jangStore?: Store };

export function getStore(): Store {
  const config = supabaseConfig();
  const enCache = globalStore.__jangStore;
  // Les clés Supabase ajoutées à .env.local pendant que `next dev` tourne
  // remplacent le magasin mémoire sans redémarrage.
  if (enCache && !(enCache.kind === "memory" && config)) return enCache;
  const store = config ? new SupabaseStore(config.url, config.serviceKey) : new MemoryStore();
  // Conservé sur globalThis : survit au rechargement à chaud en développement.
  globalStore.__jangStore = store;
  return store;
}

/** Pour les tests. */
export function setStoreForTests(store: Store | undefined) {
  globalStore.__jangStore = store;
}

/**
 * Les comptes sont de vrais comptes Supabase Auth, en développement comme en
 * production : sans Supabase configuré, la création de compte est fermée
 * (aucune simulation).
 */
export function accountsEnabled(): boolean {
  return getStore().kind === "supabase";
}
