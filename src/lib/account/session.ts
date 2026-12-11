import { createHmac, timingSafeEqual } from "node:crypto";

import { requireSecret } from "@/lib/env";

/**
 * Session de compte élève (cookie httpOnly `jang_compte`).
 *
 * Après vérification du code à usage unique par Supabase Auth, le serveur
 * émet son propre jeton signé (HMAC-SHA256) contenant l'identifiant du compte
 * et une expiration. Aucun jeton Supabase n'est stocké dans le navigateur :
 * l'accès à la base se fait uniquement côté serveur.
 */

export const ACCOUNT_COOKIE = "jang_compte";
export const ACCOUNT_DAYS = 60;

export interface AccountSession {
  userId: string;
  /** E-mail ou numéro, affiché dans la page Compte. */
  identifiant: string;
  expiresAt: number;
}

function secret(): string {
  return requireSecret("ACCOUNT_SESSION_SECRET", {
    devValue: "jang-dev-account-secret-local-uniquement-00",
  });
}

/**
 * Version du jeton, incluse dans la signature. Passée à 2 au retrait des
 * comptes de développement simulés : leurs jetons (et tout jeton antérieur)
 * ne sont plus acceptés, l'élève se reconnecte une fois avec un vrai compte.
 */
const VERSION_JETON = "v2";

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(`${VERSION_JETON}.${payload}`).digest("base64url");
}

export function createAccountToken(
  userId: string,
  identifiant: string,
  now = Date.now(),
): { token: string; session: AccountSession } {
  const session: AccountSession = {
    userId,
    identifiant,
    expiresAt: now + ACCOUNT_DAYS * 24 * 60 * 60 * 1000,
  };
  const payload = JSON.stringify([session.userId, session.identifiant, session.expiresAt]);
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  return { token: `${encoded}.${sign(encoded)}`, session };
}

export function verifyAccountToken(
  token: string | null | undefined,
  now = Date.now(),
): AccountSession | null {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const signature = token.slice(dot + 1);

  const expected = Buffer.from(sign(encoded));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

  try {
    const [userId, identifiant, expiresAt] = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as [unknown, unknown, unknown];
    if (typeof userId !== "string" || typeof identifiant !== "string") return null;
    if (typeof expiresAt !== "number" || expiresAt <= now) return null;
    return { userId, identifiant, expiresAt };
  } catch {
    return null;
  }
}

export function accountCookieOptions(maxAgeSeconds = ACCOUNT_DAYS * 24 * 60 * 60) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) {
      try {
        return decodeURIComponent(rest.join("="));
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function readAccountSession(request: Request): AccountSession | null {
  return verifyAccountToken(readCookie(request.headers.get("cookie"), ACCOUNT_COOKIE));
}
