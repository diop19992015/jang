import { AiError, toAiError } from "@/lib/ai/errors";
import type { AiProvider, AiProviderRequest } from "@/lib/ai/provider";

/**
 * Aiguillage entre deux fournisseurs : tout va au fournisseur principal
 * (DeepSeek, qui lit aussi les photos) et Gemini sert de secours. Avec
 * `photosAuSecours`, les photos vont directement à Gemini.
 *
 * Le repli n'a lieu que si le premier fournisseur échoue AVANT d'avoir envoyé
 * le moindre mot : une réponse commencée ne peut pas être reprise ailleurs.
 */
export class RoutedProvider implements AiProvider {
  readonly id: AiProvider["id"];

  constructor(
    private readonly texte: AiProvider,
    private readonly secours: AiProvider | null,
    private readonly photosAuSecours = false,
  ) {
    this.id = texte.id;
  }

  async *stream(request: AiProviderRequest): AsyncIterable<string> {
    if (request.images.length > 0 && this.photosAuSecours) {
      if (!this.secours) {
        throw new AiError("provider", "Les photos ne sont pas disponibles pour le moment.", {
          status: 503,
        });
      }
      yield* this.secours.stream(request);
      return;
    }

    let emis = false;
    try {
      for await (const chunk of this.texte.stream(request)) {
        emis = true;
        yield chunk;
      }
      return;
    } catch (caught) {
      const error = toAiError(caught);
      const repli =
        !emis &&
        this.secours !== null &&
        !request.signal.aborted &&
        (error.code === "overload" || error.code === "provider");
      if (!repli) throw error;
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[jang] ${this.texte.id} indisponible (${error.code}), repli sur le secours`);
      }
    }
    yield* this.secours!.stream(request);
  }
}
