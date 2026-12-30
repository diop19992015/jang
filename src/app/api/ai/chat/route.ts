import { geminiSansCle, resolveProvider } from "@/lib/ai";
import { buildContextBlock, extractCourseExcerpt } from "@/lib/ai/context";
import { AiError, toAiError } from "@/lib/ai/errors";
import { coutMessage, InFlightGuard, quotaEntries } from "@/lib/ai/quota";
import { readAccountSession } from "@/lib/account/session";
import { viewerFromAccount, type Viewer } from "@/lib/account/viewer";
import type { AiAiguillage, AiProvider, AiProviderRequest, AiUsage } from "@/lib/ai/provider";
import { fournisseurPrevu } from "@/lib/ai/routed-provider";
import { enregistrerAppel } from "@/lib/ai/suivi";
import {
  MAX_IMAGE_BYTES,
  MAX_MESSAGE_LENGTH,
  chatRequestSchema,
  parseDataUrl,
  type ParsedImage,
} from "@/lib/ai/schema";
import { anonymize, readEleveSession, SESSION_SECRET_ENV } from "@/lib/ai/session";
import { selectProfile } from "@/lib/ai/settings";
import { openStream, type StreamStart } from "@/lib/ai/stream";
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { chapitrePourDroits, verrouChapitre } from "@/lib/content/access";
import { getChapitreById } from "@/lib/content/loader";
import { isProduction, requireSecret } from "@/lib/env";
import { clientIp, hashIp } from "@/lib/server/ip";
import { getStore, StoreError } from "@/lib/server/store";
import type { NiveauId, SerieId } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Une réponse à la fois par élève (par instance). Le quota, lui, est en base
 * (`consume_ai_quota`) : il survit aux redémarrages et ne se contourne pas
 * en effaçant les cookies.
 */
const inFlight = new InFlightGuard();

function ipHashOf(request: Request): string | null {
  const ip = clientIp(request.headers);
  if (ip === "inconnue") return null;
  return hashIp(ip, requireSecret(SESSION_SECRET_ENV, { devValue: "jang-dev-session-secret-local-uniquement-00" }));
}

function quotaMessage(viewer: Viewer): string {
  switch (viewer.droits.plan) {
    case "essai":
      return "Limite atteinte pour aujourd'hui. Reviens demain.";
    case "gratuit":
      return "Limite gratuite atteinte. Passe en Premium (page Compte) pour poser beaucoup plus de questions, ou reviens demain.";
    default:
      return "Limite atteinte pour aujourd'hui. Reviens demain, ou continue avec tes fiches de révision.";
  }
}

