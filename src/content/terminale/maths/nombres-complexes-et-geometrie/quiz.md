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

> Ici $a = i = e^{i\pi/2}$ : $|a| = 1$ (aucune homothétie, le rapport vaut $1$) et $\operatorname{Arg}(a) = \dfrac{\pi}{2}$ (rotation d'un quart de tour). Le terme constant $b = 2$ ajoute la translation. Ce n'est pas une « simple translation » puisque $a \neq 1$, ni une homothétie puisque l'argument de $a$ est non nul. Au total, $f$ est la rotation d'angle $\dfrac{\pi}{2}$ de centre le point fixe d'affixe $\dfrac{2}{1-i} = 1 + i$.

## Question

Quelle est la distance $AB$ si $z_A = 1 + i$ et $z_B = 4 + 5i$ ?

- [ ] $3$
- [ ] $4$
- [x] $5$
- [ ] $7$

> $|z_B - z_A| = |3 + 4i| = \sqrt{9 + 16}$.

## Question

Quelle est l'affixe du milieu de $[AB]$ si $z_A = 2 + i$ et $z_B = 4 + 3i$ ?

- [ ] $6 + 4i$
- [x] $3 + 2i$
- [ ] $1 + i$
- [ ] $2 + 2i$

> $z_M = \dfrac{z_A + z_B}{2}$.

## Question

$ABCD$ est un parallélogramme. Quelle est l'affixe de $D$ ?

- [ ] $z_D = z_A + z_B - z_C$
- [x] $z_D = z_A + z_C - z_B$
- [ ] $z_D = z_B + z_C - z_A$
- [ ] $z_D = \dfrac{z_A + z_C}{2}$

> $\overrightarrow{AB} = \overrightarrow{DC}$ donne $z_B - z_A = z_C - z_D$.

## Question

Quel est l'ensemble des points d'affixe $z$ tels que $|z - 1| = |z - i|$ ?

- [ ] Le cercle de centre $1$
- [x] La médiatrice du segment joignant les points d'affixes $1$ et $i$, c'est-à-dire la droite $y = x$
- [ ] L'axe des abscisses
- [ ] Le point d'affixe $1 + i$

> Ce sont les points équidistants de deux points.

## Question

Si $\dfrac{z_C - z_A}{z_B - z_A} = i$, quelle est la nature du triangle $ABC$ ?

- [ ] Équilatéral
- [x] Rectangle et isocèle en $A$
- [ ] Rectangle en $B$
- [ ] Quelconque

> Le module $1$ donne $AC = AB$ et l'argument $\dfrac{\pi}{2}$ donne l'angle droit.

## Question

Si $\dfrac{z_C - z_A}{z_B - z_A} = e^{i\pi/3}$, quelle est la nature du triangle $ABC$ ?

- [ ] Rectangle isocèle
- [x] Équilatéral
- [ ] Aplati
- [ ] Isocèle rectangle en $B$

> $AC = AB$ et l'angle en $A$ vaut $\dfrac{\pi}{3}$.

## Question

Quel est le point fixe de la transformation $f(z) = 2z + 3$ ?

- [ ] $z = 3$
- [x] $z = -3$
- [ ] $z = \dfrac{3}{2}$
- [ ] Il n'y en a pas

> $z = 2z + 3$ donne $z = -3$.

## Question

Quelle est la transformation $f(z) = z + 2 - i$ ?

- [ ] Une rotation
- [x] La translation de vecteur d'affixe $2 - i$
- [ ] Une homothétie de rapport $2$
- [ ] Une symétrie centrale

> $a = 1$ : il n'y a ni rotation ni homothétie.

## Question

Quelle est la transformation $f(z) = -z + 4$ ?

- [ ] La translation de vecteur $4$
- [x] La symétrie centrale de centre le point d'affixe $2$
- [ ] La rotation d'angle $\dfrac{\pi}{2}$
- [ ] L'homothétie de rapport $4$

> Son point fixe est $\dfrac{4}{1 - (-1)} = 2$, et $a = -1 = e^{i\pi}$.

## Question

Quelle est l'écriture complexe de la rotation de centre $O$ et d'angle $\dfrac{\pi}{2}$ ?

- [ ] $z' = -z$
- [x] $z' = iz$
- [ ] $z' = z + i$
- [ ] $z' = 2z$

> $e^{i\pi/2} = i$.

## Question

Quelle est l'image d'un cercle de rayon $2$ par $f(z) = 2iz + 1$ ?

- [ ] Un cercle de rayon $2$
- [x] Un cercle de rayon $4$
- [ ] Une droite
- [ ] Un cercle de rayon $1$

> Le rayon est multiplié par $|2i| = 2$.

## Question

Quelle est l'écriture complexe de l'homothétie de centre $O$ et de rapport $3$ ?

- [ ] $z' = z + 3$
- [x] $z' = 3z$
- [ ] $z' = 3iz$
- [ ] $z' = \dfrac{z}{3}$

> Le rapport réel $3$ n'introduit aucune rotation.

## Question

Quelle est l'écriture complexe de la rotation de centre $\Omega$ d'affixe $\omega$ et d'angle $\theta$ ?

- [ ] $z' = e^{i\theta}z + \omega$
- [x] $z' - \omega = e^{i\theta}(z - \omega)$
- [ ] $z' = \omega\,e^{i\theta}z$
- [ ] $z' - \omega = \theta(z - \omega)$

> Le centre est invariant et le vecteur $\vec{\Omega M}$ tourne de l'angle $\theta$.

## Question

Si $\dfrac{z_C - z_A}{z_B - z_A} = 3i$, que peut-on dire du triangle $ABC$ ?

- [ ] Il est équilatéral
- [x] Il est rectangle en $A$, avec $AC = 3AB$
- [ ] Il est isocèle en $A$
- [ ] $A$, $B$, $C$ sont alignés

> Le quotient est imaginaire pur : l'angle $(\vec{AB}, \vec{AC})$ vaut $\dfrac{\pi}{2}$, et son module $3$ donne $\dfrac{AC}{AB} = 3$.

## Question

Quel est le centre de la similitude $f(z) = (1 + i)z + 2$ ?

- [ ] Le point d'affixe $2$
- [ ] Le point d'affixe $-2$
- [x] Le point d'affixe $2i$
- [ ] L'origine

> Le centre est le point fixe : $\dfrac{2}{1 - (1 + i)} = \dfrac{2}{-i} = 2i$.

## Question

Quelle est l'affixe du centre de gravité du triangle de sommets d'affixes $0$, $3$ et $3i$ ?

- [ ] $3 + 3i$
- [x] $1 + i$
- [ ] $\dfrac{3 + 3i}{2}$
- [ ] $2 + 2i$

> $z_G = \dfrac{0 + 3 + 3i}{3} = 1 + i$.
