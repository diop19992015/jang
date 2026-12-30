import assert from "node:assert/strict";
import test from "node:test";

import { POST } from "@/app/api/compte/suppression/route";
import { createAccountToken } from "@/lib/account/session";
import { supprimerCompte } from "@/lib/account/suppression";

const ID = "00000000-0000-4000-8000-0000000000aa";
const CONFIG = { url: "https://projet.supabase.co", serviceKey: "sb_factice" };

test("suppression : une vraie suppression du bon compte, répétable", async () => {
  const appels: { url: string; init?: RequestInit }[] = [];
  const repondre = (status: number) =>
    (async (url: string, init?: RequestInit) => {
      appels.push({ url, init });
      return new Response("{}", { status });
    }) as unknown as typeof fetch;

  await supprimerCompte(ID, CONFIG, repondre(200));
  assert.equal(appels[0].url, `${CONFIG.url}/auth/v1/admin/users/${ID}`);
  assert.equal(appels[0].init?.method, "DELETE");
  assert.equal(appels[0].init?.body, '{"should_soft_delete":false}');
  await supprimerCompte(ID, CONFIG, repondre(404));
  await assert.rejects(supprimerCompte(ID, CONFIG, repondre(500)));
  await assert.rejects(supprimerCompte("../autre", CONFIG, repondre(200)));
  assert.equal(appels.length, 3);
});

test("suppression refusée : non connecté, autre élève ou sans confirmation", async () => {
  const demander = async (body: unknown, connecte = true) =>
    (
      await POST(
        new Request("http://localhost/api/compte/suppression", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(connecte
              ? { cookie: `jang_compte=${createAccountToken(ID, "awa@test.local").token}` }
              : {}),
          },
          body: JSON.stringify(body),
        }),
      )
    ).status;
  assert.equal(await demander({ compteId: ID, confirmation: "SUPPRIMER" }, false), 401);
  assert.equal(await demander({ compteId: "autre", confirmation: "SUPPRIMER" }), 409);
  assert.equal(await demander({ compteId: ID, confirmation: "oui" }), 400);
});
