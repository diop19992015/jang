import { readAccountSession } from "@/lib/account/session";
import { anonymize, createEleveSession, readEleveSession, sessionCookie } from "@/lib/ai/session";
import { getStore } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PLANS = new Set(["essai", "gratuit", "premium"]);

/**
 * Signal de présence (toutes les 90 s, onglet visible) pour compter les
 * élèves connectés sur /admin/suivi.
 *
 * Seule une empreinte anonyme est stockée (HMAC du compte ou de l'appareil),
 * jamais un e-mail. L'offre vient du navigateur : elle ne sert qu'à la
 * répartition affichée dans le suivi, jamais à des droits. Sans compte,
 * elle vaut toujours « essai ».
 */
export async function POST(request: Request) {
  const compte = readAccountSession(request);
  let eleve = readEleveSession(request);
  let cookie: string | null = null;
  if (!compte && !eleve) {
    const nouvelle = createEleveSession();
    eleve = nouvelle.session;
    cookie = sessionCookie(nouvelle.token);
  }

  let plan = "essai";
  if (compte) {
    const corps = (await request.json().catch(() => null)) as { plan?: unknown } | null;
    plan = typeof corps?.plan === "string" && PLANS.has(corps.plan) ? corps.plan : "gratuit";
    if (plan === "essai") plan = "gratuit";
  }

  const cle = compte ? `u:${anonymize(compte.userId)}` : `a:${anonymize(eleve!.id)}`;
  try {
    await getStore().ping(cle, plan);
  } catch {
    // Le suivi ne doit jamais gêner l'élève.
  }

  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (cookie) headers["Set-Cookie"] = cookie;
  return new Response(null, { status: 204, headers });
}
