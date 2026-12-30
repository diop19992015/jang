/**
 * Lecture centralisée des secrets et de la configuration serveur.
 *
 * Règle : en production, un secret manquant ou trop court est une erreur
 * fatale (fail-closed). En développement, une valeur de démonstration est
 * acceptée pour que `npm run dev` démarre sans configuration, avec un
 * avertissement unique dans la console.
 *
 * Module pur (aucun import Next.js) : utilisable dans `proxy.ts`,
 * `instrumentation.ts`, les routes et les tests.
 */

import { VARIABLES_EDITEUR } from "@/lib/legal/editeur";

/** Environnement lisible (process.env ou objet de test). */
export type Env = Readonly<Record<string, string | undefined>>;

export const MIN_SECRET_LENGTH = 32;

/** Phase « next build » : les secrets d'exécution peuvent être absents. */
const BUILD_PHASE = "phase-production-build";

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export function isProduction(env: Env = process.env): boolean {
  return env.NODE_ENV === "production";
}

export function isBuildPhase(env: Env = process.env): boolean {
  return env.NEXT_PHASE === BUILD_PHASE;
}

function read(name: string, env: Env): string {
  return env[name]?.trim() ?? "";
}

const warned = new Set<string>();
function warnOnce(name: string, message: string) {
  if (warned.has(name)) return;
  warned.add(name);
  console.warn(`[jang] ${message}`);
}

/**
 * Secret HMAC obligatoire en production.
 * `fallbacks` : autres variables acceptées (ex. ADMIN_SECRET pour la session élève).
 */
export function requireSecret(
  name: string,
  options: {
    fallbacks?: string[];
    devValue: string;
    env?: Env;
  },
): string {
  const env = options.env ?? process.env;
  for (const candidate of [name, ...(options.fallbacks ?? [])]) {
    const value = read(candidate, env);
    if (!value) continue;
    if (value.length < MIN_SECRET_LENGTH && isProduction(env)) {
      throw new ConfigError(
        `${candidate} est trop court (${value.length} caractères, ${MIN_SECRET_LENGTH} minimum).`,
      );
    }
    return value;
  }
  if (isProduction(env)) {
    throw new ConfigError(
      `${name} est obligatoire en production. Générez-le avec : ` +
        `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`,
    );
  }
  warnOnce(name, `${name} absent : valeur de développement utilisée (jamais en production).`);
  return options.devValue;
}

/** Variable facultative (chaîne vide si absente). */
export function optionalEnv(name: string, env: Env = process.env): string {
  return read(name, env);
}

export interface AdminCredentials {
  email: string;
  password: string;
}

/**
 * Identifiants de l'espace administrateur. Aucun identifiant par défaut : si
 * ADMIN_EMAIL ou ADMIN_PASSWORD manque, la connexion est fermée (null).
 */
export function adminCredentialsFromEnv(
  env: Env = process.env,
): AdminCredentials | null {
  if (adminDisabled(env)) return null;
  const email = read("ADMIN_EMAIL", env).toLowerCase();
  const password = read("ADMIN_PASSWORD", env);
  if (!email || !password) return null;
  if (isProduction(env) && password.length < 12) return null;
  return { email, password };
}

/** ADMIN_DISABLED=1 ferme l'espace administrateur (recommandé sur l'hébergement public). */
export function adminDisabled(env: Env = process.env): boolean {
  return read("ADMIN_DISABLED", env) === "1";
}

export function supabaseConfig(env: Env = process.env): {
  url: string;
  serviceKey: string;
  anonKey: string;
} | null {
  const url = read("SUPABASE_URL", env) || read("NEXT_PUBLIC_SUPABASE_URL", env);
  const serviceKey = read("SUPABASE_SERVICE_ROLE_KEY", env);
  const anonKey = read("SUPABASE_ANON_KEY", env) || read("NEXT_PUBLIC_SUPABASE_ANON_KEY", env);
  if (!url || !serviceKey || !anonKey) return null;
  return { url: url.replace(/\/+$/, ""), serviceKey, anonKey };
}

