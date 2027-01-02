---
titre: Tableau de variations et extremum
difficulte: 1
type: entrainement
indices:
  - Dérive $f(x) = x^3 - 3x^2 - 9x + 5$ terme à terme puis factorise $3x^2 - 6x - 9$ en extraisant $3$.
  - Les racines du trinôme se trouvent avec le discriminant ou par identification.
  - Pense aux limites de $f$ quand $x \to \mp\infty$ grâce au terme dominant $x^3$.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = x^3 - 3x^2 - 9x + 5.
$$

1. Calculer $f'(x)$ et factoriser $f'(x)$.
2. Déterminer le signe de $f'(x)$ à l’aide d’un tableau de signes.
3. Dresser le tableau de variations complet de $f$ sur $\mathbb{R}$.
4. Déterminer les extremums locaux de $f$ et dire de quelle nature ils sont.
5. Combien de solutions l’équation $f(x) = 0$ admet-elle sur $\mathbb{R}$ ? Justifier brièvement.

## Solution

**1. Dérivée factorisée.**

$f$ est un polynôme : dérivable sur $\mathbb{R}$.
$$
f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3).
$$
Le trinôme $x^2 - 2x - 3$ a pour discriminant $\Delta = 4 + 12 = 16$, donc les racines sont $\dfrac{2 \pm 4}{2}$, soit $3$ et $-1$. Ainsi :
$$
f'(x) = 3(x + 1)(x - 3).
$$

**2. Signe de $f'(x)$.**

Les facteurs $x + 1$ et $x - 3$ s’annulent en $-1$ et $3$, et $3 > 0$ toujours :

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 3$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

Donc $f'(x) > 0$ sur $]-\infty\,;\,-1[$ et $]3\,;\,+\infty[$ ; $f'(x) < 0$ sur $]-1\,;\,3[$.

**3. Tableau de variations.**

Valeurs remarquables :
$$
f(-1) = -1 - 3 + 9 + 5 = 10, \qquad f(3) = 27 - 27 - 27 + 5 = -22.
$$
Limites : le terme dominant $x^3$ donne $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $10$ | $\searrow$ | $-22$ | $\nearrow$ | $+\infty$ |

**4. Extremums locaux.**

- En $x = -1$ : $f'$ passe de $+$ à $-$ : **maximum local**, valeur $f(-1) = 10$.
- En $x = 3$ : $f'$ passe de $-$ à $+$ : **minimum local**, valeur $f(3) = -22$.

Ce ne sont pas des extremums globaux : $f(x) \to +\infty$ et $f(x) \to -\infty$ aux infinis.

**5. Nombre de solutions de $f(x) = 0$.**

$f$ est continue sur $\mathbb{R}$. Grâce au tableau :
- sur $]-\infty\,;\,-1[$, $f$ croît de $-\infty$ à $10$ : elle s’annule **une fois** (elle passe de $-\infty$ à $10 > 0$, TVI) ;
- sur $]-1\,;\,3[$, $f$ décroît de $10$ à $-22$ : elle s’annule **une fois** (passage de $10 > 0$ à $-22 < 0$) ;
- sur $]3\,;\,+\infty[$, $f$ croît de $-22$ à $+\infty$ : elle s’annule **une fois** (passage de $-22 < 0$ à $+\infty$).

Sur chacun des trois intervalles, $f$ est strictement monotone : chaque solution est unique sur son intervalle. Donc l’équation $f(x) = 0$ admet **exactement trois solutions réelles**.

:::remarque Contrôle rapide
Un polynôme de degré $3$ avec deux extrema de signes contraires ($10 > 0 > -22$) traverse trois fois l’axe des abscisses : c’est le schéma type du trilobe.
:::
