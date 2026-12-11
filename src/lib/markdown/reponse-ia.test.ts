import assert from "node:assert/strict";
import test from "node:test";

import { decouperFlux, normaliserReponseIA } from "./reponse-ia";

test("réponse IA : \\( … \\) et \\[ … \\] deviennent des formules remark", () => {
  assert.equal(
    normaliserReponseIA(String.raw`On pose \( f(x) = 2x + 1 \) donc`),
    String.raw`On pose $f(x) = 2x + 1$ donc`,
  );
  assert.equal(
    normaliserReponseIA(String.raw`Ainsi :
\[ S = \left\{ 2 \right\} \]
Fin.`),
    String.raw`Ainsi :

$$
S = \left\{ 2 \right\}
$$
Fin.`,
  );
  // Un saut de ligne LaTeX « \\[4pt] » dans une formule ne bouge pas.
  const saut = String.raw`$a \\[4pt] b$`;
  assert.equal(normaliserReponseIA(saut), saut);
});

test("réponse IA : une formule seule sur sa ligne devient un bloc centré", () => {
  assert.equal(
    normaliserReponseIA("La formule est :\n$$\\Delta = b^2 - 4ac$$\n\nSuite"),
    "La formule est :\n\n$$\n\\Delta = b^2 - 4ac\n$$\n\nSuite",
  );
  // Plusieurs lignes de calcul : un seul bloc, une ligne sous l'autre.
  assert.equal(
    normaliserReponseIA("$$a = 1$$\n$$b = 2$$\n$$c = 3$$"),
    String.raw`
$$
a = 1 \\[0.4em]
b = 2 \\[0.4em]
c = 3
$$`,
  );
  // Du texte entre deux formules : deux blocs distincts.
  assert.equal(
    normaliserReponseIA("$$a = 1$$\nDonc :\n$$b = 2$$"),
    "\n$$\na = 1\n$$\nDonc :\n\n$$\nb = 2\n$$",
  );
  // Formule en fin de phrase : la phrase reste, la formule passe dessous.
  assert.equal(
    normaliserReponseIA("Le discriminant vaut : $$\\Delta = 25$$."),
    "Le discriminant vaut :\n\n$$\n\\Delta = 25\n$$",
  );
});

test("réponse IA : dans une liste, le bloc garde le retrait de l'élément", () => {
  assert.equal(
    normaliserReponseIA("- Calcul : $$x = 2$$\n- Suite"),
    "- Calcul :\n\n  $$\n  x = 2\n  $$\n- Suite",
  );
  assert.equal(normaliserReponseIA("1. $$x = 2$$"), "1. $$\n   x = 2\n   $$");
});

test("réponse IA : une formule au milieu d'une phrase reste dans la phrase", () => {
  const texte = "On trouve $$x = 2$$ puis on conclut.";
  assert.equal(normaliserReponseIA(texte), texte);
  const enLigne = "Si $\\Delta > 0$, deux solutions.";
  assert.equal(normaliserReponseIA(enLigne), enLigne);
});

test("réponse IA : un bloc déjà correct ne change pas de sens", () => {
  assert.equal(normaliserReponseIA("$$\nx = 1\n$$"), "\n$$\nx = 1\n$$");
});

test("réponse IA : gras collé à la suite, trait sous un paragraphe", () => {
  assert.equal(normaliserReponseIA("**À retenir :**le cours"), "**À retenir :** le cours");
  // Gras normal, gras italique, ponctuation suivie d'une autre : rien ne change.
  for (const texte of [
    "le **discriminant** et l'**équation**",
    "**Gras**:la suite, et ***gras italique***, et *italique*.",
    "**a**,b.**c**",
    "un ** seul",
  ]) {
    assert.equal(normaliserReponseIA(texte), texte);
  }
  assert.equal(normaliserReponseIA("Fin du calcul.\n---\nSuite"), "Fin du calcul.\n\n---\nSuite");
  // Ligne d'en-tête de tableau : intacte.
  assert.equal(normaliserReponseIA("| a | b |\n|---|---|"), "| a | b |\n|---|---|");
});

test("réponse IA : le code n'est jamais retouché", () => {
  const code = "```\n\\(x\\) et $$y$$\n```";
  assert.equal(normaliserReponseIA(code), code);
  assert.equal(normaliserReponseIA("Tape `\\(x\\)` ici"), "Tape `\\(x\\)` ici");
});

test("flux : la ligne en cours est montrée sans symboles de mise en forme", () => {
  assert.deepEqual(decouperFlux("### Étape 1\nOn calcule **le disc"), {
    stable: "### Étape 1",
    enCours: "On calcule le disc",
  });
  assert.deepEqual(decouperFlux("- **Masse** : $16\\text{ g"), { stable: "", enCours: "• Masse : " });
  assert.deepEqual(decouperFlux("Texte\n| a | b"), { stable: "Texte", enCours: "" });
});

test("flux : une formule ou un code pas encore fermé attend sa fin", () => {
  assert.deepEqual(decouperFlux("Calcul :\n$$\n\\Delta = 9\n+ 16"), {
    stable: "Calcul :",
    enCours: "",
  });
  assert.deepEqual(decouperFlux("Voici :\n```\ncode\nsuite"), { stable: "Voici :", enCours: "" });
  assert.deepEqual(decouperFlux("Donc :\n\\[ x = \n1"), { stable: "Donc :", enCours: "" });
  // Formule terminée : elle passe dans la partie stable.
  assert.deepEqual(decouperFlux("$$\nx = 1\n$$\nOn"), { stable: "$$\nx = 1\n$$", enCours: "On" });
});
