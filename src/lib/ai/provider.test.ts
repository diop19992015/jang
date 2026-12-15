import assert from "node:assert/strict";
import test from "node:test";

import { MockProvider } from "@/lib/ai/mock-provider";
import { resolveProvider } from "@/lib/ai";
import type { AiProviderRequest } from "@/lib/ai/provider";

function request(overrides: Partial<AiProviderRequest> = {}): AiProviderRequest {
  return {
    quality: "lite",
    systemInstruction: "instruction",
    messages: [
      {
        role: "user",
        content: "Contexte du message :\n- Mode : Poser une question\n\n---\n\nQu'est-ce qu'une dérivée ?",
      },
    ],
    images: [],
    thinkingLevel: "low",
    signal: new AbortController().signal,
    ...overrides,
  };
}

async function collect(iterable: AsyncIterable<string>): Promise<string> {
  let text = "";
  for await (const chunk of iterable) text += chunk;
  return text;
}

test("le fournisseur de démonstration répond sans réseau et marque DÉMO", async () => {
  const provider = new MockProvider(undefined, 0);
  const answer = await collect(provider.stream(request()));
  assert.ok(answer.length > 80);
  assert.ok(answer.includes("DÉMO"));
});

test("le flux de démonstration peut être interrompu", async () => {
  const controller = new AbortController();
  const provider = new MockProvider(undefined, 0);
  let received = "";

  for await (const chunk of provider.stream(request({ signal: controller.signal }))) {
    received += chunk;
    controller.abort();
  }

  assert.ok(received.length > 0);
  assert.ok(received.length < 600, "le flux doit s'arrêter après l'abandon");
});

test("sans AI_PROVIDER, le fournisseur est la démonstration", () => {
  const provider = resolveProvider(undefined, { NODE_ENV: "test" } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "mock");
});

test("AI_PROVIDER=gemini sans clé retombe sur la démonstration", () => {
  const provider = resolveProvider("gemini", { NODE_ENV: "test" } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "mock");
});

test("AI_PROVIDER=gemini avec une clé sélectionne Gemini", () => {
  const provider = resolveProvider("gemini", {
    NODE_ENV: "test",
    GEMINI_API_KEY: "clé-de-test",
  } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "gemini");
});

test("le client Gemini est réutilisé d'une requête à l'autre", () => {
  const env = {
    NODE_ENV: "test",
    GEMINI_API_KEY: "clé-de-test",
    GEMINI_MODEL: "gemini-test",
  } as NodeJS.ProcessEnv;
  assert.equal(resolveProvider("gemini", env), resolveProvider("gemini", env));
});

test("une valeur de fournisseur inconnue retombe sur la démonstration", () => {
  const provider = resolveProvider("openai", {
    NODE_ENV: "test",
    OPENAI_API_KEY: "x",
  } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "mock");
});

test("AI_PROVIDER_TEXTE=deepseek aiguille le texte vers DeepSeek", () => {
  const provider = resolveProvider("gemini", {
    NODE_ENV: "test",
    GEMINI_API_KEY: "g",
    DEEPSEEK_API_KEY: "d",
    AI_PROVIDER_TEXTE: "deepseek",
  } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "deepseek");
});

test("sans clé DeepSeek, on reste sur Gemini", () => {
  const provider = resolveProvider("gemini", {
    NODE_ENV: "test",
    GEMINI_API_KEY: "g",
    AI_PROVIDER_TEXTE: "deepseek",
  } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "gemini");
});

test("le routeur aiguille les photos et se replie si DeepSeek tombe", async () => {
  const { RoutedProvider } = await import("@/lib/ai/routed-provider");
  const { AiError } = await import("@/lib/ai/errors");
  const faux = (id: "gemini" | "deepseek", sortie: string | Error) => ({
    id,
    async *stream() {
      if (sortie instanceof Error) throw sortie;
      yield sortie;
    },
  });
  const panne = new AiError("overload", "x", { status: 503 });

  const photo = new RoutedProvider(faux("deepseek", "texte"), faux("gemini", "photo"), true);
  const image = { mimeType: "image/png" as const, data: "AA" };
  assert.equal(await collect(photo.stream(request({ images: [image] }))), "photo");
  assert.equal(await collect(photo.stream(request())), "texte");

  const repli = new RoutedProvider(faux("deepseek", panne), faux("gemini", "secours"));
  assert.equal(await collect(repli.stream(request())), "secours");

  const defaut = new RoutedProvider(faux("deepseek", "texte"), faux("gemini", "photo"));
  assert.equal(await collect(defaut.stream(request({ images: [image] }))), "texte");
  const photoPanne = new RoutedProvider(faux("deepseek", panne), faux("gemini", "photo"));
  assert.equal(await collect(photoPanne.stream(request({ images: [image] }))), "photo");

  const sans = new RoutedProvider(faux("deepseek", panne), null);
  await assert.rejects(collect(sans.stream(request())));
});

test("la répartition envoie le simple à Gemini, le complexe à DeepSeek, avec débordement", async () => {
  const { RoutedProvider } = await import("@/lib/ai/routed-provider");
  const { AiError } = await import("@/lib/ai/errors");
  const faux = (id: "gemini" | "deepseek", sortie: string | Error) => ({
    id,
    async *stream() {
      if (sortie instanceof Error) throw sortie;
      yield sortie;
    },
  });
  const sature = new AiError("overload", "x", { status: 503, providerStatus: 429 });
  const options = { repartition: true };

  const routeur = new RoutedProvider(faux("deepseek", "ds"), faux("gemini", "gm"), options);
  assert.equal(await collect(routeur.stream(request({ complexite: "simple" }))), "gm");
  assert.equal(await collect(routeur.stream(request({ complexite: "complexe" }))), "ds");
  // Sans indication : comportement d'avant (DeepSeek).
  assert.equal(await collect(routeur.stream(request())), "ds");

  // Gemini gratuit saturé : la question simple déborde chez DeepSeek.
  const aiguillages: unknown[] = [];
  const geminiSature = new RoutedProvider(faux("deepseek", "ds"), faux("gemini", sature), options);
  const texte = await collect(
    geminiSature.stream(
      request({ complexite: "simple", onAiguillage: (a) => aiguillages.push(a) }),
    ),
  );
  assert.equal(texte, "ds");
  assert.deepEqual(aiguillages, [{ prevu: "gemini", fournisseur: "deepseek" }]);

  // DeepSeek saturé : la question complexe part chez Gemini.
  const deepseekSature = new RoutedProvider(faux("deepseek", sature), faux("gemini", "gm"), options);
  assert.equal(await collect(deepseekSature.stream(request({ complexite: "complexe" }))), "gm");

  // Répartition coupée (AI_ROUTAGE=deepseek) : tout chez DeepSeek.
  const toutDeepseek = new RoutedProvider(faux("deepseek", "ds"), faux("gemini", "gm"), {
    repartition: false,
  });
  assert.equal(await collect(toutDeepseek.stream(request({ complexite: "simple" }))), "ds");
});

test("AI_ROUTAGE=deepseek garde DeepSeek comme fournisseur principal", () => {
  const provider = resolveProvider("gemini", {
    NODE_ENV: "test",
    GEMINI_API_KEY: "g",
    DEEPSEEK_API_KEY: "d",
    AI_PROVIDER_TEXTE: "deepseek",
    AI_ROUTAGE: "deepseek",
  } as NodeJS.ProcessEnv);
  assert.equal(provider.id, "deepseek");
});
