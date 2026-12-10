import assert from "node:assert/strict";
import test from "node:test";

import { majoritairementArabe, rehypeSensEcriture } from "./sens-ecriture";

test("sens d'écriture : l'arabe l'emporte ou non", () => {
  assert.equal(majoritairementArabe("المقدّمة : عرف الأدب العربي في عصر الانحطاط ضعفا."), true);
  assert.equal(majoritairementArabe("5. الدراسة الفنية"), true);
  assert.equal(majoritairementArabe("الرفع : sujet, attribut du sujet, verbe au présent"), false);
  assert.equal(majoritairementArabe("La dérivée de x² vaut 2x."), false);
  assert.equal(majoritairementArabe("2 + 2 = 4"), false);
});

test("sens d'écriture : dir=rtl posé sur les blocs arabes seulement", () => {
  const arabe = { type: "element", tagName: "p", properties: {}, children: [{ type: "text", value: "إنّ العلمَ نورٌ." }] };
  const francais = { type: "element", tagName: "p", properties: {}, children: [{ type: "text", value: "Le savoir est une lumière." }] };
  const cellule = {
    type: "element",
    tagName: "td",
    properties: {},
    // Une formule KaTeX pleine de lettres latines ne doit pas compter.
    children: [
      { type: "text", value: "مبتدأ وخبر" },
      { type: "element", tagName: "span", properties: { className: ["katex"] }, children: [{ type: "text", value: "xyzxyzxyzxyz" }] },
    ],
  };
  const arbre = { type: "root", children: [arabe, francais, cellule] };
  rehypeSensEcriture()(arbre);
  assert.equal((arabe.properties as Record<string, unknown>).dir, "rtl");
  assert.equal((francais.properties as Record<string, unknown>).dir, undefined);
  assert.equal((cellule.properties as Record<string, unknown>).dir, "rtl");
});