function jsonError(error: AiError, extra: Record<string, unknown> = {}) {
  return Response.json(
    { code: error.code, error: error.message, ...extra },
    { status: error.status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const startedAt = Date.now();

  // 1. Session obligatoire — aucune donnée personnelle, un identifiant anonyme.
  const session = readEleveSession(request);
  if (!session) {
    return jsonError(
      new AiError("session", "Session expirée. Recharge la page pour continuer.", { status: 401 }),
    );
  }

  // Aucune réponse de démonstration servie aux élèves : sans Gemini configuré,
  // l'assistant est indisponible en production (le mode local reste pour le
  // développement et les tests).
  if (isProduction() && resolveProvider().id === "mock") {
    return jsonError(
      new AiError("provider", "L'assistant n'est pas encore disponible.", { status: 503 }),
    );
  }

  // 2. Validation stricte du corps.
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError(new AiError("validation", "Requête invalide.", { status: 400 }));
  }

  const parsed = chatRequestSchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return jsonError(
      new AiError("validation", issue?.message ?? "Requête invalide.", { status: 400 }),
    );
  }
  const body = parsed.data;

  if (!body.message && body.images.length === 0) {
    return jsonError(
      new AiError("validation", "Écris une question ou joins une photo.", { status: 400 }),
    );
  }
  if (body.message.length > MAX_MESSAGE_LENGTH) {
    return jsonError(
      new AiError("validation", `Message trop long (${MAX_MESSAGE_LENGTH} caractères maximum).`, {
        status: 400,
      }),
    );
  }

  const images: ParsedImage[] = [];
  for (const image of body.images) {
    const decoded = parseDataUrl(image);
    if (!decoded) {
      return jsonError(
        new AiError("validation", "Format d'image non pris en charge.", { status: 400 }),
      );
    }
    if (decoded.data.length * 0.75 > MAX_IMAGE_BYTES) {
      return jsonError(new AiError("validation", "Photo trop lourde.", { status: 400 }));
    }
    images.push(decoded);
  }

  // 3. Une requête à la fois, puis quota en base (jour + mois, selon l'offre ;
  //    aucun pour une offre illimitée).
  const compte = readAccountSession(request);
  const viewer = await viewerFromAccount(compte);
  if (viewer.droits.compteRequis) {
    return jsonError(
      new AiError("compte", "Connecte-toi pour poser tes questions à l'assistant : le compte est gratuit.", {
        status: 403,
      }),
    );
  }
  const { programme } = viewer.droits;
  if (programme === "a-choisir") {
    return jsonError(
      new AiError("compte", "Choisis d'abord ton niveau et ta série.", { status: 403 }),
    );
  }
  // Niveau et série du compte ; `null` là où les comptes sont fermés.
  const parcours = typeof programme === "object" ? programme : null;
  const guardId = compte ? `u:${compte.userId}` : `a:${session.id}`;

  if (!inFlight.begin(guardId)) {
    return jsonError(
      new AiError("concurrency", "Une réponse est déjà en cours. Attends qu'elle se termine.", {
        status: 429,
      }),
    );
  }

  // `null` : messages illimités.
  let remaining: number | null = null;
  if (viewer.droits.ia) {
    let decision: { ok: boolean; restant: number };
    try {
      decision = await getStore().consumeQuota(
        quotaEntries({
          droits: viewer.droits,
          userId: compte?.userId ?? null,
          deviceId: session.id,
          ipHash: compte ? null : ipHashOf(request),
        }),
        coutMessage({ images: images.length }),
      );
    } catch (caught) {
      inFlight.end(guardId);
      const status = caught instanceof StoreError ? caught.status : 503;
      return jsonError(
        new AiError("overload", "Service momentanément indisponible. Réessaie dans un instant.", {
          status: status >= 500 ? 503 : status,
        }),
      );
    }

    if (!decision.ok) {
      inFlight.end(guardId);
      return jsonError(new AiError("quota", quotaMessage(viewer), { status: 429 }), {
        remaining: decision.restant,
        plan: viewer.droits.plan,
      });
    }
    remaining = decision.restant;
  }

  try {
    // 4. Contexte scolaire reconstruit côté serveur.
    const demande = body.chapitreId ? getChapitreById(body.chapitreId) : null;
    // Chapitre d'un autre niveau ou d'une autre série : aucun extrait.
    const chapitre = demande && !verrouChapitre(demande, viewer.droits) ? demande : null;
    // L'extrait suit les droits : pas de corrigé d'annale pour un compte gratuit.
    const visible = chapitre ? chapitrePourDroits(chapitre, viewer.droits) : null;
    const excerpt = visible ? extractCourseExcerpt(visible.resume || visible.cours) : "";

    const niveau = (parcours?.niveau ?? chapitre?.niveau ?? body.contexte?.niveau ?? "terminale") as NiveauId;
    const serie = (parcours
      ? parcours.serie
      : (chapitre?.series[0] ?? body.contexte?.serie ?? null)) as SerieId | null;
    const matiere = chapitre?.matiere ?? body.contexte?.matiere ?? null;

    const contextBlock = buildContextBlock({
      niveau,
      serie,
      matiere,
      chapitreTitre: chapitre?.titre ?? null,
      mode: body.mode,
      excerpt,
      hintOnly: body.hintOnly,
    });

    const userContent = `${contextBlock}\n\n---\n\n${
      body.message || "Corrige l'exercice en photo."
    }`;

    // 5. Historique : les 5 derniers échanges (10 messages) + le message courant.
    //    Chaque message renvoie tout l'historique : le limiter borne le coût en tokens.
    const history = body.history
      .filter((message) => message.content.trim().length > 0)
      .slice(-10)
      .map((message) => ({ role: message.role, content: message.content }));

    const messages = [...history, { role: "user" as const, content: userContent }];

    const profile = selectProfile({
      mode: body.mode,
      messageLength: body.message.length,
      hasImages: images.length > 0,
      hintOnly: body.hintOnly,
      message: body.message,
    });

    const provider = resolveProvider();
    const controller = new AbortController();
    const abort = () => controller.abort();
    request.signal.addEventListener("abort", abort, { once: true });

    // Garde-fou : au-delà de ce délai, on abandonne l'appel pour ne jamais
    // retenir le verrou (sinon chaque tentative lente de l'API cumule et
    // l'élève reçoit 429 « une réponse est déjà en cours »).
    const GARDE_MS = 45_000;
    const garde = setTimeout(abort, GARDE_MS);

    let usage: AiUsage = {};
    let aiguillage: AiAiguillage | null = null;

    const providerRequest: AiProviderRequest = {
      quality: profile.quality,
      systemInstruction: SYSTEM_PROMPT,
      messages,
      images,
      thinkingLevel: profile.thinkingLevel,
      signal: controller.signal,
      maxOutputTokens: profile.maxOutputTokens,
      complexite: profile.complexite,
      onUsage: (next) => {
        usage = next;
      },
      onAiguillage: (next) => {
        aiguillage = next;
      },
    };
    const prevu = fournisseurPrevu(provider, providerRequest);
    // Fournisseur prévu, et celui qui a réellement répondu (repli compris).
    const suivi = () => ({
      prevu,
      fournisseur: (aiguillage as AiAiguillage | null)?.fournisseur ?? prevu,
      complexite: profile.complexite,
    });

    let streamStart: StreamStart;
    try {
      streamStart = await openStream(provider, providerRequest);
    } catch (caught) {
      // Le verrou doit être libéré ICI aussi : sans ça, un échec d'ouverture
      // laissait la requête « en cours » à vie et tout le reste renvoyait 429.
      request.signal.removeEventListener("abort", abort);
      clearTimeout(garde);
      inFlight.end(guardId);
      const error = toAiError(caught);
      await logEvent(session.id, {
        mode: body.mode,
        provider,
        quality: profile.quality,
        status: error.status,
        code: error.code,
        providerStatus: error.providerStatus,
        ms: Date.now() - startedAt,
        ...suivi(),
      });
      return jsonError(error, { remaining });
    }

    const encoder = new TextEncoder();
    const { iterator, first } = streamStart;
    const premierMotMs = first === null ? null : Date.now() - startedAt;

    const stream = new ReadableStream<Uint8Array>({
      async start(streamController) {
        try {
          if (first) streamController.enqueue(encoder.encode(first));
          while (true) {
            const next = await iterator.next();
            if (next.done) break;
            streamController.enqueue(encoder.encode(next.value as string));
          }
          // Enregistré avant la fermeture : sur un hébergement sans serveur,
          // la fonction peut s'arrêter dès que la réponse est terminée.
          await logEvent(session.id, {
            mode: body.mode,
            provider,
            quality: profile.quality,
            status: 200,
            ms: Date.now() - startedAt,
            inputTokens: usage.inputTokens,
            outputTokens: usage.outputTokens,
            premierMotMs,
            ...suivi(),
          });
          streamController.close();
        } catch (caught) {
          const error = toAiError(caught);
          streamController.enqueue(
            encoder.encode(
              error.code === "safety"
                ? "\n\n> ⚠️ Cette réponse a été bloquée par le filtre de sécurité. Reformule ta question sur le cours."
                : "\n\n> ⚠️ La réponse s'est interrompue. Réessaie dans un instant.",
            ),
          );
          await logEvent(session.id, {
            mode: body.mode,
            provider,
            quality: profile.quality,
            status: error.status,
            code: error.code,
            providerStatus: error.providerStatus,
            ms: Date.now() - startedAt,
            inputTokens: usage.inputTokens,
            outputTokens: usage.outputTokens,
            premierMotMs,
            ...suivi(),
          });
          streamController.close();
        } finally {
          clearTimeout(garde);
          request.signal.removeEventListener("abort", abort);
          inFlight.end(guardId);
        }
      },
      cancel() {
        clearTimeout(garde);
        controller.abort();
        inFlight.end(guardId);
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        "x-ai-provider": suivi().fournisseur,
        "x-ai-remaining": remaining === null ? "illimite" : String(remaining),
        "x-ai-quality": profile.quality,
        "x-ai-plan": viewer.droits.plan,
      },
    });
  } catch (caught) {
    inFlight.end(guardId);
    const error = toAiError(caught);
    await logEvent(session.id, {
      mode: body.mode,
      provider: null,
      quality: null,
      status: error.status,
      code: error.code,
      ms: Date.now() - startedAt,
    });
    return jsonError(error, { remaining });
  }
}

