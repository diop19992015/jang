import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { adminCredentialsFromEnv, requireSecret } from "@/lib/env";

/**
 * Jeton de session de l'espace administrateur.
 *
 * Format : `base64url(email|expiration).signature`
 * La signature HMAC-SHA256 empêche toute falsification. Elle couvre aussi
 * une empreinte des identifiants en vigueur (ADMIN_EMAIL / ADMIN_PASSWORD) :
 * changer le mot de passe déconnecte aussitôt toutes les sessions ouvertes,
 * et une session ouverte avec d'autres identifiants n'est jamais acceptée.
 * Ce module est
 * volontairement pur (aucun import `next/headers`) pour pouvoir être
 * utilisé dans `src/proxy.ts` (runtime Node.js).
 */

export const ADMIN_COOKIE = "jang_admin";
/** Durée de vie d'une session : 8 heures. */
export const ADMIN_MAX_AGE = 60 * 60 * 8;

function secret(): string {
  // Fail-closed : en production, une absence de ADMIN_SECRET lève une erreur.
  return requireSecret("ADMIN_SECRET", {
    devValue: "jang-dev-admin-secret-local-uniquement-0000",
  });
}

/** Empreinte des identifiants en vigueur, ou `null` si l'espace est fermé. */
function empreinteIdentifiants(): { email: string; empreinte: string } | null {
  const identifiants = adminCredentialsFromEnv();
  if (!identifiants) return null;
  const empreinte = createHash("sha256")
    .update(`${identifiants.email}\n${identifiants.password}`, "utf8")
    .digest("hex");
  return { email: identifiants.email, empreinte };
}

function sign(payload: string, empreinte: string): string {
  return createHmac("sha256", secret()).update(`${payload}|${empreinte}`).digest("hex");
}

function sameSignature(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  if (left.length !== right.length) return false;
  try {
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

export function createAdminToken(email: string, now = Date.now()): string {
  const identifiants = empreinteIdentifiants();
  if (!identifiants) throw new Error("Espace administrateur non configuré.");
  const expires = now + ADMIN_MAX_AGE * 1000;
  const payload = `${email}|${expires}`;
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  return `${encoded}.${sign(payload, identifiants.empreinte)}`;
}

export interface AdminSession {
  email: string;
  expires: number;
}

/** Vérifie un jeton brut ; renvoie la session ou `null`. */
export function verifyAdminToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const identifiants = empreinteIdentifiants();
  if (!identifiants) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;

  const encoded = token.slice(0, dot);
  const signature = token.slice(dot + 1);

  let payload: string;
  try {
    payload = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }

  if (!sameSignature(sign(payload, identifiants.empreinte), signature)) return null;

  const separator = payload.lastIndexOf("|");
  if (separator <= 0) return null;

  const email = payload.slice(0, separator);
  const expires = Number(payload.slice(separator + 1));
  if (!email || !Number.isFinite(expires)) return null;
  if (email !== identifiants.email) return null;
  if (expires < Date.now()) return null;

  return { email, expires };
}

/**
 * Comparaison à temps constant des identifiants.
 * Aucun identifiant par défaut : sans ADMIN_EMAIL / ADMIN_PASSWORD, la
 * connexion est refusée.
 */
export function verifyCredentials(email: string, password: string): boolean {
  const expected = adminCredentialsFromEnv();
  if (!expected) return false;
  const digest = (value: string) => createHash("sha256").update(value, "utf8").digest();
  // Hacher avant comparaison : longueurs égales, pas de fuite de longueur.
  const sameEmail = timingSafeEqual(digest(email.trim().toLowerCase()), digest(expected.email));
  const samePassword = timingSafeEqual(digest(password), digest(expected.password));
  return sameEmail && samePassword;
}

/** L'espace administrateur est-il configuré (identifiants présents) ? */
export function adminLoginEnabled(): boolean {
  return adminCredentialsFromEnv() !== null;
}
