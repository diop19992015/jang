import { GeminiProvider } from "@/lib/ai/gemini-provider";
import { DeepseekProvider } from "@/lib/ai/deepseek-provider";
import { RoutedProvider } from "@/lib/ai/routed-provider";
import { MockProvider } from "@/lib/ai/mock-provider";
import type { AiProvider, AiProviderId } from "@/lib/ai/provider";

/**
 * Sélection du fournisseur d'IA.
 *
 * `AI_PROVIDER=gemini` + `GEMINI_API_KEY` → Gemini.
 * `AI_PROVIDER_TEXTE=deepseek` + `DEEPSEEK_API_KEY` → répartition entre les deux :
 * questions simples à Gemini, questions complexes et photos à DeepSeek
 * (`AI_PHOTOS=gemini` garde les photos chez Gemini), chacun servant de secours
 * à l'autre. `AI_ROUTAGE=deepseek` envoie tout à DeepSeek (Gemini en secours).
 * Sinon (valeur absente, inconnue ou clé manquante) → démonstration locale.
 *
 * Le client Gemini est gardé en mémoire : le recréer à chaque requête
 * reconstruisait un client HTTP et perdait la connexion déjà ouverte, ce qui
 * ajoutait une poignée de main TLS avant chaque réponse. Le cache vit dans
 * `globalThis` pour survivre au rechargement à chaud en développement.
 */
const globalGemini = globalThis as {
  __jangGemini?: { signature: string; provider: GeminiProvider };
};

function geminiCache(apiKey: string, env: NodeJS.ProcessEnv): GeminiProvider {
  const signature = [apiKey, env.GEMINI_MODEL ?? "", env.GEMINI_MODEL_LITE ?? ""].join("|");
  if (globalGemini.__jangGemini?.signature !== signature) {
    globalGemini.__jangGemini = { signature, provider: new GeminiProvider(apiKey, env) };
  }
  return globalGemini.__jangGemini.provider;
}

export function resolveProvider(
  id: string | undefined = process.env.AI_PROVIDER,
  env: NodeJS.ProcessEnv = process.env,
): AiProvider {
  const normalized = (id ?? "mock").toLowerCase() as AiProviderId | string;
  if (normalized === "gemini") {
    const apiKey = env.GEMINI_API_KEY ?? "";
    const deepseekKey = env.DEEPSEEK_API_KEY ?? "";
    const texteDeepseek = (env.AI_PROVIDER_TEXTE ?? "").toLowerCase() === "deepseek";
    const gemini = apiKey ? geminiCache(apiKey, env) : null;
    if (texteDeepseek && deepseekKey) {
      return new RoutedProvider(new DeepseekProvider(deepseekKey, env), gemini, {
        photosGemini: (env.AI_PHOTOS ?? "").toLowerCase() === "gemini",
        repartition: (env.AI_ROUTAGE ?? "").toLowerCase() !== "deepseek",
      });
    }
    if (gemini) return gemini;
    avertirCleAbsente();
  }
  return new MockProvider();
}

/** Avertit une seule fois par démarrage : Gemini demandé mais clé absente. */
let averti = false;
function avertirCleAbsente() {
  if (averti) return;
  averti = true;
  console.warn(
    "[jang] AI_PROVIDER=gemini mais GEMINI_API_KEY est absente de l'environnement : " +
      "l'assistant répond en démonstration. Ajoutez la clé dans `.env.local` puis redémarrez.",
  );
}

/** Gemini est demandé mais non activé (clé manquante) ? Sert au diagnostic. */
export function geminiSansCle(env: NodeJS.ProcessEnv = process.env): boolean {
  return (
    (env.AI_PROVIDER ?? "").toLowerCase() === "gemini" && !env.GEMINI_API_KEY
  );
}

export function providerName(provider: AiProvider): string {
  return provider.id;
}
