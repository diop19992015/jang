---
titre: "Sujet type BAC — Étude de fonctions : images, parité, périodicité"
description: Sujet d’examen — analyse de fonctions (images, parité, périodicité, composée).
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour l’image directe, étudie les variations puis lis le tableau.
  - Pour l’image réciproque, résous l’inégalité dans le domaine de définition.
  - Prouve la parité en deux lignes : domaine symétrique, puis calcul de f(−x).
---

## Énoncé

**Partie A — Images d’une fonction (4 points)**

On considère $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 2x$.

1. Étudier les variations de $f$ et dresser son tableau de variations. (1,5 pt)
2. Déterminer $f([0\,;\,3])$. (1 pt)
3. Déterminer $f^{-1}(]-\infty\,;\,3])$. (1,5 pt)

**Partie B — Parité et périodicité (3 points)**

On considère $g$ définie sur $\mathbb{R}$ par $g(x) = \cos(x) + x^2$.

4. Montrer que $g$ est paire et préciser la symétrie de sa courbe. (1,5 pt)
5. On considère ensuite $u(x) = \sin\!\left(\dfrac{x}{2}\right)$. Montrer que $u$ est périodique de période $4\pi$. (1,5 pt)

**Partie C — Fonction composée (3 points)**

On considère $a(x) = \sqrt{x - 1}$ sur $[1\,;\,+\infty[$ et $b(x) = x^2 + 2$ sur $\mathbb{R}$, et $c = a \circ b$.

6. Déterminer le domaine de $c$ et l’expression de $c(x)$. (1,5 pt)
7. Calculer $c(2)$ et conclure sur la cohérence du domaine. (1,5 pt)

## Solution

**1. Variations de $f$.**

$f$ est un polynôme du second degré : $f(x) = x^2 - 2x = x(x-2)$, racines $0$ et $2$. La dérivée $f'(x) = 2x - 2$ s’annule en $x = 1$ et change de signe de $-$ à $+$ : $f$ décroît sur $]-\infty\,;\,1[$ puis croît sur $]1\,;\,+\infty[$, avec un minimum $f(1) = -1$.

| $x$ | $-\infty$ | $1$ | $+\infty$ |
| --- | --- | --- | --- |
| $f'(x)$ | $-$ | $0$ | $+$ |
| $f(x)$ | $+\infty$ | $\searrow\ -1\ \nearrow$ | $+\infty$ |

*(1,5 pt : signe de $f'$ + minimum $-1$)*

**2. $f([0\,;\,3])$.**

Sur $[0\,;\,3]$, le minimum est atteint en $1$ : $f(1) = -1$. Le maximum est le plus grand de $f(0) = 0$ et $f(3) = 9 - 6 = 3$, soit $3$. Donc
$$
f([0\,;\,3]) = [-1\,;\,3].
$$

*(1 pt)*

**3. $f^{-1}(]-\infty\,;\,3])$.**

On résout $f(x) \leq 3$ :
$$
x^2 - 2x - 3 \leq 0 \iff (x - 3)(x + 1) \leq 0 \iff -1 \leq x \leq 3.
$$
Donc $f^{-1}(]-\infty\,;\,3]) = [-1\,;\,3]$. On vérifie : $f(-1) = 1 + 2 = 3$ ✓ et $f(3) = 3$ ✓, ce qui confirme les bornes.

*(1,5 pt : factorisation + intervalle + vérification)*

**4. Parité de $g$.**

Le domaine $\mathbb{R}$ est symétrique, et
$$
g(-x) = \cos(-x) + (-x)^2 = \cos x + x^2 = g(x).
$$
$g$ est donc **paire** : sa courbe admet une **symétrie par rapport à l’axe des ordonnées**.

*(1,5 pt : domaine symétrique + calcul de $g(-x)$)*

**5. Périodicité de $u$.**

Pour tout $x \in \mathbb{R}$ :
$$
u(x + 4\pi) = \sin\!\left(\frac{x + 4\pi}{2}\right) = \sin\!\left(\frac{x}{2} + 2\pi\right) = \sin\!\left(\frac{x}{2}\right) = u(x).
$$
Donc $4\pi$ est une période de $u$. C’est d’ailleurs sa **période fondamentale** : pour $u(x) = \sin(ax)$ avec $a > 0$, la période vaut $\dfrac{2\pi}{a}$, ici $\dfrac{2\pi}{1/2} = 4\pi$.

*(1,5 pt : relation $u(x+T) = u(x)$ avec $T = 4\pi$)*

**6. Domaine et expression de $c$.**

$(a \circ b)(x) = a(b(x)) = \sqrt{b(x) - 1} = \sqrt{x^2 + 2 - 1} = \sqrt{x^2 + 1}$. Il faut $x \in D_b = \mathbb{R}$ **et** $b(x) \in [1\,;\,+\infty[$, c’est-à-dire $x^2 + 2 \geq 1$, soit $x^2 \geq -1$, toujours vrai. Donc
$$
D_c = \mathbb{R} \qquad \text{et} \qquad c(x) = \sqrt{x^2 + 1}.
$$

*(1,5 pt : composition + domaine justifié)*

**7. $c(2)$ et conclusion.**

$$
c(2) = \sqrt{2^2 + 1} = \sqrt{5}.
$$
La valeur $c(2) = \sqrt{5} \approx 2{,}24$ est bien définie : $2 \in \mathbb{R}$ et $\sqrt{4+1}$ est réelle, ce qui confirme que le domaine trouvé est correct. Comme $c(x) = \sqrt{x^2 + 1} \geq 1$ pour tout $x$, on aurait aussi pu écrire $c(\mathbb{R}) = [1\,;\,+\infty[$.

*(1,5 pt : calcul + vérification de cohérence)*

:::erreur Les erreurs qui coûtent des points
1. Écrire « $f^{-1}(A) = f(A)$ » : l’image réciproque est un ensemble d’**abscisses**.
2. Oublier le domaine dans la composition : ici $x^2 + 1 \geq 1 > 0$, donc $D_c = \mathbb{R}$, mais il faut le **démontrer**.
3. Prouver la parité sans vérifier que le **domaine est symétrique**.
4. Donner une période sans écrire la relation $u(x + T) = u(x)$ **pour tout $x$**.
:::
