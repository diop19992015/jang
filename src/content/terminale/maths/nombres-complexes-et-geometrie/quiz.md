---
titre: Quiz — Nombres complexes et géométrie
demo: false
---

## Question

$A$ a pour affixe $z_A = 2 + i$ et $B$ a pour affixe $z_B = 5 + 3i$. Quelle est l'affixe du vecteur $\vec{AB}$ ?

- [ ] $-3 - 2i$
- [ ] $\sqrt{13}$
- [ ] $7 + 4i$
- [x] $3 + 2i$

> L'affixe de $\vec{AB}$ est $z_B - z_A = (5+3i) - (2+i) = 3 + 2i$ (arrivée moins départ). $-3-2i$ est l'affixe de $\vec{BA}$, $\sqrt{13} = |3+2i|$ est la longueur $AB$, et $7+4i$ est la somme des affixes (inutile ici).

## Question

Les points $A$, $B$, $C$ ont pour affixes respectives $z_A = 1 + i$, $z_B = 3 + 3i$ et $z_C = 6 + 6i$. Sont-ils alignés ?

- [ ] Non, car $z_C - z_A \neq z_B - z_A$.
- [ ] Non, car le quotient n'est pas réel.
- [ ] Oui, car $z_A + z_C = z_B$.
- [x] Oui, car $\dfrac{z_C - z_A}{z_B - z_A} = \dfrac{5 + 5i}{2 + 2i} = \dfrac{5}{2} \in \mathbb{R}$.

> Le critère d'alignement est la réalité du quotient $\dfrac{z_C - z_A}{z_B - z_A}$. Ici $\dfrac{5(1+i)}{2(1+i)} = \dfrac{5}{2}$, qui est un réel : les trois points sont alignés. Le calcul montre aussi que $z_C - z_A = \dfrac{5}{2}(z_B - z_A)$, les vecteurs $\vec{AC}$ et $\vec{AB}$ étant colinéaires.

## Question

Le lieu des points $M$ d'affixe $z$ vérifiant $|z - (4 - i)| = 3$ est :

- [ ] la droite passant par le point d'affixe $4 - i$.
- [ ] le cercle de centre $O$ et de rayon $3$.
- [ ] le segment de milieu d'affixe $4 - i$.
- [x] le cercle de centre de coordonnées $(4\,;\,-1)$ et de rayon $3$.

> La forme $|z - a| = r$ est celle d'un cercle de centre d'affixe $a$ et de rayon $r$ : centre $(4\,;\,-1)$ et rayon $3$. La valeur absolue mesure une **distance**, pas une équation de droite.

## Question

La transformation $f$ définie par $f(z) = iz + 2$ est :

- [ ] une simple translation du vecteur d'affixe $2$.
- [ ] une homothétie de rapport $2$.
- [x] une rotation d'angle $\dfrac{\pi}{2}$ autour de l'origine, suivie d'une translation du vecteur d'affixe $2$.
- [ ] une rotation d'angle $2$ autour de l'origine.

> Ici $a = i = e^{i\pi/2}$ : $|a| = 1$ (aucune homothétie, le rapport vaut $1$) et $\operatorname{Arg}(a) = \dfrac{\pi}{2}$ (rotation d'un quart de tour). Le terme constant $b = 2$ ajoute la translation. Ce n'est pas une « simple translation » puisque $a \neq 1$, ni une homothétie puisque l'argument de $a$ est non nul.
