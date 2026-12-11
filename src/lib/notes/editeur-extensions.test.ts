import assert from "node:assert/strict";
import test from "node:test";

import { MarkdownManager } from "@tiptap/markdown";

import { extensionsNotes } from "@/lib/notes/editeur-extensions";

const manager = new MarkdownManager({ extensions: extensionsNotes() });
const allerRetour = (markdown: string) => manager.serialize(manager.parse(markdown)).trim();

test("éditeur de notes : formules gardées en $…$ et $$…$$", () => {
  const doc = manager.parse("La dérivée $f'(x) = 2x$ s'annule.\n\n$$\n\\frac{a}{b}\n$$");
  const types = JSON.stringify(doc);
  assert.match(types, /"formuleEnLigne"/);
  assert.match(types, /"formuleBloc"/);
  const md = allerRetour("La dérivée $f'(x) = 2x$ s'annule.\n\n$$\n\\frac{a}{b}\n$$");
  assert.match(md, /\$f'\(x\) = 2x\$/);
  assert.match(md, /\$\$\n\\frac\{a\}\{b\}\n\$\$/);
});

test("éditeur de notes : gras, titres, listes et cases à cocher", () => {
  const md = allerRetour("## Titre\n\nUn mot en **gras**.\n\n- un\n- deux\n\n- [x] fait\n- [ ] à faire");
  assert.match(md, /^## Titre/);
  assert.match(md, /\*\*gras\*\*/);
  assert.match(md, /- un\n- deux/);
  assert.match(md, /- \[x\] fait\n- \[ \] à faire/);
});

test("éditeur de notes : tableaux et encadrés de cours conservés tels quels", () => {
  const tableau = "| x | f(x) |\n| --- | --- |\n| 0 | 1 |";
  const encadre = ":::methode Dériver\nOn applique la formule.\n:::";
  const md = allerRetour(`Avant.\n\n${tableau}\n\n${encadre}\n\nAprès.`);
  assert.ok(md.includes(tableau), md);
  assert.ok(md.includes(encadre), md);
  assert.match(md, /^Avant\./);
  assert.match(md, /Après\.$/);
});

test("éditeur de notes : un prix en dollars n'est pas une formule", () => {
  assert.doesNotMatch(JSON.stringify(manager.parse("Ça coûte 5$ ou 6 $.")), /formuleEnLigne/);
});
