import assert from "node:assert/strict";
import test from "node:test";

import { InFlightGuard, quotaEntries } from "@/lib/ai/quota";
import { droitsPour } from "@/lib/billing/plans";
import { MemoryStore } from "@/lib/server/store";

const now = new Date("2026-12-09T10:00:00Z");

test("compte connecté : compteurs jour + mois rattachés au compte", () => {
  const entries = quotaEntries({
    droits: droitsPour("gratuit", {}),
    userId: "u1",
    deviceId: "d1",
    ipHash: "ip",
    now,
  });
  assert.deepEqual(
    entries.map((entry) => entry.cle),
    ["u:u1:j:2026-12-09", "u:u1:m:2026-12"],
  );
});

test("Premium : compteurs jour et mois avec plafond d'usage raisonnable", () => {
  const entries = quotaEntries({
    droits: droitsPour("premium", {}),
    userId: "u1",
    deviceId: "d1",
    ipHash: null,
    now,
  });
  assert.deepEqual(
    entries.map((e) => [e.cle, e.limite]),
    [
      ["u:u1:j:2026-12-09", 30],
      ["u:u1:m:2026-12", 600],
    ],
  );
});

test("sans compte (comptes fermés) : appareil + IP, pour ne pas contourner en effaçant le cookie", () => {
  const entries = quotaEntries({
    droits: droitsPour("essai", {}),
    userId: null,
    deviceId: "d1",
    ipHash: "abc",
    now,
  });
  assert.deepEqual(
    entries.map((entry) => entry.cle),
    ["a:d1:j:2026-12-09", "a:d1:m:2026-12", "ip:abc:j:2026-12-09"],
  );
});

test("nouveau cookie, même IP : le plafond IP bloque quand même", async () => {
  const store = new MemoryStore();
  const droits = droitsPour("essai", { AI_ESSAI_JOUR: "100", AI_ESSAI_MOIS: "100" });
  let bloque = false;
  for (let index = 0; index < 50; index += 1) {
    const result = await store.consumeQuota(
      quotaEntries({ droits, userId: null, deviceId: `appareil-${index}`, ipHash: "meme-ip", now }),
      1,
    );
    if (!result.ok) {
      bloque = true;
      assert.equal(index, 40);
      break;
    }
  }
  assert.ok(bloque);
});

test("le quota refuse sans rien consommer si un compteur est plein", async () => {
  const store = new MemoryStore();
  const entries = [
    { cle: "j", limite: 5, expireLe: "2026-12-11" },
    { cle: "m", limite: 2, expireLe: "2027-01-02" },
  ];
  assert.deepEqual(await store.consumeQuota(entries, 1), { ok: true, restant: 1 });
  assert.deepEqual(await store.consumeQuota(entries, 1), { ok: true, restant: 0 });
  assert.deepEqual(await store.consumeQuota(entries, 1), { ok: false, restant: 0 });
  // Le compteur journalier n'a pas bougé lors du refus.
  assert.equal(await store.peekQuota([entries[0]]), 3);
});

test("une photo (coût 3) est refusée s'il reste 2 messages", async () => {
  const store = new MemoryStore();
  const entries = [{ cle: "j", limite: 2, expireLe: "2026-12-11" }];
  assert.equal((await store.consumeQuota(entries, 3)).ok, false);
  assert.equal((await store.consumeQuota(entries, 1)).ok, true);
});

test("une seule réponse en cours par élève", () => {
  const guard = new InFlightGuard();
  assert.equal(guard.begin("a"), true);
  assert.equal(guard.begin("a"), false);
  assert.equal(guard.begin("b"), true);
  guard.end("a");
  assert.equal(guard.begin("a"), true);
});
