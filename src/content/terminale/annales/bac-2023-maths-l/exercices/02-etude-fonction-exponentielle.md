---
titre: Sujet type BAC — Étude de fonction exponentielle et aire par primitive (d'après BAC 2023)
difficulte: 3
type: bac
annee: 2023
indices:
  - L'écart f(x) − (−x + 2) vaut exactement e^(x−2) : il donne l'asymptote et la position de la courbe.
  - f'(x) = e^(x−2) − 1 ne s'annule qu'en x = 2.
  - Pour l'aire, vérifie d'abord que f ne change pas de signe sur [0 ; 3].
---

## Énoncé

**Sujet type BAC — Exercice 4 (06 points).**

On considère la fonction numérique de la variable réelle $x$ définie par
$$
f(x) = e^{x-2} - x + 2
$$
et $(C_f)$ sa courbe représentative dans un repère orthonormé $(O\,;\,\vec{i}\,;\,\vec{j})$ d'unité 1 cm.

1. Déterminer l'ensemble de définition $D_f$ de f. **(0,5 pt)**
2. Calculer les limites aux bornes de $D_f$. **(0,5 pt)**
3. Montrer que la droite $(D) : y = -x + 2$ est une asymptote oblique à la courbe $(C_f)$ en $-\infty$. **(0,5 pt)**
4. Étudier la position de $(C_f)$ par rapport à $(D)$. **(0,25 pt)**
5. Calculer la dérivée $f'$ de f puis étudier son signe. **(0,75 pt)**
6. Dresser le tableau de variations de f. **(0,5 pt)**
7. Calculer $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x}$, puis interpréter graphiquement le résultat obtenu. **(0,5 pt)**
8. Tracer la droite $(D)$ et la courbe $(C_f)$ dans le même repère. **(01,5 pt)**
9. Soit la fonction F définie par
$$
F(x) = e^{x-2} - \frac{1}{2}x^2 + 2x, \qquad \forall x \in \mathbb{R}.
$$
   a. Montrer que F est une primitive de f dans $\mathbb{R}$. **(0,5 pt)**
   b. Calculer $\displaystyle\int_0^3 f(x)\,\mathrm{d}x$, puis interpréter géométriquement le résultat obtenu. **(0,5 pt)**

## Solution

**1.** L'exponentielle et la partie polynomiale sont définies sur tout $\mathbb{R}$ :

$$
\boxed{D_f = \mathbb{R} = \,]-\infty\,;+\infty[}
$$

**2.** En $-\infty$ : $e^{x-2} \to 0$ et $-x + 2 \to +\infty$, donc

$$
\lim_{x \to -\infty} f(x) = \boxed{+\infty}
$$

En $+\infty$ : l'exponentielle croît beaucoup plus vite que $x$, donc

$$
\lim_{x \to +\infty} f(x) = \boxed{+\infty}
$$

**3.** Calcul de l'écart avec $(D) : y = -x + 2$ :

$$
f(x) - (-x + 2) = \left(e^{x-2} - x + 2\right) + x - 2 = e^{x-2}
$$

Or

$$
\lim_{x \to -\infty} e^{x-2} = 0
$$

Donc $\displaystyle\lim_{x \to -\infty}\left[f(x) - (-x + 2)\right] = 0$, ce qui prouve que

$$
\boxed{\text{la droite } (D) : y = -x + 2 \text{ est une asymptote oblique à } (C_f) \text{ en } -\infty}
$$

**4.** Pour tout réel $x$ :

$$
f(x) - (-x + 2) = e^{x-2} > 0
$$

car l'exponentielle est strictement positive. Ainsi, pour tout $x \in \mathbb{R}$ :

$$
\boxed{f(x) > -x + 2}
$$

**$(C_f)$ est strictement au-dessus de $(D)$ partout** : la courbe ne touche jamais la droite, elle s'en approche seulement en $-\infty$.

**5.** $f$ est dérivable sur $\mathbb{R}$ :

$$
f'(x) = e^{x-2} - 1
$$

$f'(x) = 0 \iff e^{x-2} = 1 \iff x - 2 = 0 \iff x = 2$. Comme l'exponentielle est croissante :

