/** Réponses JSON homogènes pour les routes de compte et de paiement. */
export function json(body: unknown, status = 200, headers: HeadersInit = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export function jsonError(message: string, status: number, extra: Record<string, unknown> = {}) {
  return json({ error: message, ...extra }, status);
}

/**
 * Refuse les requêtes d'écriture venant d'un autre site (défense en
 * profondeur, en plus des cookies SameSite=Lax).
 */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // navigateurs anciens, appels serveur à serveur
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  const text = await request.text();
  if (text.length > maxBytes) throw new Error("trop volumineux");
  return JSON.parse(text);
}
