import assert from "node:assert/strict";
import { describe, it } from "node:test";
import vm from "node:vm";

import { NextRequest } from "next/server";

import { proxy } from "@/proxy";

function avecEnv<T>(nodeEnv: string, fn: () => T): T {
  const env = process.env as Record<string, string | undefined>;
  const avant = env.NODE_ENV;
  env.NODE_ENV = nodeEnv;
  try {
    return fn();
  } finally {
    env.NODE_ENV = avant;
  }
}

describe("proxy : service worker en développement", () => {
  it("sert le nettoyeur à la place de public/sw.js", async () => {
    const reponse = avecEnv("development", () =>
      proxy(new NextRequest("http://localhost:3000/sw.js")),
    );
    assert.equal(reponse.status, 200);
    assert.match(reponse.headers.get("content-type") ?? "", /javascript/);
    assert.match(reponse.headers.get("cache-control") ?? "", /no-store/);
    const script = await reponse.text();
    assert.ok(!script.includes('"fetch"'), "le nettoyeur n'intercepte aucune requête");
  });

  it("laisse passer le vrai service worker en production", () => {
    const reponse = avecEnv("production", () =>
      proxy(new NextRequest("http://localhost:3000/sw.js")),
    );
    assert.equal(reponse.headers.get("x-middleware-next"), "1");
  });

  it("vide les caches, se désinstalle et recharge les onglets une fois", async () => {
    const reponse = avecEnv("development", () =>
      proxy(new NextRequest("http://localhost:3000/sw.js")),
    );
    const script = await reponse.text();

    const caches = new Set(["jang-pages-v3", "jang-static-v3"]);
    const ecouteurs: Record<string, (event: unknown) => void> = {};
    const navigations: string[] = [];
    let desinstalle = false;
    let attente: Promise<unknown> = Promise.resolve();

    const self = {
      addEventListener: (type: string, fn: (event: unknown) => void) => {
        ecouteurs[type] = fn;
      },
      skipWaiting: () => Promise.resolve(),
      registration: {
        unregister: async () => {
          desinstalle = true;
          return true;
        },
      },
      clients: {
        matchAll: async () => [
          { url: "http://localhost:3000/cours", navigate: async (url: string) => navigations.push(url) },
        ],
      },
    };
    vm.runInNewContext(script, {
      self,
      caches: {
        keys: async () => [...caches],
        delete: async (cle: string) => caches.delete(cle),
      },
    });

    assert.deepEqual(Object.keys(ecouteurs).sort(), ["activate", "install"]);
    ecouteurs.activate({ waitUntil: (p: Promise<unknown>) => (attente = p) });
    await attente;

    assert.equal(caches.size, 0);
    assert.ok(desinstalle);
    assert.deepEqual(navigations, ["http://localhost:3000/cours"]);
  });

  it("garde la protection de l'espace administrateur", () => {
    const reponse = avecEnv("development", () =>
      proxy(new NextRequest("http://localhost:3000/admin/contenu")),
    );
    assert.equal(reponse.status, 307);
    assert.match(reponse.headers.get("location") ?? "", /\/admin\/login/);
  });
});
