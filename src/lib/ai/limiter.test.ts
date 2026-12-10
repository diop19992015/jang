import assert from "node:assert/strict";
import test from "node:test";

import { dayKey } from "@/lib/ai/limiter";

test("dayKey utilise la date UTC", () => {
  assert.equal(dayKey(new Date("2026-11-03T23:30:00.000Z")), "2026-11-03");
});
