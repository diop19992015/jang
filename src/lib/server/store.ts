import { supabaseConfig } from "@/lib/env";
import {
  lireFil,
  lireInstantane,
  lireSeries,
  type ErreurServeur,
  type EvenementFil,
  type Instantane,
  type SerieJour,
} from "@/lib/supervision/donnees";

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

/** Un appel à l'IA, pour la page de suivi (jamais le texte, jamais l'élève). */
export interface AiAppel {
  /** Fournisseur prévu par la répartition. */
  prevu: string;
  /** Fournisseur qui a réellement répondu (différent : débordement). */
  fournisseur: string;
  mode: string;
  complexite: string;
  statut: number;
  code: string | null;
  dureeMs: number;
  premierMotMs: number | null;
  jetonsEntree: number | null;
  jetonsSortie: number | null;
}

export type PasStats = "minute" | "hour" | "day";

/** Agrégat par période (début, ISO) et par fournisseur. */
export interface LigneStatsIa {
  periode: string;
  fournisseur: string;
  appels: number;
  erreurs: number;
  debordements: number;
  simples: number;
  complexes: number;
  jetonsEntree: number;
  jetonsSortie: number;
  dureeTotaleMs: number;
  premierMotTotalMs: number;
  premierMotN: number;
}

/** Pics par fournisseur sur une période, calculés minute par minute. */
export interface PicIa {
  fournisseur: string;
  /** Plus grand nombre de questions reçues en une minute. */
  appelsMinuteMax: number;
  /**
   * Réponses en cours en même temps, en moyenne sur la minute la plus chargée
   * (somme des durées de la minute ÷ 60 s).
   */
  simultanesMax: number;
}

/** Élèves dont l'appli a signalé sa présence, par offre. */
export interface LignePresence {
  plan: string;
  /** Vus dans la fenêtre demandée (quelques minutes) : connectés maintenant. */
  actifs: number;
  /** Vus depuis minuit (UTC, l'heure du Sénégal). */
  aujourdhui: number;
}

/** Début de la période contenant `date` (UTC). */
export function debutPeriode(date: Date, pas: PasStats): string {
  const d = new Date(date);
  d.setUTCMilliseconds(0);
  d.setUTCSeconds(0);
  if (pas !== "minute") d.setUTCMinutes(0);
  if (pas === "day") d.setUTCHours(0);
  return d.toISOString();
}

/** Agrégation en mémoire, même résultat que la fonction SQL `ai_stats`. */
export function agregerAppels(
  appels: (AiAppel & { creeLe: number })[],
  depuis: Date,
  pas: PasStats,
): LigneStatsIa[] {
  const lignes = new Map<string, LigneStatsIa>();
  for (const appel of appels) {
    if (appel.creeLe < depuis.getTime()) continue;
    const periode = debutPeriode(new Date(appel.creeLe), pas);
    const cle = `${periode}|${appel.fournisseur}`;
    let ligne = lignes.get(cle);
    if (!ligne) {
      ligne = {
        periode,
        fournisseur: appel.fournisseur,
        appels: 0,
        erreurs: 0,
        debordements: 0,
        simples: 0,
        complexes: 0,
        jetonsEntree: 0,
        jetonsSortie: 0,
        dureeTotaleMs: 0,
        premierMotTotalMs: 0,
        premierMotN: 0,
      };
      lignes.set(cle, ligne);
    }
    ligne.appels += 1;
    if (appel.statut >= 400 || appel.code) ligne.erreurs += 1;
    if (appel.prevu !== appel.fournisseur) ligne.debordements += 1;
    if (appel.complexite === "simple") ligne.simples += 1;
    if (appel.complexite === "complexe") ligne.complexes += 1;
    ligne.jetonsEntree += appel.jetonsEntree ?? 0;
    ligne.jetonsSortie += appel.jetonsSortie ?? 0;
    ligne.dureeTotaleMs += appel.dureeMs;
    if (appel.premierMotMs !== null) {
      ligne.premierMotTotalMs += appel.premierMotMs;
      ligne.premierMotN += 1;
    }
  }
  return [...lignes.values()].sort((a, b) => a.periode.localeCompare(b.periode));
}

/** Pics en mémoire, même résultat que la fonction SQL `ai_pics`. */
export function calculerPics(lignesMinute: LigneStatsIa[]): PicIa[] {
  const pics = new Map<string, PicIa>();
  for (const ligne of lignesMinute) {
    const pic = pics.get(ligne.fournisseur) ?? {
      fournisseur: ligne.fournisseur,
      appelsMinuteMax: 0,
      simultanesMax: 0,
    };
    pic.appelsMinuteMax = Math.max(pic.appelsMinuteMax, ligne.appels);
    pic.simultanesMax = Math.max(pic.simultanesMax, ligne.dureeTotaleMs / 60_000);
    pics.set(ligne.fournisseur, pic);
  }
  return [...pics.values()];
}