/**
 * Vérifie toute la configuration de production. Renvoie la liste des
 * problèmes (vide = prêt). Appelée par `src/instrumentation.ts` au démarrage.
 */
export function productionConfigProblems(env: Env = process.env): string[] {
  const problems: string[] = [];

  for (const name of ["ADMIN_SECRET", "AI_SESSION_SECRET", "ACCOUNT_SESSION_SECRET"]) {
    const value = read(name, env);
    if (!value) problems.push(`${name} manquant.`);
    else if (value.length < MIN_SECRET_LENGTH) {
      problems.push(`${name} trop court (${MIN_SECRET_LENGTH} caractères minimum).`);
    }
  }

  const distinct = new Set(
    ["ADMIN_SECRET", "AI_SESSION_SECRET", "ACCOUNT_SESSION_SECRET"].map((name) => read(name, env)),
  );
  if (distinct.size < 3) {
    problems.push("ADMIN_SECRET, AI_SESSION_SECRET et ACCOUNT_SESSION_SECRET doivent être différents.");
  }

  if (!adminDisabled(env) && !adminCredentialsFromEnv(env)) {
    problems.push(
      "ADMIN_EMAIL et ADMIN_PASSWORD (12 caractères minimum) sont obligatoires. " +
        "Pour fermer l'espace administrateur, définissez ADMIN_DISABLED=1.",
    );
  }

  const ai = read("AI_PROVIDER", env).toLowerCase();
  if (ai === "gemini" && !read("GEMINI_API_KEY", env)) {
    problems.push("AI_PROVIDER=gemini mais GEMINI_API_KEY est absente.");
  }

  // Un fournisseur payant ou la vente d'abonnements exigent un quota et des
  // comptes persistants : sans base, on refuse de démarrer.
  const needsDatabase = ai === "gemini" || read("PAYMENT_PROVIDER", env) !== "";
  if (needsDatabase && !supabaseConfig(env)) {
    problems.push(
      "SUPABASE_URL, SUPABASE_ANON_KEY et SUPABASE_SERVICE_ROLE_KEY sont obligatoires " +
        "dès que l'IA payante ou le paiement est activé (quota et abonnements en base).",
    );
  }

  // Dès qu'il y a des comptes, la loi impose de dire qui tient le site.
  if (needsDatabase) {
    for (const name of Object.values(VARIABLES_EDITEUR)) {
      if (!read(name, env)) problems.push(`${name} manquant (affiché dans les pages légales).`);
    }
  }

  const payment = read("PAYMENT_PROVIDER", env).toLowerCase();
  if (payment === "simulation") {
    problems.push("PAYMENT_PROVIDER=simulation est interdit en production.");
  }
  if (payment === "paydunya") {
    for (const name of ["PAYDUNYA_MASTER_KEY", "PAYDUNYA_PRIVATE_KEY", "PAYDUNYA_TOKEN"]) {
      if (!read(name, env)) problems.push(`${name} manquant.`);
    }
    if (read("PAYDUNYA_MODE", env).toLowerCase() !== "live") {
      problems.push("PAYDUNYA_MODE=live est obligatoire en production (sinon aucun vrai paiement).");
    }
  }
  if (payment === "wave") {
    if (!read("WAVE_API_KEY", env)) problems.push("WAVE_API_KEY manquant.");
    if (!read("WAVE_WEBHOOK_SECRET", env)) problems.push("WAVE_WEBHOOK_SECRET manquant.");
    if (!read("APP_URL", env).startsWith("https://")) {
      problems.push("APP_URL (https://…) est obligatoire pour les URL de retour de paiement.");
    }
  }

  return problems;
}

/** Lance une erreur si la production n'est pas correctement configurée. */
export function assertProductionConfig(env: Env = process.env): void {
  if (!isProduction(env) || isBuildPhase(env)) return;
  const problems = productionConfigProblems(env);
  if (problems.length > 0) {
    throw new ConfigError(
      `Configuration de production invalide :\n- ${problems.join("\n- ")}`,
    );
  }
}