export async function GET(request: Request) {
  const session = readEleveSession(request);
  const compte = readAccountSession(request);
  const viewer = await viewerFromAccount(compte);

  const limites = viewer.droits.ia;
  // `null` : messages illimités (Premium).
  let remaining: number | null = limites?.jour ?? null;
  if (limites && (session || compte)) {
    try {
      remaining = await getStore().peekQuota(
        quotaEntries({
          droits: viewer.droits,
          userId: compte?.userId ?? null,
          deviceId: session?.id ?? "aucun",
          ipHash: compte ? null : ipHashOf(request),
        }),
      );
    } catch {
      /* compteur indisponible : on affiche la limite théorique */
    }
  }

  return Response.json(
    {
      provider: resolveProvider().id,
      plan: viewer.droits.plan,
      limite: limites?.jour ?? null,
      limiteMois: limites?.mois ?? null,
      remaining,
      messageMax: MAX_MESSAGE_LENGTH,
      // Diagnostic : Gemini demandé mais non activé (clé absente).
      note: geminiSansCle()
        ? "AI_PROVIDER=gemini mais GEMINI_API_KEY absente : réponses de démonstration."
        : null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

interface LogFields {
  mode: string;
  provider: AiProvider | null;
  quality: string | null;
  status: number;
  code?: string;
  providerStatus?: number;
  ms: number;
  inputTokens?: number;
  outputTokens?: number;
  /** Suivi (/admin/suivi) : absent quand aucun fournisseur n'a été sollicité. */
  prevu?: string;
  fournisseur?: string;
  complexite?: string;
  premierMotMs?: number | null;
}

/**
 * Journal minimal : identifiant anonymisé, mode, durée, jetons, code d'erreur.
 * Jamais le texte des messages, jamais les images.
 */
async function logEvent(sessionId: string, fields: LogFields): Promise<void> {
  const entry = {
    scope: "ai",
    eleve: anonymize(sessionId),
    mode: fields.mode,
    provider: fields.fournisseur ?? fields.provider?.id ?? null,
    prevu: fields.prevu ?? null,
    quality: fields.quality,
    status: fields.status,
    code: fields.code ?? null,
    providerStatus: fields.providerStatus ?? null,
    ms: fields.ms,
    inputTokens: fields.inputTokens ?? null,
    outputTokens: fields.outputTokens ?? null,
  };
  if (fields.status >= 500 || fields.code) {
    console.warn(JSON.stringify(entry));
  } else {
    console.info(JSON.stringify(entry));
  }
  if (fields.prevu && fields.fournisseur && fields.complexite) {
    await enregistrerAppel({
      prevu: fields.prevu,
      fournisseur: fields.fournisseur,
      mode: fields.mode,
      complexite: fields.complexite,
      statut: fields.status,
      code: fields.code ?? null,
      dureeMs: fields.ms,
      premierMotMs: fields.premierMotMs ?? null,
      jetonsEntree: fields.inputTokens ?? null,
      jetonsSortie: fields.outputTokens ?? null,
    });
  }
}
