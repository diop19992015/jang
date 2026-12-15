import { AiError, toAiError } from "@/lib/ai/errors";
import type { AiProvider, AiProviderRequest } from "@/lib/ai/provider";

/**
 * Fournisseur DeepSeek (API compatible OpenAI, appelée avec `fetch` : aucune
 * dépendance). Le modèle `deepseek-flash` lit aussi les photos (JPEG, PNG,
 * WebP). La clé vient de `DEEPSEEK_API_KEY` (serveur).
 */

const DEFAULT_URL = "https://api.deepseek.com";
const DEFAULT_MODEL = "deepseek-flash";

export class DeepseekProvider implements AiProvider {
  readonly id = "deepseek" as const;

  constructor(
    private readonly apiKey: string,
    private readonly env: NodeJS.ProcessEnv = process.env,
  ) {
    if (!apiKey) throw new Error("Clé DeepSeek absente");
  }

  private model(): string {
    return this.env.DEEPSEEK_MODEL?.trim() || DEFAULT_MODEL;
  }

  /**
   * La réflexion est active par défaut côté DeepSeek : plus juste, mais plus
   * lente à démarrer. On la coupe pour les questions simples (`low`) et on la
   * garde pour les explications, corrections et photos.
   * `DEEPSEEK_REFLEXION=off` la coupe partout.
   */
  private reflexion(request: AiProviderRequest): boolean {
    if ((this.env.DEEPSEEK_REFLEXION ?? "").toLowerCase() === "off") return false;
    return request.thinkingLevel !== "low";
  }

  async *stream(request: AiProviderRequest): AsyncIterable<string> {
    if (request.signal.aborted) return;

    const dernier = request.messages.length - 1;
    const messages = request.messages.map((m, index) =>
      index === dernier && m.role === "user" && request.images.length > 0
        ? {
            role: m.role,
            content: [
              { type: "text", text: m.content },
              ...request.images.map((image) => ({
                type: "image_url",
                image_url: { url: `data:${image.mimeType};base64,${image.data}` },
              })),
            ],
          }
        : { role: m.role, content: m.content },
    );

    const reflexion = this.reflexion(request);
    const base = (this.env.DEEPSEEK_BASE_URL?.trim() || DEFAULT_URL).replace(/\/$/, "");
    let response: Response;
    try {
      response = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model(),
          stream: true,
          stream_options: { include_usage: true },
          // La réflexion compte dans ce budget : même marge que pour Gemini.
          max_tokens: request.maxOutputTokens ?? 6000,
          thinking: { type: reflexion ? "enabled" : "disabled" },
          ...(reflexion ? { reasoning_effort: "high" } : {}),
          messages: [{ role: "system", content: request.systemInstruction }, ...messages],
        }),
        signal: request.signal,
      });
    } catch (caught) {
      if (request.signal.aborted) return;
      // Réseau coupé ou DNS : traité comme une surcharge (repli possible).
      throw toAiError({ status: 503, message: (caught as Error)?.message });
    }

    if (!response.ok) {
      // 402 : solde épuisé. Pour l'élève, c'est une indisponibilité.
      if (response.status === 402) {
        throw new AiError("overload", "L'assistant est très sollicité, réessaie dans quelques minutes.", {
          status: 503,
          providerStatus: 402,
        });
      }
      const detail = await response.text().catch(() => "");
      throw toAiError({ status: response.status, message: detail.slice(0, 300) });
    }
    if (!response.body) throw new AiError("provider", "Réponse vide.", { status: 502 });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let tronque = false;

    try {
      while (true) {
        if (request.signal.aborted) return;
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let cut: number;
        while ((cut = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, cut).trim();
          buffer = buffer.slice(cut + 1);
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (!data || data === "[DONE]") continue;

          let json: {
            choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
            usage?: { prompt_tokens?: number; completion_tokens?: number } | null;
            error?: { message?: string };
          };
          try {
            json = JSON.parse(data);
          } catch {
            continue;
          }
          if (json.error) throw toAiError({ status: 503, message: json.error.message });

          const choice = json.choices?.[0];
          const text = choice?.delta?.content;
          if (text) yield text;
          if (choice?.finish_reason === "length") tronque = true;
          if (json.usage) {
            request.onUsage?.({
              inputTokens: json.usage.prompt_tokens,
              outputTokens: json.usage.completion_tokens,
            });
          }
        }
      }
    } finally {
      reader.cancel().catch(() => undefined);
    }

    if (tronque) {
      yield "\n\n> ⚠️ La réponse est longue : demande-moi de continuer pour la suite.";
    }
  }
}
