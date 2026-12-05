---
titre: Orthogonalité et distances dans l'espace
difficulte: 1
type: entrainement
indices:
  - Produit scalaire dans l'espace : $x_1x_2 + y_1y_2 + z_1z_2$ (les trois coordonnées !).
  - Pour un angle droit, prends des vecteurs partant du sommet de l'angle.
  - Distance point-droite : calculer d'abord la composante $c = \dfrac{\overrightarrow{AM} \cdot \vec{v}}{\lVert\vec{v}\rVert}$, puis appliquer Pythagore.
---

## Énoncé

On donne les vecteurs $\vec{u}(1\,;\,2\,;\,-1)$, $\vec{v}(2\,;\,-1\,;\,0)$, $\vec{w}(2\,;\,1\,;\,2)$, les points $A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$, $C(0\,;\,1\,;\,1)$, et la droite $(\Delta)$ passant par $A$ de vecteur directeur $\vec{d}(1\,;\,1\,;\,0)$.

1. Calculer $\vec{u} \cdot \vec{v}$ et en déduire si $\vec{u}$ et $\vec{v}$ sont orthogonaux.
2. Calculer $\lVert\vec{w}\rVert$ puis $\cos\theta$, où $\theta = \widehat{(\vec{u}\,;\,\vec{w})}$.
3. Montrer que le triangle $ABC$ est rectangle en $B$.
4. Calculer la distance du point $M(0\,;\,0\,;\,1)$ à la droite $(\Delta)$.
5. Donner le centre et le rayon de la sphère d'équation $x^2 + y^2 + z^2 - 2x + 4y - 6z + 9 = 0$.

## Solution

**1. Produit scalaire et orthogonalité.**

$$
\vec{u} \cdot \vec{v} = 1 \times 2 + 2 \times (-1) + (-1) \times 0 = 2 - 2 + 0 = \boxed{0}.
$$

Le produit scalaire étant nul et aucun des vecteurs n'étant nul ($\lVert\vec{u}\rVert = \sqrt{6} \neq 0$), $\boxed{\vec{u} \perp \vec{v}}$.

**2. Norme et cosinus de l'angle.**

$$
\lVert\vec{w}\rVert = \sqrt{2^2 + 1^2 + 2^2} = \sqrt{4 + 1 + 4} = \boxed{3}.
$$

$$
\vec{u} \cdot \vec{w} = 1 \times 2 + 2 \times 1 + (-1) \times 2 = 2 + 2 - 2 = 2, \qquad \lVert\vec{u}\rVert = \sqrt{1 + 4 + 1} = \sqrt{6}.
$$

Donc
$$
\cos\theta = \frac{\vec{u} \cdot \vec{w}}{\lVert\vec{u}\rVert\,\lVert\vec{w}\rVert} = \frac{2}{3\sqrt{6}} = \frac{2\sqrt{6}}{18} = \boxed{\frac{\sqrt{6}}{9}}.
$$

Le cosinus est strictement positif : l'angle est aigu.

**3. Angle droit en $B$.**

On prend les deux vecteurs partant du sommet $B$ :
$$
\overrightarrow{BA} = (1 - 0\,;\,0 - 1\,;\,0 - 0) = (1\,;\,-1\,;\,0), \qquad \overrightarrow{BC} = (0 - 0\,;\,1 - 1\,;\,1 - 0) = (0\,;\,0\,;\,1).
$$

Leur produit scalaire :
$$
\overrightarrow{BA} \cdot \overrightarrow{BC} = 1 \times 0 + (-1) \times 0 + 0 \times 1 = \boxed{0}.
$$

Les deux vecteurs non nuls ont un produit scalaire nul : $(BA) \perp (BC)$. Donc $\boxed{ABC \text{ est rectangle en } B}$.

**4. Distance de $M$ à $(\Delta)$.**

$(\Delta)$ passe par $A(1\,;\,0\,;\,0)$ avec $\vec{d}(1\,;\,1\,;\,0)$, et $\overrightarrow{AM} = (0 - 1\,;\,0 - 0\,;\,1 - 0) = (-1\,;\,0\,;\,1)$.

Composante scalaire :
$$
c = \frac{\overrightarrow{AM} \cdot \vec{d}}{\lVert\vec{d}\rVert} = \frac{-1 \times 1 + 0 \times 1 + 1 \times 0}{\sqrt{2}} = -\frac{1}{\sqrt{2}}.
$$

D'après le théorème de Pythagore :
$$
d = \sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2} = \sqrt{2 - \frac{1}{2}} = \sqrt{\frac{3}{2}} = \boxed{\frac{\sqrt{6}}{2}} \approx 1,22.
$$

**5. Centre et rayon de la sphère.**

On complète les carrés :
$$
(x^2 - 2x) + (y^2 + 4y) + (z^2 - 6z) = -9
$$
$$
(x - 1)^2 - 1 + (y + 2)^2 - 4 + (z - 3)^2 - 9 = -9
$$
$$
(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 5.
$$

Le centre est $C(\boxed{1\,;\,-2\,;\,3})$ et le rayon est $r = \boxed{\sqrt{5}}$ (le radicand $5 > 0$ : c'est bien une sphère).

:::remarque Vérification
Réponses attendues : $\vec{u} \cdot \vec{v} = 0$ donc orthogonaux ; $\lVert\vec{w}\rVert = 3$ et $\cos\theta = \dfrac{\sqrt{6}}{9}$ ; triangle rectangle en $B$ ; $d = \dfrac{\sqrt{6}}{2}$ ; sphère de centre $(1\,;\,-2\,;\,3)$ et de rayon $\sqrt{5}$.
:::