export interface SyncRecord {
  valeur: unknown;
  updatedAt: string;
}

export interface Store {
  readonly kind: "supabase" | "memory";
  consumeQuota(entries: QuotaEntry[], cout: number): Promise<QuotaResult>;
  peekQuota(entries: QuotaEntry[]): Promise<number>;
  getSubscriptionEnd(userId: string): Promise<string | null>;
  /** Profil seul : lu à chaque ouverture de contenu, sans charger les notes. */
  getProfil(userId: string): Promise<unknown>;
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
  recordAiCall(appel: AiAppel): Promise<void>;
  aiStats(depuis: Date, pas: PasStats): Promise<LigneStatsIa[]>;
  aiPics(depuis: Date): Promise<PicIa[]>;
  /** Signal de présence : `cle` est une empreinte anonyme de l'élève. */
  ping(cle: string, plan: string): Promise<void>;
  presence(fenetreSecondes: number): Promise<LignePresence[]>;
  recordServerError(erreur: ErreurServeur): Promise<void>;
  supervisionInstantane(fenetreSecondes: number): Promise<Instantane>;
  supervisionSeries(jours: number): Promise<SerieJour[]>;
  supervisionFil(limite: number): Promise<EvenementFil[]>;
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
  private appels: (AiAppel & { creeLe: number })[] = [];
  private presences = new Map<string, { plan: string; vuLe: number }>();
  /** Jour (AAAA-MM-JJ) → élèves actifs ce jour-là (empreinte → offre). */
  private activite = new Map<string, Map<string, string>>();
  private erreurs: (ErreurServeur & { creeLe: number })[] = [];

  constructor(private readonly now: () => number = Date.now) {}

  async recordAiCall(appel: AiAppel) {
    const maintenant = this.now();
    this.appels.push({ ...appel, creeLe: maintenant });
    // Développement : on ne garde que les 31 derniers jours.
    const limite = maintenant - 31 * 24 * 60 * 60 * 1000;
    if (this.appels[0] && this.appels[0].creeLe < limite) {
      this.appels = this.appels.filter((a) => a.creeLe >= limite);
    }
  }

  async aiStats(depuis: Date, pas: PasStats) {
    return agregerAppels(this.appels, depuis, pas);
  }

  async aiPics(depuis: Date) {
    return calculerPics(agregerAppels(this.appels, depuis, "minute"));
  }

  async ping(cle: string, plan: string) {
    const maintenant = this.now();
    this.presences.set(cle, { plan, vuLe: maintenant });
    const jour = new Date(maintenant).toISOString().slice(0, 10);
    const actifs = this.activite.get(jour) ?? new Map<string, string>();
    actifs.set(cle, plan);
    this.activite.set(jour, actifs);
  }

  async recordServerError(erreur: ErreurServeur) {
    this.erreurs.push({ ...erreur, creeLe: this.now() });
    if (this.erreurs.length > 5000) this.erreurs = this.erreurs.slice(-5000);
  }

