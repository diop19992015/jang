import { createHash, randomBytes } from "node:crypto";

import { isProduction, optionalEnv, supabaseConfig, type Env } from "@/lib/env";

/**
 * Connexion avec Google ou Apple (« Se connecter avec Apple », le compte
 * iCloud de l'élève), via Supabase Auth.
 *
 * Les comptes de Kayjang sont des utilisateurs Supabase : passer par Supabase
 * garde le même identifiant, et un élève déjà inscrit par e-mail retrouve son
 * compte s'il se connecte ensuite avec Google sous la même adresse (liaison
 * automatique des identités par Supabase).
 *
 * Flux (PKCE, tout côté serveur, aucun jeton Supabase dans le navigateur) :
 * 1. `/api/compte/oauth/google` crée un vérificateur PKCE, le garde dans un
 *    cookie httpOnly de 10 minutes et redirige vers `/auth/v1/authorize`.
 * 2. Google ou Apple renvoie l'élève à Supabase, qui le renvoie à
 *    `/api/compte/oauth/retour?code=…`.
 * 3. Le code est échangé contre l'utilisateur (`/auth/v1/token?grant_type=pkce`) :
 *    sans le vérificateur du cookie, un code volé ou imposé ne sert à rien.
 *
 * Les fournisseurs s'activent dans le tableau de bord Supabase (voir README).
 * Sans Supabase configuré : aucun bouton, aucune connexion simulée.
 */

export type Fournisseur = "google" | "apple";

export const FOURNISSEURS: readonly Fournisseur[] = ["google", "apple"];

export const OAUTH_COOKIE = "jang_oauth";
/** Page de retour après la connexion (parcours « Commencer » ou page Compte). */
export const OAUTH_SUITE_COOKIE = "jang_oauth_suite";
export const OAUTH_MAX_AGE = 10 * 60;

export const NOMS_FOURNISSEURS: Record<Fournisseur, string> = {
  google: "Google",
  apple: "Apple",
};

export function estFournisseur(valeur: string): valeur is Fournisseur {
  return (FOURNISSEURS as readonly string[]).includes(valeur);
}

export class OAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OAuthError";
  }
}

/** Vérificateur PKCE (64 caractères) et son empreinte SHA-256. */
export function creerPkce(): { verifier: string; challenge: string } {
  const verifier = randomBytes(48).toString("base64url");
  return { verifier, challenge: challengePkce(verifier) };
}

export function challengePkce(verifier: string): string {
  return createHash("sha256").update(verifier).digest("base64url");
}

/** Contenu du cookie temporaire : `fournisseur.vérificateur`. */
export function cookieOauth(fournisseur: Fournisseur, verifier: string): string {
  return `${fournisseur}.${verifier}`;
}

export function lireCookieOauth(valeur: string | null): { fournisseur: Fournisseur; verifier: string } | null {
  if (!valeur) return null;
  const point = valeur.indexOf(".");
  const fournisseur = valeur.slice(0, point);
  const verifier = valeur.slice(point + 1);
  if (point <= 0 || !estFournisseur(fournisseur) || !/^[\w-]{43,128}$/.test(verifier)) return null;
  return { fournisseur, verifier };
}

/**
 * Page où revenir après Google ou Apple. Liste fermée : jamais une adresse
 * reçue telle quelle (pas de redirection ouverte).
 */
export function pageRetour(suite: string | null | undefined): "/commencer" | "/compte" {
  return suite === "commencer" ? "/commencer" : "/compte";
}

let cache: { valeur: Fournisseur[]; expire: number } | null = null;

/**
 * Fournisseurs activés dans Supabase Auth (`/auth/v1/settings`, public),
 * gardés 5 minutes (30 s si aucun). En cas d'erreur : aucun.
 */
export async function fournisseursActifs(
  fetcher: typeof fetch = fetch,
  now = Date.now(),
): Promise<Fournisseur[]> {
  const config = supabaseConfig();
  if (!config) return [];
  if (cache && cache.expire > now) return cache.valeur;

  try {
    const response = await fetcher(`${config.url}/auth/v1/settings`, {
      headers: { apikey: config.anonKey },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) {
      console.warn(JSON.stringify({ scope: "oauth", etape: "reglages", status: response.status }));
      return [];
    }
    const body = (await response.json().catch(() => null)) as {
      external?: Record<string, unknown>;
    } | null;
    const valeur = FOURNISSEURS.filter((fournisseur) => body?.external?.[fournisseur] === true);
    // Liste vide gardée 30 s seulement : un fournisseur qu'on vient d'activer
    // dans Supabase apparaît presque tout de suite.
    cache = { valeur, expire: now + (valeur.length > 0 ? 5 * 60 : 30) * 1000 };
    return valeur;
  } catch (caught) {
    console.warn(JSON.stringify({ scope: "oauth", etape: "reglages", erreur: String(caught) }));
    return [];
  }
}

/** Pour les tests. */
export function viderCacheFournisseurs() {
  cache = null;
}

/** Adresse d'autorisation Supabase pour ce fournisseur. */
export function urlAutorisation(
  fournisseur: Fournisseur,
  redirectTo: string,
  challenge: string,
  env: Env = process.env,
): string {
  const config = supabaseConfig(env);
  if (!config) throw new OAuthError("Comptes indisponibles.");
  const url = new URL(`${config.url}/auth/v1/authorize`);
  url.searchParams.set("provider", fournisseur);
  url.searchParams.set("redirect_to", redirectTo);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "s256");
  return url.toString();
}

/** Échange le code reçu au retour contre l'utilisateur Supabase. */
export async function echangerCode(
  code: string,
  verifier: string,
  fetcher: typeof fetch = fetch,
): Promise<{ userId: string; identifiant: string }> {
  const config = supabaseConfig();
  if (!config) throw new OAuthError("Comptes indisponibles.");

  const response = await fetcher(`${config.url}/auth/v1/token?grant_type=pkce`, {
    method: "POST",
    headers: { apikey: config.anonKey, "Content-Type": "application/json" },
    body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    console.warn(JSON.stringify({ scope: "oauth", etape: "echange", status: response.status }));
    throw new OAuthError("Connexion refusée.");
  }

  const body = (await response.json().catch(() => null)) as {
    user?: { id?: string; email?: string; phone?: string };
  } | null;
  const userId = body?.user?.id;
  if (!userId) throw new OAuthError("Réponse d'authentification inattendue.");
  return { userId, identifiant: body?.user?.email || body?.user?.phone || "Compte connecté" };
}

/**
 * Origine publique de l'application. En production : `APP_URL` si elle est
 * définie. En développement, ou sans `APP_URL` : celle de la requête (y
 * compris derrière un tunnel ou un proxy), pour pouvoir tester depuis un
 * téléphone via le lien Cloudflare. Supabase n'accepte de toute façon que
 * les adresses de retour qu'on lui a déclarées.
 */
export function origine(request: Request, env: Env = process.env): string {
  const configuree = optionalEnv("APP_URL", env).replace(/\/+$/, "");
  if (configuree && isProduction(env)) return configuree;
  const url = new URL(request.url);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || url.protocol.slice(0, -1);
  return `${proto}://${host}`;
}
