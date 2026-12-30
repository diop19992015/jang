import { GoogleGenAI } from "@google/genai";

import { AiError, toAiError } from "@/lib/ai/errors";
import type { AiProvider, AiProviderRequest } from "@/lib/ai/provider";

/**
 * Fournisseur Gemini (SDK officiel `@google/genai`, API Interactions).
 *
 * C'est le seul fichier qui cite Gemini : modèles, filtres de sécurité et
 * paramètres de génération restent ici. La clé vient de `GEMINI_API_KEY`
 * (variable serveur) et n'est jamais exposée au navigateur.
 */

const DEFAULT_MODEL = "gemini-3.5-flash";
const DEFAULT_MODEL_LITE = "gemini-3.5-flash-lite";

/** Durée pendant laquelle on évite le modèle complet après un échec. */
const REPLI_MS = 30 * 60_000;

const SAFETY_SETTINGS = [
  "harassment",
  "hate_speech",
  "sexually_explicit",
  "dangerous_content",
  "jailbreak",
].map((type) => ({ type, threshold: "block_medium_and_above" as const }));

type InputContent =
  | { type: "text"; text: string }
  | { type: "image"; mime_type: string; data: string };

type InputStep =
  | { type: "user_input"; content: InputContent[] }
  | { type: "model_output"; content: InputContent[] };

export class GeminiProvider implements AiProvider {
  readonly id = "gemini" as const;
  private readonly client: GoogleGenAI;
  /**
   * Sur le forfait gratuit, le modèle complet a un quota journalier très bas
   * (20 requêtes). Quand il est épuisé, l'API répond 429 : on bascule alors
   * sur le modèle économique, qui reste disponible, au lieu de laisser
   * l'élève devant une erreur. On évite le modèle complet quelques minutes
   * pour ne pas payer ce détour à chaque message.
   */
  private fullDownUntil = 0;

  constructor(
    apiKey: string,
    private readonly env: NodeJS.ProcessEnv = process.env,
  ) {
    if (!apiKey) throw new Error("Clé Gemini absente");
    this.client = new GoogleGenAI({
      apiKey,
      httpOptions: {
        // Certaines méthodes du SDK réessaient longtemps avant de rendre la
        // main. Les interactions passent par leur propre politique (désactivée
        // ci-dessous) : ici on garde une reprise courte pour les autres appels.
        retryOptions: {
          attempts: 2,
          initialDelay: 0.4,
          maxDelay: 1,
          jitter: 0.2,
        },
      },
    });
  }

  private model(quality: AiProviderRequest["quality"]): string {
    return quality === "lite"
      ? (this.env.GEMINI_MODEL_LITE ?? DEFAULT_MODEL_LITE)
      : (this.env.GEMINI_MODEL ?? DEFAULT_MODEL);
  }

  /**
   * Modèles à essayer, dans l'ordre.
   *
   * Une question courte n'utilise que le modèle économique. Une explication ou
   * une correction tente le modèle complet, puis se replie sur l'économique
   * s'il est saturé — jamais l'inverse.
   */
  private modelsFor(request: AiProviderRequest): string[] {
    const lite = this.model("lite");
    if (request.quality === "lite") return [lite];
    const full = this.model("full");
    if (Date.now() < this.fullDownUntil || full === lite) return [lite];
    return [full, lite];
  }

  private buildInput(request: AiProviderRequest): InputStep[] {
    const lastUserIndex = request.messages.reduce(
      (last, message, index) => (message.role === "user" ? index : last),
      -1,
    );

    return request.messages.map((message, index) => {
      const content: InputContent[] = [{ type: "text", text: message.content }];
      if (message.role === "assistant") {
        return { type: "model_output", content };
      }
      if (index === lastUserIndex) {
        for (const image of request.images) {
          content.push({ type: "image", mime_type: image.mimeType, data: image.data });
        }
      }
      return { type: "user_input", content };
    });
  }

