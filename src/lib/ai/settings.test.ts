import assert from "node:assert/strict";
import test from "node:test";

import { selectProfile } from "@/lib/ai/settings";

test("une question courte utilise le modèle économique et une réflexion basse", () => {
  const profile = selectProfile({ mode: "question", messageLength: 40, hasImages: false });
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "low");
  assert.ok(profile.maxOutputTokens >= 3000);
});

test("une question longue garde le modèle économique avec plus de réflexion", () => {
  const profile = selectProfile({ mode: "question", messageLength: 600, hasImages: false });
  // Le modèle complet est trop lent sur le forfait gratuit : une question
  // longue monte la réflexion, pas de modèle.
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "medium");
  assert.ok(profile.maxOutputTokens >= 6000);
});

test("une correction écrite reste rapide sans sacrifier la justesse", () => {
  const profile = selectProfile({ mode: "correction", messageLength: 80, hasImages: false });
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "medium");
  // Le budget couvre la réflexion et la réponse : une correction ne doit plus
  // s'arrêter en pleine phrase.
  assert.ok(profile.maxOutputTokens >= 8000);
});

test("un simple indice sur un texte reste encore plus rapide", () => {
  const profile = selectProfile({
    mode: "correction",
    messageLength: 80,
    hasImages: false,
    hintOnly: true,
  });
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "low");
});

test("une photo déclenche le modèle complet et une réflexion haute", () => {
  const profile = selectProfile({ mode: "question", messageLength: 20, hasImages: true });
  assert.equal(profile.quality, "full");
  assert.equal(profile.thinkingLevel, "high");
  assert.ok(profile.maxOutputTokens >= 16000);
});

test("un simple indice réduit la réflexion sans changer de modèle", () => {
  const profile = selectProfile({
    mode: "correction",
    messageLength: 80,
    hasImages: true,
    hintOnly: true,
  });
  assert.equal(profile.quality, "full");
  assert.equal(profile.thinkingLevel, "medium");
});

test("expliquer un chapitre privilégie la vitesse sans perdre le contexte", () => {
  const profile = selectProfile({ mode: "expliquer", messageLength: 20, hasImages: false });
  // Le modèle complet est trop lent sur le forfait gratuit : l'explication
  // part directement sur le modèle économique, avec l'extrait de cours.
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "low");
  assert.ok(profile.maxOutputTokens >= 6000);
});

test("l'interrogation reste économique", () => {
  const profile = selectProfile({ mode: "interroger", messageLength: 20, hasImages: false });
  assert.equal(profile.quality, "lite");
  assert.equal(profile.thinkingLevel, "low");
});

test("répartition : les questions simples vont à Gemini, le raisonnement à DeepSeek", () => {
  const simple = (message: string, mode: "question" | "expliquer" | "interroger" = "question") =>
    selectProfile({ mode, messageLength: message.length, hasImages: false, message }).complexite;

  assert.equal(simple("C'est quoi une dérivée ?"), "simple");
  assert.equal(simple("Qui a écrit Une si longue lettre ?"), "simple");
  assert.equal(simple("Explique-moi ce chapitre", "expliquer"), "simple");
  assert.equal(simple("Interroge-moi", "interroger"), "simple");

  assert.equal(simple("Résous l'équation 2x + 3 = 7"), "complexe");
  assert.equal(simple("Démontre que la suite est croissante"), "complexe");
  assert.equal(simple("Justifie ta réponse"), "complexe");
  assert.equal(simple("Combien font 12 × 7 ?"), "complexe");
  assert.equal(simple("x".repeat(400)), "complexe");
});

test("répartition : correction et photos vont à DeepSeek, un simple indice à Gemini", () => {
  const base = { messageLength: 40, message: "mon exercice" };
  assert.equal(
    selectProfile({ ...base, mode: "correction", hasImages: false }).complexite,
    "complexe",
  );
  assert.equal(
    selectProfile({ ...base, mode: "correction", hasImages: false, hintOnly: true }).complexite,
    "simple",
  );
  assert.equal(
    selectProfile({ ...base, mode: "question", hasImages: true }).complexite,
    "complexe",
  );
});
