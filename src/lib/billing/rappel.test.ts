import assert from "node:assert/strict";
import test from "node:test";

import { rappelPremium } from "@/lib/billing/rappel";

const MAINTENANT = Date.parse("2027-01-10T12:00:00Z");
const dans = (heures: number) => new Date(MAINTENANT + heures * 3_600_000).toISOString();

test("rappel de fin de Premium : cinq jours avant, une semaine après", () => {
  assert.equal(rappelPremium(null, MAINTENANT), null);
  assert.equal(rappelPremium("n'importe quoi", MAINTENANT), null);
  assert.equal(rappelPremium(dans(24 * 20), MAINTENANT), null);
  assert.deepEqual(rappelPremium(dans(24 * 5), MAINTENANT), { type: "bientot", jours: 5 });
  assert.deepEqual(rappelPremium(dans(3), MAINTENANT), { type: "bientot", jours: 1 });
  assert.deepEqual(rappelPremium(dans(-1), MAINTENANT), { type: "termine" });
  assert.equal(rappelPremium(dans(-24 * 8), MAINTENANT), null);
});
