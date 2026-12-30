import assert from "node:assert/strict";
import test from "node:test";

import { createAdminToken, verifyAdminToken, verifyCredentials } from "@/lib/admin/token";

/** Identifiants factices, propres à ce test. */
function avecIdentifiants(email: string, password: string, fn: () => void) {
  const avant = { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, off: process.env.ADMIN_DISABLED };
  process.env.ADMIN_EMAIL = email;
  process.env.ADMIN_PASSWORD = password;
  delete process.env.ADMIN_DISABLED;
  try {
    fn();
  } finally {
    for (const [cle, valeur] of [["ADMIN_EMAIL", avant.email], ["ADMIN_PASSWORD", avant.password], ["ADMIN_DISABLED", avant.off]] as const) {
      if (valeur === undefined) delete process.env[cle];
      else process.env[cle] = valeur;
    }
  }
}

test("une session valide est acceptée, un jeton modifié ou expiré refusé", () => {
  avecIdentifiants("admin@exemple.test", "mot-de-passe-factice-1", () => {
    const jeton = createAdminToken("admin@exemple.test");
    assert.equal(verifyAdminToken(jeton)?.email, "admin@exemple.test");
    assert.equal(verifyAdminToken(`${jeton.slice(0, -1)}0`), null);
    assert.equal(verifyAdminToken(createAdminToken("admin@exemple.test", Date.now() - 9 * 3600_000)), null);
    assert.equal(verifyAdminToken(undefined), null);
  });
});

test("changer le mot de passe ferme les sessions ouvertes", () => {
  let jeton = "";
  avecIdentifiants("admin@exemple.test", "ancien-mot-de-passe-1", () => {
    jeton = createAdminToken("admin@exemple.test");
  });
  avecIdentifiants("admin@exemple.test", "nouveau-mot-de-passe-2", () => {
    assert.equal(verifyAdminToken(jeton), null);
    assert.equal(verifyCredentials("admin@exemple.test", "ancien-mot-de-passe-1"), false);
    assert.equal(verifyCredentials("ADMIN@exemple.test ", "nouveau-mot-de-passe-2"), true);
  });
});

test("une session ouverte avec un autre e-mail est refusée", () => {
  let jeton = "";
  avecIdentifiants("test@exemple.test", "mot-de-passe-factice-1", () => {
    jeton = createAdminToken("test@exemple.test");
  });
  avecIdentifiants("admin@exemple.test", "mot-de-passe-factice-1", () => {
    assert.equal(verifyAdminToken(jeton), null);
  });
});

test("espace fermé (ADMIN_DISABLED=1) : aucune session n'est acceptée", () => {
  avecIdentifiants("admin@exemple.test", "mot-de-passe-factice-1", () => {
    const jeton = createAdminToken("admin@exemple.test");
    process.env.ADMIN_DISABLED = "1";
    assert.equal(verifyAdminToken(jeton), null);
  });
});