| $x$ | $]-\infty\,;2[$ | $2$ | $]2\,;+\infty[$ |
| --- | --- | --- | --- |
| $e^{x-2}$ | $< 1$ | $= 1$ | $> 1$ |
| $f'(x)$ | $-$ | $0$ | $+$ |

$$
\boxed{f'(x) < 0 \iff x < 2, \qquad f'(x) > 0 \iff x > 2}
$$

**6.** $f(2) = e^{0} - 2 + 2 = 1$.

| $x$ | $-\infty$ | $]- \infty\,;2[$ | $2$ | $]2\,;+\infty[$ | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ |  | $-$ | $0$ | $+$ |  |
| $f(x)$ | $+\infty$ | $\searrow$ | $f(2) = 1$ | $\nearrow$ | $+\infty$ |

**$f$ décroît strictement sur $]-\infty\,;2[$ puis croît strictement sur $]2\,;+\infty[$ ; minimum en $x = 2$ : $f(2) = 1$.**

**7.**

$$
\frac{f(x)}{x} = \frac{e^{x-2}}{x} - 1 + \frac{2}{x}
$$

Or $\displaystyle\lim_{x \to +\infty} \frac{e^{x-2}}{x} = +\infty$ (croissance comparée) et $\dfrac{2}{x} \to 0$, donc

$$
\boxed{\lim_{x \to +\infty} \frac{f(x)}{x} = +\infty}
$$

**Interprétation graphique** : $\dfrac{f(x)}{x}$ est le coefficient directeur de la droite reliant l'origine $O$ au point de $(C_f)$ d'abscisse $x$. Ce coefficient tend vers $+\infty$ : **la courbe s'élève de plus en plus vite et s'écarte de toute droite passant par l'origine** ; en $+\infty$, $(C_f)$ n'admet donc aucune asymptote oblique de cette forme, contrairement à $-\infty$.

**8. Tracé.** Éléments à placer dans le repère d'unité 1 cm :

- la droite $(D) : y = -x + 2$ (pente $-1$, ordonnée $2$), tracée en tirets ;
- en $-\infty$, la courbe descend le long de $(D)$ en restant **au-dessus** d'elle ;
- $(C_f)$ décroît jusqu'au minimum $S(2\,;\,1)$, puis remonte vers $+\infty$ en $+\infty$ ;
- $(C_f)$ ne coupe ni $(D)$, ni l'axe des abscisses : $f(x) = 0$ demanderait $e^{x-2} = x - 2$, c'est-à-dire $e^u = u$ avec $u = x - 2$, or $e^u > u$ pour tout réel $u$. La courbe reste donc entièrement **positive** ;
- en $+\infty$, montée de plus en plus rapide (question 7).

**9.a.**

$$
F'(x) = e^{x-2} - \frac{1}{2} \cdot 2x + 2 = e^{x-2} - x + 2 = f(x)
$$

$$
\boxed{F \text{ est une primitive de f sur } \mathbb{R}}
$$

**9.b.**

$$
\int_0^3 f(x)\,\mathrm{d}x = \Big[F(x)\Big]_0^3 = F(3) - F(0)
$$

$$
F(3) = e^{3-2} - \frac{1}{2}\times 9 + 2 \times 3 = e - \frac{9}{2} + 6 = e + \frac{3}{2}
$$

$$
F(0) = e^{0-2} - 0 + 0 = e^{-2} = \frac{1}{e^2}
$$

$$
\int_0^3 f(x)\,\mathrm{d}x = e + \frac{3}{2} - \frac{1}{e^2} \approx 2{,}718 + 1{,}500 - 0{,}135
$$

$$
\boxed{\int_0^3 f(x)\,\mathrm{d}x = e + \frac{3}{2} - \frac{1}{e^2} \approx 4{,}08}
$$

**Interprétation géométrique** : sur $[0\,;3]$, $f$ est strictement positive (son minimum est $f(2) = 1 > 0$), donc cette valeur est l'aire du domaine plan compris entre $(C_f)$, l'axe des abscisses et les droites $x = 0$ et $x = 3$ :

$$
\boxed{\mathcal{A} \approx 4{,}08\ \text{cm}^2}
$$

> **Point de vigilance** — avant d'écrire « l'aire vaut l'intégrale », vérifie que $f \geqslant 0$ sur l'intervalle demandé (ici : le minimum $f(2) = 1$ est positif). Sur un intervalle où f changerait de signe, l'intégrale donnerait une **aire algébrique**, pas une aire géométrique : il faudrait découper l'intervalle.
