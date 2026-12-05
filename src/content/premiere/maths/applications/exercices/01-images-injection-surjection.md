---
titre: Images, injection, surjection et réciproque
difficulte: 1
type: entrainement
indices:
  - Pour $f^{-1}(y)$, résous $f(x) = y$ et donne l'ensemble des solutions.
  - Pour l'injection, pose $f(x) = f(x')$ et factorise.
  - Pour la réciproque, isole $x$ dans $y = f(x)$ puis permute les lettres.
---

## Énoncé

On considère la fonction $f$ définie sur $[0\,;+\infty[$ par
$$
f(x) = 2x + 1.
$$

1. Calculer $f([0\,;3])$.
2. Calculer $f^{-1}(7)$.
3. Déterminer l'ensemble $f^{-1}(]-1\,;+\infty[)$.
4. Démontrer que $f$ est injective sur $[0\,;+\infty[$.

On considère ensuite la fonction $g$ définie sur $\mathbb{R}$ par
$$
g(x) = 5 - 3x.
$$

5. Démontrer que $g$ est une bijection de $\mathbb{R}$ vers $\mathbb{R}$.
6. Déterminer $g^{-1}$.

## Solution

**1.** $f$ est croissante (coefficient directeur $2 > 0$) : $f([0\,;3]) = [f(0)\,;f(3)]$.
$$
f(0) = 1, \qquad f(3) = 7.
$$
$$
\boxed{f([0\,;3]) = [1\,;7]}
$$

**2.** Résolvons $f(x) = 7$ :
$$
2x + 1 = 7 \iff 2x = 6 \iff x = 3.
$$
$3 \in [0\,;+\infty[$ : c'est le seul antécédent (l'injection le garantit aussi).
$$
\boxed{f^{-1}(7) = \{3\}}
$$

**3.** $f^{-1}(]-1\,;+\infty[)$ est l'ensemble des $x \in [0\,;+\infty[$ tels que $f(x) \in ]-1\,;+\infty[$, c'est-à-dire $2x + 1 > -1$ :
$$
2x > -2 \iff x > -1.
$$
En tenant compte du domaine $x \geq 0$ : tout $x \in [0\,;+\infty[$ vérifie $x > -1$.
$$
\boxed{f^{-1}(]-1\,;+\infty[) = [0\,;+\infty[}
$$

*(Remarque : cohérent, puisque $f([0\,;+\infty[) = [1\,;+\infty[ \subseteq ]-1\,;+\infty[$.)*

**4. Injection.** Soient $x$ et $x'$ de $[0\,;+\infty[$ tels que
$$
f(x) = f(x') \iff 2x + 1 = 2x' + 1 \iff 2x = 2x' \iff x = x'.
$$
Donc $f$ est **injective** sur $[0\,;+\infty[$.

**5. Bijection de $\mathbb{R}$.**

*Injection :* $5 - 3x = 5 - 3x' \Rightarrow -3(x - x') = 0 \Rightarrow x = x'$.

*Surjection :* soit $y \in \mathbb{R}$ ; résolvons $5 - 3x = y$ :
$$
-3x = y - 5 \iff x = \frac{y - 5}{3} = \frac{5 - y}{3} \in \mathbb{R}.
$$
Tout $y$ admet donc un antécédent réel.

$f$ est injection et surjection : c'est une **bijection** de $\mathbb{R}$ vers $\mathbb{R}$.

**6. Application réciproque.** De $y = 5 - 3x$ :
$$
3x = 5 - y \iff x = \frac{5 - y}{3}.
$$
En permutant les lettres :
$$
\boxed{g^{-1}(x) = \frac{5 - x}{3} = -\frac{x}{3} + \frac{5}{3}}
$$

*Vérification :* $g^{-1}(g(x)) = \dfrac{5 - (5 - 3x)}{3} = \dfrac{3x}{3} = x$ $ \checkmark$

:::remarque Les bons réflexes
- $f^{-1}(y)$ : toujours un **ensemble**, même quand il n'y a qu'une solution ;
- injection **et** surjection pour la bijection : les deux démonstrations doivent figurer sur la copie ;
- vérifier $g^{-1}$ par $g^{-1} \circ g = \mathrm{id}$.
:::
