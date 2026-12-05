---
titre: Sujet type BAC — Fonctions homographiques et signes
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris $f(x) = \dfrac{2x + 1}{x - 3}$ sous la forme $a + \dfrac{b}{x - 3}$ en effectuant la division euclidienne.
  - Les asymptotes se lisent directement sur cette forme : verticale en $x = 3$, horizontale en $y = a$.
  - Pour le signe de $f$, mets tout sous un seul quotient devant zéro.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{3\}$ par
$$
f(x) = \frac{2x + 1}{x - 3}.
$$

**Partie A — Forme réduite et asymptotes**

1. Écrire $f(x)$ sous la forme $a + \dfrac{b}{x - 3}$ en utilisant la division euclidienne de $2x + 1$ par $x - 3$.
2. Calculer $\lim_{x \to 3^+} f(x)$, $\lim_{x \to 3^-} f(x)$ et $\lim_{x \to \pm\infty} f(x)$.
3. Citer les asymptotes verticale et horizontale de la courbe de $f$, en les justifiant.

**Partie B — Signe et variations**

4. Dresser le tableau de signes de $f$.
5. Calculer $f'(x)$ puis déterminer le sens de variation de $f$ sur chacun des intervalles de son domaine.

**Partie C — Résolutions**

6. Résoudre l'inéquation $f(x) \geq 2$.
7. Déterminer le nombre de solutions de l'équation $f(x) = 2x$.

**Partie D — Existence**

