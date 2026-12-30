import assert from "node:assert/strict";
import test from "node:test";

import { MemoryStore } from "@/lib/server/store";
import { instantaneVide, lireFil, lireInstantane, lireSeries } from "@/lib/supervision/donnees";
import { evaluer, type Contexte } from "@/lib/supervision/etat";

const contexte = (overrides: Partial<Contexte> = {}): Contexte => ({
  base: { ok: true, latenceMs: 80, memoire: false },
  geminiConfigure: true,
  deepseekConfigure: true,
  paiement: "wave",
  geminiParMinute: 15,
  ...overrides,
});

test("le JSON SQL est lu en camelCase, avec des zéros par défaut", () => {
  const instantane = lireInstantane({
    ia: { minute: "4", premier_mot_ms: "812.6", gemini_15: 9 },
    presence: { essai: 3, premium: 1 },
    paiements: { revenus_jour: 2500 },
    premium_actifs: 7,
    erreurs_top: [{ chemin: "/api/x", nombre: 2, dernier: "2026-12-15T10:00:00Z" }],
  });
  assert.equal(instantane.ia.minute, 4);
  assert.equal(instantane.ia.premierMotMs, 813);
  assert.equal(instantane.presence.gratuit, 0);
  assert.equal(instantane.paiements.revenusJour, 2500);
  assert.equal(instantane.premiumActifs, 7);
  assert.equal(instantane.erreursTop[0].chemin, "/api/x");
  assert.equal(instantaneVide().ia.premierMotMs, null);
  assert.equal(lireSeries([{ jour: "2026-12-15", actifs: "12" }])[0].actifs, 12);
  const fil = lireFil([
    { type: "paiement", quand: "2026-12-15T10:00:00Z", detail: "mensuel · 2000 XOF", niveau: "paye" },
    { type: "inconnu", quand: "2026-12-15T10:00:00Z" },
    { type: "erreur_ia", quand: "pas une date" },
  ]);
  assert.equal(fil.length, 1);
});

test("tout va bien : aucune alerte", () => {
  const { services, alertes } = evaluer(instantaneVide(), contexte());
  assert.deepEqual(alertes, []);
  assert.ok(services.every((s) => s.niveau === "ok"));
});

test("base injoignable, fournisseur en panne et paiements bloqués déclenchent des alertes", () => {
  const instantane = lireInstantane({
    ia: { deepseek_15: 10, deepseek_erreurs_15: 8 },
    paiements: { bloques: 2 },
    erreurs: { heure: 12, jour: 30 },
  });
  const { services, alertes } = evaluer(instantane, contexte({ base: { ok: false, latenceMs: null, memoire: false } }));
  const niveau = (id: string) => services.find((s) => s.id === id)?.niveau;
  assert.equal(niveau("base"), "critique");
  assert.equal(niveau("deepseek"), "critique");
  assert.equal(niveau("paiements"), "attention");
  assert.equal(niveau("serveur"), "critique");
  assert.equal(alertes[0].niveau, "critique", "les alertes critiques passent en premier");
  assert.ok(alertes.some((a) => a.message.includes("DeepSeek")));
});

test("la carte des paiements nomme le moyen configuré, sans en supposer un", () => {
  const nom = (paiement: Contexte["paiement"]) =>
    evaluer(instantaneVide(), contexte({ paiement })).services.find((s) => s.id === "paiements")?.nom;
  assert.equal(nom("wave"), "Paiements Wave");
  assert.equal(nom("paydunya"), "Paiements PayDunya");
  assert.equal(nom(null), "Paiements");
  assert.equal(nom("simulation"), "Paiements");
});

test("Gemini proche de sa limite par minute : alerte palier payant", () => {
  const instantane = lireInstantane({ ia: { gemini_15: 15 * 13 } });
  const { alertes } = evaluer(instantane, contexte());
  const alerte = alertes.find((a) => a.message.includes("palier payant"));
  assert.ok(alerte);
  assert.equal(alerte.niveau, "critique");
});

test("la supervision en mémoire compte présence, actifs, appels et erreurs", async () => {
  const horloge = Date.parse("2026-12-15T12:00:00.000Z");
  const store = new MemoryStore(() => horloge);
  await store.ping("a:1", "essai");
  await store.ping("u:2", "premium");
  await store.recordAiCall({
    prevu: "gemini",
    fournisseur: "gemini",
    mode: "question",
    complexite: "simple",
    statut: 503,
    code: "overload",
    dureeMs: 1000,
    premierMotMs: null,
    jetonsEntree: null,
    jetonsSortie: null,
  });
  await store.recordServerError({
    chemin: "/api/compte",
    methode: "GET",
    typeRoute: "route",
    message: "boom",
    digest: null,
  });

  const instantane = await store.supervisionInstantane(180);
  assert.equal(instantane.presence.essai, 1);
  assert.equal(instantane.presence.premium, 1);
  assert.equal(instantane.actifs.jour, 2);
  assert.equal(instantane.ia.minute, 1);
  assert.equal(instantane.ia.geminiErreurs15, 1);
  assert.equal(instantane.erreurs.heure, 1);
  assert.equal(instantane.erreursTop[0].chemin, "/api/compte");

  const series = await store.supervisionSeries(30);
  assert.equal(series.length, 30);
  assert.equal(series.at(-1)?.jour, "2026-12-15");
  assert.equal(series.at(-1)?.actifs, 2);
  assert.equal(series.at(-1)?.erreurs, 1);

  const fil = await store.supervisionFil(10);
  assert.deepEqual(
    fil.map((e) => e.type).sort(),
    ["erreur_ia", "erreur_serveur"],
  );
});

test("une erreur serveur captée par instrumentation est enregistrée sans les paramètres d'URL", async () => {
  const { MemoryStore: Memoire, setStoreForTests } = await import("@/lib/server/store");
  const { onRequestError } = await import("@/instrumentation");
  const store = new Memoire();
  setStoreForTests(store);
  const avant = process.env.NEXT_RUNTIME;
  process.env.NEXT_RUNTIME = "nodejs";
  try {
    await onRequestError(new Error("échec de lecture"), { path: "/compte?email=eleve@exemple.sn", method: "GET" }, {
      routeType: "render",
    });
    // Redirection interne de Next : ignorée.
    await onRequestError(Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;replace;/" }), {
      path: "/x",
      method: "GET",
    }, { routeType: "render" });
  } finally {
    process.env.NEXT_RUNTIME = avant;
    setStoreForTests(undefined);
  }
  const [evenement, ...reste] = await store.supervisionFil(10);
  assert.equal(reste.length, 0);
  assert.equal(evenement.type, "erreur_serveur");
  assert.ok(evenement.detail.startsWith("GET /compte · échec de lecture"));
  assert.ok(!evenement.detail.includes("email"));
});

test("latence de la base : un pic réseau isolé ne fait pas passer la base en « lente »", async () => {
  const { latenceLissee } = await import("@/lib/supervision/capture");
  for (const mesure of [240, 245, 238]) latenceLissee(mesure);
  assert.ok(latenceLissee(620) < 500, "un pic seul reste lissé");
  latenceLissee(650);
  assert.ok(latenceLissee(700) >= 500, "une lenteur qui dure finit par se voir");
});
