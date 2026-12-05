---
titre: "Sujet type BAC — Produit scalaire dans l'espace"
description: Sujet d’examen — angle, orthogonalité, distance point-droite et sphère.
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris la formule du produit scalaire en coordonnées avant tout calcul.
  - Pour un angle droit, choisis les vecteurs qui partent du sommet de l'angle.
  - Pour la sphère, complète les carrés en $x$, $y$ et $z$ puis isole $r^2$.
---

## Énoncé

**Partie A — Angle et orthogonalité (5 points)**

Soient $\vec{u}(1\,;\,2\,;\,2)$ et $\vec{v}(2\,;\,-1\,;\,2)$.

1. Calculer $\vec{u} \cdot \vec{v}$, $\lVert\vec{u}\rVert$ et $\lVert\vec{v}\rVert$. (1,5 pt)
2. En déduire $\cos\theta$ où $\theta = \widehat{(\vec{u}\,;\,\vec{v})}$, et donner l'angle $\theta$ en degrés (au dixième près). (1 pt)

3. Soient $A(1\,;\,2\,;\,1)$, $B(0\,;\,1\,;\,1)$, $C(1\,;\,0\,;\,3)$. Montrer que le triangle $ABC$ est rectangle en $B$. (2,5 pts)

**Partie B — Distance et sphère (5 points)**

4. Soit $(\Delta)$ la droite passant par $A(1\,;\,0\,;\,0)$ de vecteur directeur $\vec{d}(1\,;\,1\,;\,0)$. Calculer la distance du point $M(0\,;\,0\,;\,1)$ à la droite $(\Delta)$. (2,5 pts)

5. Donner le centre et le rayon de la sphère d'équation $x^2 + y^2 + z^2 + 4x - 2y + 6z + 12 = 0$. (2,5 pts)

## Solution

**1. Produit scalaire et normes (1,5 pt).**

$$
\vec{u} \cdot \vec{v} = 1 \times 2 + 2 \times (-1) + 2 \times 2 = 2 - 2 + 4 = \boxed{4}
$$
$$
\lVert\vec{u}\rVert = \sqrt{1 + 4 + 4} = \boxed{3}, \qquad \lVert\vec{v}\rVert = \sqrt{4 + 1 + 4} = \boxed{3}.
$$

**2. Angle (1 pt).**

$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} = \frac{4}{3 \times 3} = \boxed{\frac{4}{9}} \approx 0{,}444.
$$

Donc $\theta = \arccos\left(\dfrac{4}{9}\right) \approx \boxed{63{,}6°}$.

**3. Angle droit en $B$ (2,5 pts).**

On prend les vecteurs partant du sommet $B$ :
$$
\overrightarrow{BA} = (1 - 0\,;\,2 - 1\,;\,1 - 1) = (1\,;\,1\,;\,0), \qquad \overrightarrow{BC} = (1 - 0\,;\,0 - 1\,;\,3 - 1) = (1\,;\,-1\,;\,2).
$$

Leur produit scalaire :
$$
\overrightarrow{BA} \cdot \overrightarrow{BC} = 1 \times 1 + 1 \times (-1) + 0 \times 2 = 1 - 1 + 0 = \boxed{0}.
$$

Les deux vecteurs non nuls ont un produit scalaire nul : $(BA) \perp (BC)$. Le triangle $ABC$ est donc **rectangle en $B$** (2,5 pts).

**4. Distance point-droite (2,5 pts).**

$\overrightarrow{AM} = (0 - 1\,;\,0 - 0\,;\,1 - 0) = (-1\,;\,0\,;\,1)$, et $\lVert\overrightarrow{AM}\rVert^2 = 1 + 0 + 1 = 2$.

Composante scalaire de $\overrightarrow{AM}$ selon $\vec{d}$ :
$$
c = \frac{\overrightarrow{AM} \cdot \vec{d}}{\lVert\vec{d}\rVert} = \frac{-1 \times 1 + 0 \times 1 + 1 \times 0}{\sqrt{1^2 + 1^2}} = -\frac{1}{\sqrt{2}}, \qquad c^2 = \frac{1}{2}.
$$

D'après le théorème de Pythagore dans le triangle rectangle $AMH$ ($H$ projeté orthogonal de $M$) :
$$
d = \sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2} = \sqrt{2 - \frac{1}{2}} = \sqrt{\frac{3}{2}} = \boxed{\frac{\sqrt{6}}{2}} \approx 1,22 \ (2,5 \text{ pts}).
$$

**5. Centre et rayon de la sphère (2,5 pts).**

On complète les carrés :
$$
(x^2 + 4x) + (y^2 - 2y) + (z^2 + 6z) = -12
$$
$$
(x + 2)^2 - 4 + (y - 1)^2 - 1 + (z + 3)^2 - 9 = -12
$$
$$
(x + 2)^2 + (y - 1)^2 + (z + 3)^2 = 2.
$$

Le centre est $C(\boxed{-2\,;\,1\,;\,-3})$ et le rayon est $r = \sqrt{2}$ (le radicand $2 > 0$ : la sphère existe) (2,5 pts).

Vérification avec les formules : centre $\left(-\dfrac{4}{2}\,;\,-\dfrac{-2}{2}\,;\,-\dfrac{6}{2}\right) = (-2\,;\,1\,;\,-3)$ et $r = \sqrt{4 + 1 + 9 - 12} = \sqrt{2}$ ✓.

:::erreur Les erreurs qui coûtent des points
1. Oublier la troisième coordonnée dans le produit scalaire (ici $+ 2 \times 2$).
2. Prendre $\overrightarrow{AB}$ et $\overrightarrow{CB}$ (deux origines différentes) au lieu de $\overrightarrow{BA}$ et $\overrightarrow{BC}$.
3. Écrire $d = \lVert\overrightarrow{AM}\rVert - c$ au lieu de $\sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2}$.
4. Lire le centre de la sphère avec le mauvais signe : $(x + 2)^2$ donne $-2$.
:::