8. Soit $g(x) = x^3 - 3x - 1$ sur $[1\,;\,2]$. Justifier l'existence d'une solution de $g(x) = 0$ dans $]1\,;\,2[$ et préciser le nombre de solutions de $g$ sur cet intervalle.

## Solution

**Partie A**

**1.** On cherche $a$ et $b$ tels que $2x + 1 = a(x - 3) + b$. En développant : $2x + 1 = ax - 3a + b$. Identification : $a = 2$ et $-3a + b = 1$, donc $b = 1 + 6 = 7$. Ainsi
$$
\boxed{f(x) = 2 + \frac{7}{x - 3}}
$$

*Vérification :* $2 + \dfrac{7}{x - 3} = \dfrac{2(x - 3) + 7}{x - 3} = \dfrac{2x - 6 + 7}{x - 3} = \dfrac{2x + 1}{x - 3}$ $ \checkmark$

*(1 point)*

**2.** La fonction $x \mapsto \dfrac{7}{x - 3}$ a les mêmes comportements que $\dfrac{7}{x}$ translatée de $3$ :

- $x \to 3^+$ : $x - 3 \to 0^+$, donc $\dfrac{7}{x - 3} \to +\infty$, d'où $\lim_{x \to 3^+} f(x) = +\infty$ ;
- $x \to 3^-$ : $x - 3 \to 0^-$, donc $\dfrac{7}{x - 3} \to -\infty$, d'où $\lim_{x \to 3^-} f(x) = -\infty$ ;
- $x \to \pm\infty$ : $\dfrac{7}{x - 3} \to 0$, donc $\lim_{x \to \pm\infty} f(x) = 2$.

$$
\boxed{\lim_{x \to 3^+} f = +\infty \qquad \lim_{x \to 3^-} f = -\infty \qquad \lim_{x \to \pm\infty} f = 2}
$$

*(1 point)*

**3.** - La limite infinie en $3$ donne l'**asymptote verticale $x = 3$** ;
- la limite finie $2$ à l'infini donne l'**asymptote horizontale $y = 2$**.

*(1 point)*

**Partie B**

**4.** $f(x) = \dfrac{2x + 1}{x - 3}$ : le numérateur s'annule en $x = -\dfrac{1}{2}$ et le dénominateur en $x = 3$.

| $x$ | $-\infty$ | | $-\dfrac{1}{2}$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $2x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 3$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $+$ | $0$ | $-$ | ind. | $+$ | |

Donc $f(x) > 0$ sur $]-\infty\,;\,-\frac{1}{2}[$ et sur $]3\,;\,+\infty[$ ; $f(x) < 0$ sur $]-\frac{1}{2}\,;\,3[$.

*(1 point)*

**5.** Avec $u(x) = 2x + 1$ et $v(x) = x - 3$ :
$$
f'(x) = \frac{2(x - 3) - (2x + 1) \times 1}{(x - 3)^2} = \frac{2x - 6 - 2x - 1}{(x - 3)^2} = \frac{-7}{(x - 3)^2}.
$$

Pour tout $x \neq 3$, $(x - 3)^2 > 0$, donc
$$
\boxed{f'(x) = \frac{-7}{(x - 3)^2} < 0}
$$

La dérivée est strictement négative sur $]-\infty\,;\,3[$ **et** sur $]3\,;\,+\infty[$ : $f$ est strictement décroissante sur chaque branche (jamais sur tout le domaine, car $f(0) = -\frac{1}{3} < 4 = f(4)$).

*(1 point)*

**Partie C**

**6.** On met tout sous un seul quotient devant zéro :
$$
f(x) \geq 2 \iff \frac{2x + 1}{x - 3} - 2 \geq 0 \iff \frac{2x + 1 - 2(x - 3)}{x - 3} \geq 0 \iff \frac{7}{x - 3} \geq 0.
$$

Or $\dfrac{7}{x - 3} \geq 0 \iff x - 3 > 0$ (le numérateur $7$ est strictement positif, donc le quotient ne peut être nul ; il est positif exactement quand le dénominateur est positif).

$$
\boxed{f(x) \geq 2 \iff x \in \,]3\,;\,+\infty[}
$$

*Vérification :* $x = 4$ donne $f(4) = \dfrac{9}{1} = 9 \geq 2$ $ \checkmark$ ; $x = 0$ donne $f(0) = -\frac{1}{3} \not\geq 2$ $ \times$.

*(2 points — 1 point pour la réduction en un quotient unique, 1 point pour l'ensemble de solutions)*

**7.** On résout $f(x) = 2x$ :
$$
\frac{2x + 1}{x - 3} = 2x \iff 2x + 1 = 2x(x - 3) \iff 2x + 1 = 2x^2 - 6x \iff 2x^2 - 8x - 1 = 0.
$$

Discriminant : $\Delta = 64 + 8 = 72 > 0$. Donc l'équation admet **deux solutions réelles distinctes** :
$$
x = \frac{8 \pm \sqrt{72}}{4} = \frac{8 \pm 6\sqrt{2}}{4} = 2 \pm \frac{3\sqrt{2}}{2},
$$
soit $x_1 \approx -0{,}12$ et $x_2 \approx 4{,}12$. Aucune de ces valeurs n'est égale à $3$ : les deux solutions sont bien dans le domaine.

$$
\boxed{\text{Deux solutions : } x = 2 - \frac{3\sqrt{2}}{2} \text{ et } x = 2 + \frac{3\sqrt{2}}{2}}
$$

*(1 point)*

**Partie D**

**8.** $g(x) = x^3 - 3x - 1$ est un polynôme : continue sur $[1\,;\,2]$. Calculs :
$$
g(1) = 1 - 3 - 1 = -3 < 0, \qquad g(2) = 8 - 6 - 1 = 1 > 0.
$$
$g(1)$ et $g(2)$ ont des signes contraires : d'après le **théorème des valeurs intermédiaires**, il existe $c \in \,]1\,;\,2[$ tel que $g(c) = 0$.

*Nombre de solutions :* $g'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Sur $]1\,;\,2[$, $x - 1 > 0$ et $x + 1 > 0$, donc $g'(x) > 0$ : $g$ est **strictement croissante** sur $[1\,;\,2]$. L'équation $g(x) = 0$ admet donc **au plus une** solution sur cet intervalle.

$$
\boxed{\text{Exactement une solution dans } \,]1\,;\,2[}
$$

*(2 points — 1 point pour le TVI avec les deux valeurs signées, 1 point pour l'unicité par la monotonie)*

:::methode Ce que le correcteur attend
- La division euclidienne justifiée (ou la vérification) avant de annoncer les asymptotes.
- Chaque asymptote **justifiée par sa limite** : limite infinie → verticale, limite finie à l'infini → horizontale.
- L'inéquation traitée en **un seul quotient** devant zéro (interdiction de multiplier par $x - 3$ sans connaître son signe).
- Le nombre de solutions du dernier point donné par le TVI **et** la monotonie (existence + unicité).
- La décroissance annoncée « sur chaque branche », jamais sur tout le domaine.
:::
