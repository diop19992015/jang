---
titre: Étude de $k/x$ et inéquations
difficulte: 1
type: entrainement
indices:
  - Le domaine s’obtient en excluant les zéros du dénominateur.
  - Les limites en $0$ dépendent du signe de $k$ : trace un tableau de signes de $\dfrac{3}{x}$.
  - Pour l’inéquation, mets tout sous un seul quotient avant le tableau de signes.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}^*$ par
$$
f(x) = \frac{3}{x}.
$$

1. Donner le domaine de $f$ et préciser sa parité.
2. Calculer $\lim_{x \to 0^+} f(x)$, $\lim_{x \to 0^-} f(x)$ et $\lim_{x \to +\infty} f(x)$. En déduire les asymptotes.
3. Calculer $f'(x)$ et donner le sens de variation de $f$.
4. Dresser le tableau de signes de $f$.
5. Résoudre l’inéquation $\dfrac{3}{x} \geq 1$.
6. Résoudre l’équation $f(x) = -6$.

## Solution

**1. Domaine et parité.**

Le dénominateur $x$ ne doit pas s’annuler : $D_f = \mathbb{R}^* = \,]-\infty\,;\,0[ \cup \,]0\,;\,+\infty[$.

Le domaine est symétrique par rapport à $0$ et, pour tout $x \in D_f$ :
$$
f(-x) = \frac{3}{-x} = -\frac{3}{x} = -f(x).
$$
Donc **$f$ est impaire** : son graphe est symétrique par rapport à l’origine.

**2. Limites et asymptotes.**

Pour $x \to 0^+$ : $x$ est positif et très petit, donc $\dfrac{3}{x}$ est un très grand positif :
$$
\lim_{x \to 0^+} \frac{3}{x} = +\infty.
$$

Pour $x \to 0^-$ : $x$ est négatif et très petit en valeur absolue, donc $\dfrac{3}{x}$ est un très grand négatif :
$$
\lim_{x \to 0^-} \frac{3}{x} = -\infty.
$$

Pour $x \to +\infty$ : $3$ reste fixe et $x$ devient grand, donc
$$
\lim_{x \to +\infty} \frac{3}{x} = 0.
$$

**Asymptotes :** la limite infinie en $0$ donne l’**asymptote verticale $x = 0$** (l’axe des ordonnées) ; la limite nulle à l’infini donne l’**asymptote horizontale $y = 0$** (l’axe des abscisses).

**3. Dérivée et variations.**

$$
f'(x) = \left(3 \cdot x^{-1}\right)' = -3x^{-2} = -\frac{3}{x^2}.
$$

Pour tout $x \in \mathbb{R}^*$ : $x^2 > 0$, donc $f'(x) = -\dfrac{3}{x^2} < 0$.

La dérivée est strictement négative sur chaque branche : **$f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$** (et non sur $\mathbb{R}^*$ tout entier).

**4. Tableau de signes.**

$3 > 0$ toujours : le signe de $f(x) = \dfrac{3}{x}$ est celui de $x$.

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $3$ | | $+$ | | $+$ | |
| $x$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $-$ | ind. | $+$ | |

Donc $f(x) < 0$ sur $]-\infty\,;\,0[$ et $f(x) > 0$ sur $]0\,;\,+\infty[$.

**5. Résolution de $\dfrac{3}{x} \geq 1$.**

On ne peut pas multiplier par $x$ sans connaître son signe : on met tout sous un seul quotient :
$$
\frac{3}{x} - 1 \geq 0 \iff \frac{3 - x}{x} \geq 0.
$$

Tableau de signes de $\dfrac{3 - x}{x}$ :

| $x$ | $-\infty$ | | $0$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $3 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| $x$ | | $-$ | $0$ | $+$ | | $+$ | |
| quotient | | $-$ | ind. | $+$ | $0$ | $-$ | |

Le quotient est $\geq 0$ (positif ou nul) sur $]0\,;\,3]$ :

$$
\boxed{\frac{3}{x} \geq 1 \iff x \in \,]0\,;\,3\,]}
$$

**Vérifications** : $x = 3$ donne $\dfrac{3}{3} = 1 \geq 1$ $\checkmark$ ; $x = 1$ donne $3 \geq 1$ $\checkmark$ ; $x = -1$ donne $-3 \geq 1$ $\times$.

**6. Résolution de $f(x) = -6$.**

$$
\frac{3}{x} = -6 \iff 3 = -6x \iff x = -\frac{3}{6} = -\frac{1}{2}.
$$

La valeur $x = -\dfrac{1}{2}$ appartient au domaine ($-\dfrac{1}{2} \in \mathbb{R}^*$) : c’est la **seule** solution.

$$
\boxed{x = -\frac{1}{2}}
$$

Vérification : $f\left(-\dfrac{1}{2}\right) = \dfrac{3}{-\frac{1}{2}} = -6$ $\checkmark$

:::remarque Deux leçons de cet exercice
Une équation $\dfrac{k}{x} = c$ ($c \neq 0$) a **toujours une unique solution** ; une inéquation se traite **toujours** en un seul quotient devant zéro, jamais en multipliant par $x$.
:::
