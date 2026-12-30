import assert from "node:assert/strict";
import test from "node:test";

import {
  challengePkce,
  cookieOauth,
  creerPkce,
  echangerCode,
  fournisseursActifs,
  lireCookieOauth,
  origine,
  pageRetour,
  urlAutorisation,
  viderCacheFournisseurs,
} from "@/lib/account/oauth";
import { boutonsConnexion, detecterPlateforme } from "@/lib/account/plateforme";

const SUPABASE = {
  SUPABASE_URL: "https://projet.supabase.co",
  SUPABASE_ANON_KEY: "cle-anonyme",
  SUPABASE_SERVICE_ROLE_KEY: "cle-service",
};

/** Exécute `fn` avec ces variables d'environnement, puis les restaure. */
async function avecEnv<T>(vars: Record<string, string | undefined>, fn: () => Promise<T> | T): Promise<T> {
  const avant = Object.fromEntries(Object.keys(vars).map((cle) => [cle, process.env[cle]]));
  Object.assign(process.env, vars);
  for (const [cle, valeur] of Object.entries(vars)) if (valeur === undefined) delete process.env[cle];
  try {
    return await fn();
  } finally {
    for (const [cle, valeur] of Object.entries(avant)) {
      if (valeur === undefined) delete process.env[cle];
      else process.env[cle] = valeur;
    }
  }
}

test("plateforme : Google sur Android, Apple sur iPhone et iPad, les deux ailleurs", () => {
  const android = "Mozilla/5.0 (Linux; Android 14; SM-A145F) AppleWebKit/537.36 Chrome/131.0 Mobile";
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";
  const ipad = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.1 Safari/605.1.15";
  assert.equal(detecterPlateforme(android), "android");
  assert.equal(detecterPlateforme(iphone), "ios");
  assert.equal(detecterPlateforme(ipad, 5), "ios");
  assert.equal(detecterPlateforme(ipad, 0), "autre");
  assert.equal(detecterPlateforme("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0"), "autre");

  const tous = ["google", "apple"] as const;
  assert.deepEqual(boutonsConnexion("android", tous), ["google", "apple"]);
  assert.deepEqual(boutonsConnexion("ios", tous), ["apple", "google"]);
  assert.deepEqual(boutonsConnexion("autre", tous), ["google", "apple"]);
  // Apple non activé dans Supabase : l'iPhone garde Google.
  assert.deepEqual(boutonsConnexion("ios", ["google"]), ["google"]);
  assert.deepEqual(boutonsConnexion("android", ["apple"]), ["apple"]);
  assert.deepEqual(boutonsConnexion("ios", []), []);
});

test("PKCE : vérificateur conforme et empreinte SHA-256 (exemple de la RFC 7636)", () => {
  const { verifier, challenge } = creerPkce();
  assert.match(verifier, /^[\w-]{64}$/);
  assert.equal(challenge, challengePkce(verifier));
  assert.equal(
    challengePkce("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"),
    "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM",
  );
});

test("cookie temporaire : aller-retour et valeurs refusées", () => {
  const { verifier } = creerPkce();
  assert.deepEqual(lireCookieOauth(cookieOauth("apple", verifier)), { fournisseur: "apple", verifier });
  assert.equal(lireCookieOauth(null), null);
  assert.equal(lireCookieOauth(`facebook.${verifier}`), null);
  assert.equal(lireCookieOauth("google.trop-court"), null);
  assert.equal(lireCookieOauth(verifier), null);
});

test("autorisation : adresse Supabase avec PKCE et adresse de retour", () => {
  const url = new URL(
    urlAutorisation("google", "https://jang.sn/api/compte/oauth/retour", "empreinte", SUPABASE),
  );
  assert.equal(url.origin + url.pathname, "https://projet.supabase.co/auth/v1/authorize");
  assert.equal(url.searchParams.get("provider"), "google");
  assert.equal(url.searchParams.get("redirect_to"), "https://jang.sn/api/compte/oauth/retour");
  assert.equal(url.searchParams.get("code_challenge"), "empreinte");
  assert.equal(url.searchParams.get("code_challenge_method"), "s256");
});

test("échange du code : utilisateur Supabase, refus et réponse incomplète", async () => {
  await avecEnv(SUPABASE, async () => {
    let appel: { url: string; init?: RequestInit } | null = null;
    const ok = (async (url: string, init?: RequestInit) => {
      appel = { url, init };
      return Response.json({ user: { id: "u-1", email: "awa@gmail.com" } });
    }) as unknown as typeof fetch;

    assert.deepEqual(await echangerCode("code-1", "verif", ok), {
      userId: "u-1",
      identifiant: "awa@gmail.com",
    });
    assert.equal(appel!.url, "https://projet.supabase.co/auth/v1/token?grant_type=pkce");
    assert.deepEqual(JSON.parse(String(appel!.init?.body)), { auth_code: "code-1", code_verifier: "verif" });

    const refus = (async () => new Response("{}", { status: 400 })) as unknown as typeof fetch;
    await assert.rejects(echangerCode("code-1", "verif", refus), /refusée/);

    const vide = (async () => Response.json({ user: {} })) as unknown as typeof fetch;
    await assert.rejects(echangerCode("code-1", "verif", vide), /inattendue/);
  });
});

test("fournisseurs activés : lus dans les réglages Supabase, aucun sans Supabase", async () => {
  await avecEnv(SUPABASE, async () => {
    viderCacheFournisseurs();
    const reglages = (async () =>
      Response.json({ external: { google: true, apple: false, github: true } })) as unknown as typeof fetch;
    assert.deepEqual(await fournisseursActifs(reglages, 0), ["google"]);

    viderCacheFournisseurs();
    const panne = (async () => {
      throw new Error("réseau");
    }) as unknown as typeof fetch;
    assert.deepEqual(await fournisseursActifs(panne, 0), []);
  });

  // Aucune simulation, même en développement : pas de Supabase, pas de bouton.
  await avecEnv(
    { SUPABASE_URL: undefined, NEXT_PUBLIC_SUPABASE_URL: undefined, NODE_ENV: "development" },
    async () => {
      viderCacheFournisseurs();
      assert.deepEqual(await fournisseursActifs(), []);
    },
  );
});

test("origine publique : APP_URL, sinon en-têtes du proxy, sinon la requête", async () => {
  await avecEnv({ APP_URL: undefined }, () => {
    const tunnel = new Request("http://localhost:3101/api/compte/oauth/google", {
      headers: { host: "localhost:3101", "x-forwarded-host": "abc.trycloudflare.com", "x-forwarded-proto": "https" },
    });
    assert.equal(origine(tunnel), "https://abc.trycloudflare.com");
    assert.equal(origine(new Request("http://localhost:3101/x")), "http://localhost:3101");
  });
  await avecEnv({ APP_URL: "https://jang.sn/", NODE_ENV: "production" }, () => {
    assert.equal(origine(new Request("http://localhost:3101/x")), "https://jang.sn");
  });
  // En développement, l'adresse réellement utilisée l'emporte sur APP_URL.
  await avecEnv({ APP_URL: "https://jang.sn/", NODE_ENV: "development" }, () => {
    assert.equal(origine(new Request("http://localhost:3101/x")), "http://localhost:3101");
  });
});

test("page de retour : liste fermée, jamais une adresse reçue", () => {
  assert.equal(pageRetour("commencer"), "/commencer");
  assert.equal(pageRetour("compte"), "/compte");
  assert.equal(pageRetour(null), "/compte");
  assert.equal(pageRetour("https://exemple.com"), "/compte");
  assert.equal(pageRetour("//exemple.com"), "/compte");
});
