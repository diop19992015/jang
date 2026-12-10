import assert from "node:assert/strict";
import test from "node:test";

import { plainHeading } from "./sections";
import { splitTopLevelQquad, stackQquad } from "./stack-formulas";

test("formules : les \\qquad de premier niveau séparent les lignes", () => {
  assert.deepEqual(splitTopLevelQquad(String.raw`a = 1, \qquad b = 2`), ["a = 1,", "b = 2"]);
  assert.equal(
    stackQquad(String.raw`a \qquad b`),
    String.raw`a \\[0.35em] b`,
  );
});

test("formules : \\qquad dans un environnement, des accolades ou \\left…\\right ne bouge pas", () => {
  assert.equal(splitTopLevelQquad(String.raw`\begin{cases} x \qquad y \end{cases}`), null);
  assert.equal(splitTopLevelQquad(String.raw`\text{a \qquad b}`), null);
  assert.equal(splitTopLevelQquad(String.raw`\left( a \qquad b \right)`), null);
  assert.equal(stackQquad("a^2 = b^2 + c^2"), "a^2 = b^2 + c^2");
});

test("sommaire : les formules simples deviennent du texte lisible", () => {
  assert.equal(plainHeading(String.raw`Représentation de $g \circ f$`), "Représentation de g ∘ f");
  assert.equal(plainHeading(String.raw`Équations dans $\mathbb{C}$`), "Équations dans ℂ");
  assert.equal(plainHeading(String.raw`L'exemple $x^2$ et $\sqrt{x}$`), "L'exemple x² et √x");
});
