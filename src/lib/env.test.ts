import assert from "node:assert/strict";
import test from "node:test";

import {
  ConfigError,
  adminCredentialsFromEnv,
  assertProductionConfig,
  productionConfigProblems,
  requireSecret,
} from "@/lib/env";

const fort = (lettre: string) => lettre.repeat(40);

const prodOk: NodeJS.ProcessEnv = {
  NODE_ENV: "production",
  ADMIN_SECRET: fort("a"),
  AI_SESSION_SECRET: fort("b"),
  ACCOUNT_SESSION_SECRET: fort("c"),
  ADMIN_EMAIL: "auteur@exemple.sn",
  ADMIN_PASSWORD: "un-mot-de-passe-long",
};

test("en production, un secret absent est fatal", () => {
  assert.throws(
    () => requireSecret("ADMIN_SECRET", { devValue: "x", env: { NODE_ENV: "production" } }),
    ConfigError,
  );
});

test("en production, un secret trop court est fatal", () => {
  assert.throws(
    () =>
      requireSecret("ADMIN_SECRET", {
        devValue: "x",
        env: { NODE_ENV: "production", ADMIN_SECRET: "court" },
      }),
    ConfigError,
  );
});

test("en développement, la valeur de démo est acceptée", () => {
  assert.equal(
    requireSecret("JANG_TEST_SECRET_ABSENT", { devValue: "demo", env: { NODE_ENV: "development" } }),
    "demo",
  );
});

test("aucun identifiant auteur par défaut", () => {
  assert.equal(adminCredentialsFromEnv({ NODE_ENV: "development" }), null);
  assert.equal(
    adminCredentialsFromEnv({ NODE_ENV: "production", ADMIN_EMAIL: "a@b.sn", ADMIN_PASSWORD: "court" }),
    null,
  );
  assert.deepEqual(adminCredentialsFromEnv(prodOk), {
    email: "auteur@exemple.sn",
    password: "un-mot-de-passe-long",
  });
  assert.equal(adminCredentialsFromEnv({ ...prodOk, ADMIN_DISABLED: "1" }), null);
});

test("configuration de production complète : aucun problème", () => {
  assert.deepEqual(productionConfigProblems(prodOk), []);
  assert.doesNotThrow(() => assertProductionConfig(prodOk));
});

test("secrets identiques refusés", () => {
  const problems = productionConfigProblems({ ...prodOk, AI_SESSION_SECRET: fort("a") });
  assert.ok(problems.some((problem) => problem.includes("différents")));
});

test("Gemini ou paiement sans Supabase : refus de démarrer", () => {
  const problems = productionConfigProblems({ ...prodOk, AI_PROVIDER: "gemini", GEMINI_API_KEY: "k" });
  assert.ok(problems.some((problem) => problem.includes("SUPABASE")));
  assert.ok(problems.some((problem) => problem.includes("LEGAL_NOM")));
});

test("simulation de paiement interdite en production", () => {
  const problems = productionConfigProblems({ ...prodOk, PAYMENT_PROVIDER: "simulation" });
  assert.ok(problems.some((problem) => problem.includes("simulation")));
});

test("la phase de build n'exige pas les secrets", () => {
  assert.doesNotThrow(() =>
    assertProductionConfig({ NODE_ENV: "production", NEXT_PHASE: "phase-production-build" }),
  );
  assert.throws(() => assertProductionConfig({ NODE_ENV: "production" }), ConfigError);
});
