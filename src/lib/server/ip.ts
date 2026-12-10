import { createHmac } from "node:crypto";

/**
 * Adresse IP du client derrière le proxy de l'hébergeur.
 * Vercel et la plupart des hébergeurs placent l'IP réelle en tête de
 * `x-forwarded-for` ; on ne s'en sert que comme clé de limitation.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "inconnue";
}

/** Empreinte de l'IP (jamais stockée en clair). */
export function hashIp(ip: string, secret: string): string {
  return createHmac("sha256", secret).update(`ip:${ip}`).digest("hex").slice(0, 24);
}
