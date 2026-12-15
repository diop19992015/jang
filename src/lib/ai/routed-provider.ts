import { AiError, toAiError } from "@/lib/ai/errors";
import type { AiProvider, AiProviderRequest } from "@/lib/ai/provider";

export interface RoutageOptions {
  /** Les photos vont d'abord à Gemini (`AI_PHOTOS=gemini`). */
  photosGemini?: boolean;
  /**
   * Répartition selon la complexité : questions simples → Gemini d'abord,
   * questions complexes → DeepSeek d'abord. Désactivée (`AI_ROUTAGE=deepseek`),
   * tout part chez DeepSeek et Gemini ne sert que de secours.
   */
  repartition?: boolean;
}

/**
 * Aiguillage entre DeepSeek et Gemini.
 *
 * Chaque question a un fournisseur principal (selon sa complexité) et l'autre
 * sert de secours, dans les deux sens : si Gemini gratuit est saturé (429),
 * la question simple déborde chez DeepSeek ; si DeepSeek tombe ou dépasse sa
 * limite de réponses simultanées, la question part chez Gemini.
 *
 * Le repli n'a lieu que si le premier fournisseur échoue AVANT d'avoir envoyé
 * le moindre mot : une réponse commencée ne peut pas être reprise ailleurs.
 */
export class RoutedProvider implements AiProvider {
  readonly id: AiProvider["id"];
  private readonly options: Required<RoutageOptions>;

  constructor(
    private readonly deepseek: AiProvider,
    private readonly gemini: AiProvider | null,
    options: RoutageOptions | boolean = {},
  ) {
    this.id = deepseek.id;
    // Ancienne signature : un booléen pour « photos chez Gemini ».
    const normalisees = typeof options === "boolean" ? { photosGemini: options } : options;
    this.options = {
      photosGemini: normalisees.photosGemini ?? false,
      repartition: normalisees.repartition ?? false,
    };
  }

  /** Ordre d'essai des fournisseurs pour cette question. */
  ordre(request: AiProviderRequest): AiProvider[] {
    const geminiDabord =
      request.images.length > 0
        ? this.options.photosGemini
        : this.options.repartition && request.complexite === "simple";
    if (!this.gemini) {
      if (request.images.length > 0 && this.options.photosGemini) {
        throw new AiError("provider", "Les photos ne sont pas disponibles pour le moment.", {
          status: 503,
        });
      }
      return [this.deepseek];
    }
    return geminiDabord ? [this.gemini, this.deepseek] : [this.deepseek, this.gemini];
  }

  async *stream(request: AiProviderRequest): AsyncIterable<string> {
    const [principal, secours] = this.ordre(request);

    let emis = false;
    try {
      for await (const chunk of principal.stream(request)) {
        if (!emis) request.onAiguillage?.({ prevu: principal.id, fournisseur: principal.id });
        emis = true;
        yield chunk;
      }
      return;
    } catch (caught) {
      const error = toAiError(caught);
      const repli =
        !emis &&
        secours !== undefined &&
        !request.signal.aborted &&
        (error.code === "overload" || error.code === "provider");
      if (!repli) throw error;
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[jang] ${principal.id} indisponible (${error.code}), repli sur ${secours.id}`);
      }
    }

    let premier = true;
    for await (const chunk of secours!.stream(request)) {
      if (premier) request.onAiguillage?.({ prevu: principal.id, fournisseur: secours!.id });
      premier = false;
      yield chunk;
    }
  }
}

/** Fournisseur qui devrait répondre à cette question (avant tout repli). */
export function fournisseurPrevu(provider: AiProvider, request: AiProviderRequest): AiProvider["id"] {
  if (!(provider instanceof RoutedProvider)) return provider.id;
  try {
    return provider.ordre(request)[0].id;
  } catch {
    return provider.id;
  }
}
