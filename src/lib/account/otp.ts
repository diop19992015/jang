import { randomInt } from "node:crypto";

import { isProduction, supabaseConfig } from "@/lib/env";
import { devUserId } from "@/lib/server/store";

/**
 * Connexion sans mot de passe : un code à 6 chiffres envoyé par e-mail (ou
 * par SMS si Supabase est configuré avec un fournisseur SMS).
 *
 * Supabase Auth (GoTrue) : POST /auth/v1/otp puis POST /auth/v1/verify.
 * Le modèle d'e-mail « Magic Link » de Supabase doit contenir {{ .Token }}
 * pour envoyer un code plutôt qu'un lien (voir README).
 *
 * Sans Supabase, en développement uniquement : le code est affiché dans la
 * console du serveur.
 */

export type Identifiant =
  | { type: "email"; valeur: string }
  | { type: "phone"; valeur: string };

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;

/** Normalise un e-mail ou un numéro (Sénégal par défaut : +221). */
export function parseIdentifiant(raw: string): Identifiant | null {
  const value = raw.trim();
  if (EMAIL.test(value)) return { type: "email", valeur: value.toLowerCase() };
  const digits = value.replace(/[\s.()-]/g, "");
  if (/^\+\d{8,15}$/.test(digits)) return { type: "phone", valeur: digits };
  if (/^00\d{8,15}$/.test(digits)) return { type: "phone", valeur: `+${digits.slice(2)}` };
  // Numéro sénégalais local : 9 chiffres commençant par 7 (mobile).
  if (/^7\d{8}$/.test(digits)) return { type: "phone", valeur: `+221${digits}` };
  return null;
}

export class OtpError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "OtpError";
  }
}

const devCodes = new Map<string, { code: string; expires: number }>();

export function smsEnabled(): boolean {
  return process.env.AUTH_SMS === "1";
}

export async function sendCode(identifiant: Identifiant, fetcher: typeof fetch = fetch): Promise<void> {
  if (identifiant.type === "phone" && !smsEnabled() && supabaseConfig()) {
    throw new OtpError("La connexion par SMS n'est pas encore ouverte. Utilise ton e-mail.");
  }

  const config = supabaseConfig();
  if (!config) {
    if (isProduction()) throw new OtpError("Comptes indisponibles.", 503);
    const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
    devCodes.set(identifiant.valeur, { code, expires: Date.now() + 10 * 60 * 1000 });
    console.info(`[jang] Code de connexion (développement) pour ${identifiant.valeur} : ${code}`);
    return;
  }

  const response = await fetcher(`${config.url}/auth/v1/otp`, {
    method: "POST",
    headers: { apikey: config.anonKey, "Content-Type": "application/json" },
    body: JSON.stringify(
      identifiant.type === "email"
        ? { email: identifiant.valeur, create_user: true }
        : { phone: identifiant.valeur, create_user: true },
    ),
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 429) {
    throw new OtpError("Trop de demandes de code. Patiente une minute.", 429);
  }
  if (!response.ok) {
    console.warn(JSON.stringify({ scope: "otp", etape: "envoi", status: response.status }));
    throw new OtpError("Impossible d'envoyer le code pour le moment.", 502);
  }
}

export async function verifyCode(
  identifiant: Identifiant,
  code: string,
  fetcher: typeof fetch = fetch,
): Promise<{ userId: string }> {
  if (!/^\d{6}$/.test(code)) throw new OtpError("Le code contient 6 chiffres.");

  const config = supabaseConfig();
  if (!config) {
    if (isProduction()) throw new OtpError("Comptes indisponibles.", 503);
    const entry = devCodes.get(identifiant.valeur);
    if (!entry || entry.expires < Date.now() || entry.code !== code) {
      throw new OtpError("Code incorrect ou expiré.", 401);
    }
    devCodes.delete(identifiant.valeur);
    return { userId: devUserId(identifiant.valeur) };
  }

  const response = await fetcher(`${config.url}/auth/v1/verify`, {
    method: "POST",
    headers: { apikey: config.anonKey, "Content-Type": "application/json" },
    body: JSON.stringify(
      identifiant.type === "email"
        ? { type: "email", email: identifiant.valeur, token: code }
        : { type: "sms", phone: identifiant.valeur, token: code },
    ),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new OtpError("Code incorrect ou expiré.", 401);
  }
  const body = (await response.json().catch(() => null)) as { user?: { id?: string } } | null;
  const userId = body?.user?.id;
  if (!userId) throw new OtpError("Réponse d'authentification inattendue.", 502);
  return { userId };
}
