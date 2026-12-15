import assert from "node:assert/strict";
import test from "node:test";

import { agregerAppels, calculerPics, MemoryStore, type AiAppel } from "@/lib/server/store";
import {
  calculerSuivi,
  debutHeures,
  debutJours,
  minuitPacifique,
  niveauDe,
  seuilsDepuisEnv,
} from "@/lib/suivi/indicateurs";

const appel = (overrides: Partial<AiAppel> = {}): AiAppel => ({
  prevu: "gemini",
  fournisseur: "gemini",
  mode: "question",
  complexite: "simple",
  statut: 200,
  code: null,
  dureeMs: 6000,
  premierMotMs: 800,
  jetonsEntree: 1000,
  jetonsSortie: 300,
  ...overrides,
});

test("minuit heure du Pacifique tombe à 8 h UTC en hiver", () => {
  const minuit = minuitPacifique(new Date("2026-12-15T14:23:10.500Z"));
  assert.equal(minuit.toISOString(), "2026-12-15T08:00:00.000Z");
  const avant = minuitPacifique(new Date("2026-12-15T05:00:00.000Z"));
  assert.equal(avant.toISOString(), "2026-12-14T08:00:00.000Z");
});

test("les jauges changent de niveau à 60 % puis 85 %", () => {
  assert.equal(niveauDe(0.3), "ok");
  assert.equal(niveauDe(0.6), "attention");
  assert.equal(niveauDe(0.9), "critique");
});

test("les limites se règlent par l'environnement, avec les valeurs gratuites par défaut", () => {
  assert.deepEqual(seuilsDepuisEnv({} as NodeJS.ProcessEnv), {
    geminiParMinute: 15,
    geminiParJour: 1000,
    deepseekSimultanes: 2500,
  });
  assert.equal(
    seuilsDepuisEnv({ GEMINI_LIMITE_JOUR: "10000" } as unknown as NodeJS.ProcessEnv).geminiParJour,
    10000,
  );
});

test("le suivi compte connectés, refus de Gemini et recommande le palier payant", async () => {
  let horloge = Date.parse("2026-12-15T14:00:00.000Z");
  const store = new MemoryStore(() => horloge);

  // 12 questions simples à Gemini dans la même minute (limite : 15/min).
  for (let i = 0; i < 12; i += 1) await store.recordAiCall(appel());
  // 2 questions simples refusées par Gemini, servies par DeepSeek.
  await store.recordAiCall(appel({ fournisseur: "deepseek" }));
  await store.recordAiCall(appel({ fournisseur: "deepseek" }));
  // 1 correction chez DeepSeek, en erreur.
  await store.recordAiCall(
    appel({ prevu: "deepseek", fournisseur: "deepseek", complexite: "complexe", statut: 503, code: "overload" }),
  );

  await store.ping("a:1", "essai");
  await store.ping("u:2", "premium");
  horloge += 10 * 60 * 1000;
  await store.ping("u:3", "gratuit");

  const maintenant = new Date(horloge);
  const suivi = calculerSuivi({
    maintenant,
    seuils: seuilsDepuisEnv({} as NodeJS.ProcessEnv),
    presence: await store.presence(180),
    minutes: await store.aiStats(new Date(horloge - 60 * 60 * 1000), "minute"),
    heures: await store.aiStats(debutHeures(maintenant), "hour"),
    jours: await store.aiStats(debutJours(maintenant), "day"),
    pics: await store.aiPics(new Date(horloge - 24 * 60 * 60 * 1000)),
  });

  assert.equal(suivi.connectes, 1, "seul l'élève vu il y a moins de 3 min est connecté");
  assert.equal(suivi.aujourdhui, 3);
  assert.equal(suivi.derniereHeure.appels, 15);
  assert.equal(suivi.jour.refusGemini, 2);
  assert.equal(suivi.jour.erreurs, 1);
  assert.equal(suivi.jauges[0].valeur, 12, "Gemini depuis minuit Pacifique (8 h UTC)");
  assert.equal(suivi.jauges[1].valeur, 12);
  assert.equal(suivi.jauges[1].niveau, "attention");
  assert.ok(suivi.passagePayant.length >= 2);
  assert.equal(suivi.heures.length, 24);
  assert.equal(suivi.heures.at(-1)?.gemini, 12);
  assert.equal(suivi.jours.at(-1)?.deepseek, 3);
});

test("les pics se calculent minute par minute", () => {
  const debut = Date.parse("2026-12-15T10:00:00.000Z");
  const lignes = agregerAppels(
    [
      { ...appel({ fournisseur: "deepseek", dureeMs: 30_000 }), creeLe: debut },
      { ...appel({ fournisseur: "deepseek", dureeMs: 30_000 }), creeLe: debut + 1000 },
      { ...appel({ fournisseur: "deepseek", dureeMs: 30_000 }), creeLe: debut + 120_000 },
    ],
    new Date(debut - 1),
    "minute",
  );
  const [pic] = calculerPics(lignes);
  assert.equal(pic.appelsMinuteMax, 2);
  assert.equal(pic.simultanesMax, 1);
});
