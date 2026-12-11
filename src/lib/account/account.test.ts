import assert from "node:assert/strict";
import test from "node:test";

import { AttemptLimiter } from "@/lib/admin/attempts";
import { parseIdentifiant, sendCode, verifyCode } from "@/lib/account/otp";
import { createAccountToken, verifyAccountToken } from "@/lib/account/session";

test("jeton de compte : aller-retour, falsification et expiration", () => {
  const now = Date.parse("2026-12-09T00:00:00Z");
  const { token } = createAccountToken("8b1f0c2e-0000-4000-a000-000000000001", "awa@exemple.sn", now);
  const session = verifyAccountToken(token, now + 1000);
  assert.equal(session?.userId, "8b1f0c2e-0000-4000-a000-000000000001");
  assert.equal(session?.identifiant, "awa@exemple.sn");

  const [payload, signature] = token.split(".");
  const forged = Buffer.from(JSON.stringify(["autre", "x", now * 2])).toString("base64url");
  assert.equal(verifyAccountToken(`${forged}.${signature}`, now), null);
  assert.equal(verifyAccountToken(`${payload}.${signature}x`, now), null);
  assert.equal(verifyAccountToken(token, now + 61 * 24 * 60 * 60 * 1000), null);
  assert.equal(verifyAccountToken("n'importe quoi", now), null);
});

test("identifiants : e-mail, numéro international, numéro sénégalais local", () => {
  assert.deepEqual(parseIdentifiant(" Awa@Exemple.SN "), { type: "email", valeur: "awa@exemple.sn" });
  assert.deepEqual(parseIdentifiant("+221 77 123 45 67"), { type: "phone", valeur: "+221771234567" });
  assert.deepEqual(parseIdentifiant("77 123 45 67"), { type: "phone", valeur: "+221771234567" });
  assert.deepEqual(parseIdentifiant("00221771234567"), { type: "phone", valeur: "+221771234567" });
  assert.equal(parseIdentifiant("bonjour"), null);
  assert.equal(parseIdentifiant("12"), null);
});

test("tentatives : blocage après N échecs, levée après la fenêtre", () => {
  let now = 0;
  const limiter = new AttemptLimiter(3, 1000, () => now);
  for (let index = 0; index < 3; index += 1) {
    assert.equal(limiter.allowed("ip"), true);
    limiter.fail("ip");
  }
  assert.equal(limiter.allowed("ip"), false);
  assert.equal(limiter.allowed("autre-ip"), true);
  now = 1500;
  assert.equal(limiter.allowed("ip"), true);
});

test("sans Supabase : aucun code simulé, envoi et vérification refusés", async () => {
  const avant = { url: process.env.SUPABASE_URL, pub: process.env.NEXT_PUBLIC_SUPABASE_URL };
  delete process.env.SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  try {
    const awa = parseIdentifiant("awa@exemple.sn")!;
    await assert.rejects(sendCode(awa), /indisponibles/);
    await assert.rejects(verifyCode(awa, "123456"), /indisponibles/);
  } finally {
    if (avant.url !== undefined) process.env.SUPABASE_URL = avant.url;
    if (avant.pub !== undefined) process.env.NEXT_PUBLIC_SUPABASE_URL = avant.pub;
  }
});

test("code e-mail fermé tant que AUTH_EMAIL n'est pas à 1 (SMTP requis)", async () => {
  const cles = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "AUTH_EMAIL"] as const;
  const avant = Object.fromEntries(cles.map((cle) => [cle, process.env[cle]]));
  Object.assign(process.env, {
    SUPABASE_URL: "https://projet.supabase.co",
    SUPABASE_ANON_KEY: "anon",
    SUPABASE_SERVICE_ROLE_KEY: "service",
  });
  delete process.env.AUTH_EMAIL;
  let appels = 0;
  const fetcher = (async () => {
    appels += 1;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    const awa = parseIdentifiant("awa@exemple.sn")!;
    await assert.rejects(sendCode(awa, fetcher), /e-mail n'est pas encore ouverte/);
    assert.equal(appels, 0);
    process.env.AUTH_EMAIL = "1";
    await sendCode(awa, fetcher);
    assert.equal(appels, 1);
  } finally {
    for (const cle of cles) {
      if (avant[cle] === undefined) delete process.env[cle];
      else process.env[cle] = avant[cle];
    }
  }
});
