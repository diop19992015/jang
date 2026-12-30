import assert from "node:assert/strict";
import test from "node:test";

import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/storage";
import { attribuerDonnees } from "@/lib/sync/proprietaire";

const memoire = new Map<string, string>();
Object.assign(globalThis, {
  window: {
    localStorage: {
      getItem: (cle: string) => memoire.get(cle) ?? null,
      setItem: (cle: string, valeur: string) => void memoire.set(cle, valeur),
      removeItem: (cle: string) => void memoire.delete(cle),
    },
    dispatchEvent: () => true,
  },
});

test("téléphone partagé : chaque élève retrouve ses données, sans mélange", () => {
  // Données d'avant l'inscription : elles suivent le premier compte.
  writeStorage(STORAGE_KEYS.notes, ["note d'Awa"]);
  writeStorage(STORAGE_KEYS.profile, { niveau: "3eme" });
  assert.equal(attribuerDonnees("awa"), false);
  assert.deepEqual(readStorage(STORAGE_KEYS.notes, []), ["note d'Awa"]);
  assert.equal(attribuerDonnees("awa"), false);

  // Son frère se connecte : appareil vide pour lui.
  assert.equal(attribuerDonnees("modou"), true);
  assert.deepEqual(readStorage(STORAGE_KEYS.notes, []), []);
  assert.equal(readStorage(STORAGE_KEYS.profile, null), null);
  writeStorage(STORAGE_KEYS.notes, ["note de Modou"]);

  assert.equal(attribuerDonnees("awa"), true);
  assert.deepEqual(readStorage(STORAGE_KEYS.notes, []), ["note d'Awa"]);
  assert.deepEqual(readStorage(STORAGE_KEYS.profile, null), { niveau: "3eme" });

  assert.equal(attribuerDonnees("modou"), true);
  assert.deepEqual(readStorage(STORAGE_KEYS.notes, []), ["note de Modou"]);
});