  /** Développement : mêmes calculs que les fonctions SQL `supervision_*`, sans comptes. */
  async supervisionInstantane(fenetreSecondes: number): Promise<Instantane> {
    const maintenant = this.now();
    const minuit = Date.parse(debutPeriode(new Date(maintenant), "day"));
    const depuis = (ms: number) => maintenant - ms;
    const enErreur = (a: AiAppel) => a.statut >= 400 || a.code !== null;
    const appels = (filtre: (a: AiAppel & { creeLe: number }) => boolean) =>
      this.appels.filter(filtre).length;
    const heure = depuis(60 * 60 * 1000);
    const quinze = depuis(15 * 60 * 1000);
    const derniere = this.appels.filter((a) => a.creeLe >= heure && a.premierMotMs !== null);

    const presence = { essai: 0, gratuit: 0, premium: 0 };
    for (const { plan, vuLe } of this.presences.values()) {
      if (vuLe >= depuis(fenetreSecondes * 1000) && plan in presence) {
        presence[plan as keyof typeof presence] += 1;
      }
    }

    const jourIso = (decalage: number) =>
      new Date(minuit - decalage * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const actifsSur = (jours: number) => {
      const cles = new Set<string>();
      for (let i = 0; i < jours; i += 1) {
        for (const cle of this.activite.get(jourIso(i))?.keys() ?? []) cles.add(cle);
      }
      return cles.size;
    };

    const payes = [...this.payments.values()].filter((p) => p.statut === "paye");
    const revenus = (debut: number) =>
      payes.filter((p) => Date.parse(p.createdAt) >= debut).reduce((t, p) => t + p.montant, 0);

    const erreursJour = this.erreurs.filter((e) => e.creeLe >= depuis(24 * 60 * 60 * 1000));
    const parChemin = new Map<string, { chemin: string; nombre: number; dernier: string }>();
    for (const e of erreursJour) {
      const ligne = parChemin.get(e.chemin) ?? { chemin: e.chemin, nombre: 0, dernier: "" };
      ligne.nombre += 1;
      ligne.dernier = new Date(e.creeLe).toISOString();
      parChemin.set(e.chemin, ligne);
    }

    return {
      ia: {
        minute: appels((a) => a.creeLe >= depuis(60_000)),
        heure: appels((a) => a.creeLe >= heure),
        jour: appels((a) => a.creeLe >= minuit),
        erreursHeure: appels((a) => a.creeLe >= heure && enErreur(a)),
        gemini15: appels((a) => a.fournisseur === "gemini" && a.creeLe >= quinze),
        geminiErreurs15: appels((a) => a.fournisseur === "gemini" && a.creeLe >= quinze && enErreur(a)),
        deepseek15: appels((a) => a.fournisseur === "deepseek" && a.creeLe >= quinze),
        deepseekErreurs15: appels(
          (a) => a.fournisseur === "deepseek" && a.creeLe >= quinze && enErreur(a),
        ),
        premierMotMs: derniere.length
          ? Math.round(derniere.reduce((t, a) => t + (a.premierMotMs ?? 0), 0) / derniere.length)
          : null,
      },
      presence,
      actifs: { jour: actifsSur(1), semaine: actifsSur(7), mois: actifsSur(30) },
      comptes: { total: 0, jour: 0, semaine: 0 },
      premiumActifs: [...this.subscriptions.values()].filter((fin) => Date.parse(fin) > maintenant)
        .length,
      paiements: {
        revenusJour: revenus(minuit),
        revenus30j: revenus(depuis(30 * 24 * 60 * 60 * 1000)),
        payesJour: payes.filter((p) => Date.parse(p.createdAt) >= minuit).length,
        bloques: [...this.payments.values()].filter(
          (p) => p.statut === "en_attente" && Date.parse(p.createdAt) < depuis(30 * 60 * 1000),
        ).length,
        echouesJour: [...this.payments.values()].filter(
          (p) => p.statut === "echoue" && Date.parse(p.createdAt) >= minuit,
        ).length,
      },
      erreurs: {
        heure: erreursJour.filter((e) => e.creeLe >= heure).length,
        jour: erreursJour.length,
      },
      erreursTop: [...parChemin.values()].sort((a, b) => b.nombre - a.nombre).slice(0, 5),
    };
  }

  async supervisionSeries(jours: number): Promise<SerieJour[]> {
    const minuit = Date.parse(debutPeriode(new Date(this.now()), "day"));
    const total = Math.min(Math.max(Math.round(jours), 1), 90);
    const jourDe = (ms: number) => new Date(ms).toISOString().slice(0, 10);
    return Array.from({ length: total }, (_, i) => {
      const jour = jourDe(minuit - (total - 1 - i) * 24 * 60 * 60 * 1000);
      return {
        jour,
        actifs: this.activite.get(jour)?.size ?? 0,
        inscriptions: 0,
        revenus: [...this.payments.values()]
          .filter((p) => p.statut === "paye" && p.createdAt.slice(0, 10) === jour)
          .reduce((t, p) => t + p.montant, 0),
        questions: this.appels.filter((a) => jourDe(a.creeLe) === jour).length,
        erreurs: this.erreurs.filter((e) => jourDe(e.creeLe) === jour).length,
      };
    });
  }

  async supervisionFil(limite: number): Promise<EvenementFil[]> {
    const evenements: EvenementFil[] = [
      ...[...this.payments.values()].map((p) => ({
        type: "paiement" as const,
        quand: p.createdAt,
        detail: `${p.offre} · ${p.montant} ${p.devise}`,
        niveau: p.statut,
      })),
      ...this.appels
        .filter((a) => a.statut >= 400 || a.code !== null)
        .map((a) => ({
          type: "erreur_ia" as const,
          quand: new Date(a.creeLe).toISOString(),
          detail: `${a.fournisseur} · ${a.mode} · ${a.code ?? a.statut}`,
          niveau: null,
        })),
      ...this.erreurs.map((e) => ({
        type: "erreur_serveur" as const,
        quand: new Date(e.creeLe).toISOString(),
        detail: `${e.methode} ${e.chemin} · ${e.message.slice(0, 160)}`,
        niveau: e.typeRoute,
      })),
    ];
    return evenements.sort((a, b) => b.quand.localeCompare(a.quand)).slice(0, limite);
  }

  async presence(fenetreSecondes: number) {
    const maintenant = this.now();
    const minuit = Date.parse(debutPeriode(new Date(maintenant), "day"));
    const parPlan = new Map<string, LignePresence>();
    for (const { plan, vuLe } of this.presences.values()) {
      const ligne = parPlan.get(plan) ?? { plan, actifs: 0, aujourdhui: 0 };
      if (vuLe >= maintenant - fenetreSecondes * 1000) ligne.actifs += 1;
      if (vuLe >= minuit) ligne.aujourdhui += 1;
      parPlan.set(plan, ligne);
    }
    return [...parPlan.values()];
  }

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

  async getProfil(userId: string) {
    return this.data.get(`${userId}:profile`)?.valeur ?? null;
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

  async getProfil(userId: string) {
    const rows = await this.request<{ valeur: unknown }[]>(
      `user_data?select=valeur&cle=eq.profile&user_id=eq.${assertUuid(userId, "utilisateur")}`,
    );
    return rows[0]?.valeur ?? null;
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

  async recordAiCall(appel: AiAppel) {
    await this.request("ai_appels", {
      method: "POST",
      prefer: "return=minimal",
      body: {
        prevu: appel.prevu,
        fournisseur: appel.fournisseur,
        mode: appel.mode,
        complexite: appel.complexite,
        statut: appel.statut,
        code: appel.code,
        duree_ms: Math.round(appel.dureeMs),
        premier_mot_ms: appel.premierMotMs === null ? null : Math.round(appel.premierMotMs),
        jetons_entree: appel.jetonsEntree,
        jetons_sortie: appel.jetonsSortie,
      },
    });
  }

  async aiStats(depuis: Date, pas: PasStats) {
    const rows = await this.request<
      {
        periode: string;
        fournisseur: string;
        appels: number;
        erreurs: number;
        debordements: number;
        simples: number;
        complexes: number;
        jetons_entree: number;
        jetons_sortie: number;
        duree_totale_ms: number;
        premier_mot_total_ms: number;
        premier_mot_n: number;
      }[]
    >("rpc/ai_stats", { method: "POST", body: { p_depuis: depuis.toISOString(), p_pas: pas } });
    return (rows ?? []).map((row) => ({
      periode: new Date(row.periode).toISOString(),
      fournisseur: row.fournisseur,
      appels: Number(row.appels),
      erreurs: Number(row.erreurs),
      debordements: Number(row.debordements),
      simples: Number(row.simples),
      complexes: Number(row.complexes),
      jetonsEntree: Number(row.jetons_entree),
      jetonsSortie: Number(row.jetons_sortie),
      dureeTotaleMs: Number(row.duree_totale_ms),
      premierMotTotalMs: Number(row.premier_mot_total_ms),
      premierMotN: Number(row.premier_mot_n),
    }));
  }

  async aiPics(depuis: Date) {
    const rows = await this.request<
      { fournisseur: string; appels_minute_max: number; simultanes_max: number }[]
    >("rpc/ai_pics", { method: "POST", body: { p_depuis: depuis.toISOString() } });
    return (rows ?? []).map((row) => ({
      fournisseur: row.fournisseur,
      appelsMinuteMax: Number(row.appels_minute_max),
      simultanesMax: Number(row.simultanes_max),
    }));
  }

  async ping(cle: string, plan: string) {
    await this.request("rpc/ping_presence", {
      method: "POST",
      body: { p_cle: cle, p_plan: plan },
    });
  }

  async recordServerError(erreur: ErreurServeur) {
    await this.request("journal_erreurs", {
      method: "POST",
      prefer: "return=minimal",
      body: {
        chemin: erreur.chemin.slice(0, 300),
        methode: erreur.methode.slice(0, 10),
        type_route: erreur.typeRoute,
        message: erreur.message.slice(0, 500),
        digest: erreur.digest,
      },
    });
  }

  async supervisionInstantane(fenetreSecondes: number) {
    return lireInstantane(
      await this.request<unknown>("rpc/supervision_instantane", {
        method: "POST",
        body: { p_fenetre_s: Math.round(fenetreSecondes) },
      }),
    );
  }

  async supervisionSeries(jours: number) {
    return lireSeries(
      await this.request<unknown>("rpc/supervision_series", {
        method: "POST",
        body: { p_jours: Math.round(jours) },
      }),
    );
  }

  async supervisionFil(limite: number) {
    return lireFil(
      await this.request<unknown>("rpc/supervision_fil", {
        method: "POST",
        body: { p_limite: Math.round(limite) },
      }),
    );
  }

  async presence(fenetreSecondes: number) {
    const rows = await this.request<{ plan: string; actifs: number; aujourdhui: number }[]>(
      "rpc/presence_stats",
      { method: "POST", body: { p_fenetre_s: Math.round(fenetreSecondes) } },
    );
    return (rows ?? []).map((row) => ({
      plan: row.plan,
      actifs: Number(row.actifs),
      aujourdhui: Number(row.aujourdhui),
    }));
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