  async *stream(request: AiProviderRequest): AsyncIterable<string> {
    if (request.signal.aborted) return;
    const models = this.modelsFor(request);
    const liteModel = this.model("lite");

    for (let index = 0; index < models.length; index += 1) {
      const model = models[index];
      const isFull = model !== liteModel;
      // Sur le forfait gratuit, le modèle complet peut rester muet plus de
      // trente secondes (mesuré : 3.5-flash > 45 s, 3.8-flash ~ 33 s) alors que
      // le modèle économique répond en ~ 3 s. On lui laisse donc une fenêtre
      // très courte : s'il démarre vite, sa réponse est meilleure, sinon on
      // bascule sans faire attendre l'élève. Une photo mérite un peu plus de
      // temps, car il faut d'abord la lire.
      const premierMotMs = isFull ? (request.images.length > 0 ? 6_000 : 3_500) : 0;
      const controller = new AbortController();
      const relayAbort = () => controller.abort();
      request.signal.addEventListener("abort", relayAbort, { once: true });
      if (request.signal.aborted) controller.abort();
      let timedOut = false;
      let emitted = false;
      let timer: ReturnType<typeof setTimeout> | null =
        premierMotMs > 0
          ? setTimeout(() => {
              // Le premier mot vient d'arriver : inutile de couper.
              if (emitted) return;
              timedOut = true;
              controller.abort();
            }, premierMotMs)
          : null;

      try {
        const events = await this.client.interactions.create(
          {
            model,
            input: this.buildInput(request),
            system_instruction: request.systemInstruction,
            stream: true,
            // Mode sans état : l'historique vient de Kayjang, rien n'est conservé
            // côté Google au-delà de la requête.
            store: false,
            generation_config: {
              thinking_level: request.thinkingLevel,
              // La réflexion compte dans ce budget : garder de la marge pour la
              // réponse finale évite les réponses coupées en pleine phrase.
              max_output_tokens: request.maxOutputTokens ?? 6000,
            },
            safety_settings: SAFETY_SETTINGS,
          },
          {
            signal: controller.signal,
            // Le SDK réessaie par défaut jusqu'à 30 s sur 429/5xx. C'était la
            // vraie cause des attentes interminables : ici on veut l'erreur
            // tout de suite pour pouvoir se replier ou prévenir l'élève.
            retries: { strategy: "none" },
          },
        );

        for await (const event of events) {
          if (request.signal.aborted) return;

          if (event.event_type === "error") {
            if (process.env.NODE_ENV !== "production") {
              console.warn("[jang] événement d'erreur Gemini", JSON.stringify(event.error));
            }
            throw toAiError({
              // L'erreur arrive dans le flux SSE, pas comme un statut HTTP :
              // 503 la classe parmi les surcharges réessayables (le modèle est
              // parfois coupé en pleine génération par une demande trop forte).
              status: 503,
              error: { code: event.error?.code, message: event.error?.message },
            });
          }

          if (event.event_type === "step.delta" && event.delta.type === "text") {
            if (event.delta.text) {
              // Le premier mot est arrivé : plus de limite de démarrage.
              if (timer) {
                clearTimeout(timer);
                timer = null;
              }
              emitted = true;
              yield event.delta.text;
            }
            continue;
          }

          // Les compteurs de jetons arrivent en fin d'interaction, pas sur
          // `step.stop` (vérifié en appel réel, nov. 2026).
          if (event.event_type === "interaction.completed") {
            const usage = event.interaction?.usage;
            if (usage) {
              request.onUsage?.({
                inputTokens: usage.total_input_tokens,
                outputTokens: usage.total_output_tokens,
              });
            }
            // Une réponse qui atteint le budget de sortie se termine sans
            // erreur : sans ce repère, l'élève croit que la réponse est finie.
            const status = event.interaction?.status;
            if (status === "incomplete" || status === "budget_exceeded") {
              yield "\n\n> ⚠️ La réponse est longue : demande-moi de continuer pour la suite.";
            }
          }
        }

        // Certains flux se ferment proprement après une annulation, sans
        // erreur : sans ce garde-fou, l'élève recevrait une réponse vide.
        if (timedOut && !emitted) {
          throw new AiError("overload", "Le modèle complet tarde à répondre.", { status: 503 });
        }

        return;
      } catch (caught) {
        const error =
          timedOut && !request.signal.aborted
            ? new AiError("overload", "Le modèle complet tarde à répondre.", { status: 503 })
            : toAiError(caught);
        const canFallback =
          !emitted &&
          error.code === "overload" &&
          index + 1 < models.length &&
          !request.signal.aborted;

        if (!canFallback) throw error;

        this.fullDownUntil = Date.now() + REPLI_MS;
        if (process.env.NODE_ENV !== "production") {
          console.warn(
            timedOut
              ? "[jang] modèle complet trop lent, repli sur le modèle économique"
              : "[jang] modèle complet saturé, repli sur le modèle économique",
          );
        }
      } finally {
        if (timer) clearTimeout(timer);
        request.signal.removeEventListener("abort", relayAbort);
      }
    }
  }
}
