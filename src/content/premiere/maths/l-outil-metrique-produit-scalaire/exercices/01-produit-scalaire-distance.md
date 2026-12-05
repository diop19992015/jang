---
titre: Produit scalaire, distance et cercle
difficulte: 1
type: entrainement
indices:
  - Le produit scalaire en coordonnées est $x_1x_2 + y_1y_2$ (et $+z_1z_2$ dans l'espace).
  - Pour la distance, mets la droite sous la forme $ax+by+c=0$ puis applique la formule avec valeur absolue.
  - Pour le cercle, complète le carré : $(x-a)^2 = x^2 - 2ax + a^2$.
---

## Énoncé

On donne les vecteurs $\vec{u}(1\,;\,2)$, $\vec{v}(3\,;\,-1)$, $\vec{a}(3\,;\,-4)$, $\vec{b}(4\,;\,3)$, la droite $(\Delta)$ d'équation $3x - 4y + 5 = 0$ et le point $M(5\,;\,0)$.

1. Calculer $\vec{u} \cdot \vec{v}$, $\lVert\vec{u}\rVert$, $\lVert\vec{v}\rVert$ puis $\cos\theta$ où $\theta = \widehat{(\vec{u}\,;\,\vec{v})}$.
2. Montrer, en calculant le produit scalaire, que $\vec{a}$ et $\vec{b}$ sont orthogonaux.
3. Calculer la distance de $M$ à la droite $(\Delta)$.
4. Donner le centre et le rayon du cercle d'équation $x^2 + y^2 + 2x - 6y + 1 = 0$.
5. Dans l'espace, on donne $\vec{p}(1\,;\,2\,;\,2)$ et $\vec{q}(2\,;\,-1\,;\,0)$. Calculer $\vec{p} \cdot \vec{q}$, puis dire si $\vec{p}$ et $\vec{q}$ sont orthogonaux et calculer $\lVert\vec{p}\rVert$.

## Solution

**1. Produit scalaire et angle.**

$$
\vec{u} \cdot \vec{v} = 1 \times 3 + 2 \times (-1) = 3 - 2 = \boxed{1}.
$$

$$
\lVert\vec{u}\rVert = \sqrt{1^2 + 2^2} = \sqrt{5}, \qquad \lVert\vec{v}\rVert = \sqrt{3^2 + (-1)^2} = \sqrt{10}.
$$

D'après $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert}$ :
$$
\cos\theta = \frac{1}{\sqrt{5} \times \sqrt{10}} = \frac{1}{\sqrt{50}} = \frac{1}{5\sqrt{2}} = \boxed{\frac{\sqrt{2}}{10}}.
$$

Comme $0 < \dfrac{\sqrt{2}}{10} < 1$, l'angle est bien aigu, ce qui est cohérent avec un produit scalaire positif.

**2. Orthogonalité de $\vec{a}$ et $\vec{b}$.**

$$
\vec{a} \cdot \vec{b} = 3 \times 4 + (-4) \times 3 = 12 - 12 = \boxed{0}.
$$

Le produit scalaire étant nul et aucun des vecteurs n'étant nul ($\lVert\vec{a}\rVert = 5 \neq 0$), $\boxed{\vec{a} \perp \vec{b}}$.

**3. Distance de $M$ à $(\Delta)$.**

La droite est déjà sous la forme $ax + by + c = 0$ avec $a = 3$, $b = -4$, $c = 5$. Pour $M(5\,;\,0)$ :
$$
d\big(M\,;\,(\Delta)\big) = \frac{\lvert 3 \times 5 + (-4) \times 0 + 5 \rvert}{\sqrt{3^2 + (-4)^2}} = \frac{\lvert 15 + 0 + 5 \rvert}{\sqrt{25}} = \frac{20}{5} = \boxed{4}.
$$

La valeur absolue est indispensable : sans elle, on aurait pu trouver $4$ par hasard, mais un numérateur négatif donnerait une « distance » négative, impossible.

**4. Centre et rayon du cercle.**

On regroupe les termes en $x$ et en $y$, puis on complète le carré :
$$
(x^2 + 2x) + (y^2 - 6y) = -1, \qquad (x + 1)^2 - 1 + (y - 3)^2 - 9 = -1.
$$
$$
(x + 1)^2 + (y - 3)^2 = 9 = 3^2.
$$

Donc le centre est $C(\boxed{-1\,;\,3})$ et le rayon est $r = \boxed{3}$.

Vérification avec la formule : centre $\left(-\dfrac{D}{2}\,;\,-\dfrac{E}{2}\right) = \left(-\dfrac{2}{2}\,;\,-\dfrac{-6}{2}\right) = (-1\,;\,3)$ et $r = \sqrt{1 + 9 - 1} = \sqrt{9} = 3$ ✓.

**5. Produit scalaire dans l'espace.**

$$
\vec{p} \cdot \vec{q} = 1 \times 2 + 2 \times (-1) + 2 \times 0 = 2 - 2 + 0 = \boxed{0}.
$$

Les deux vecteurs non nuls ont un produit scalaire nul : $\boxed{\vec{p} \perp \vec{q}}$.

De plus, $\lVert\vec{p}\rVert = \sqrt{1^2 + 2^2 + 2^2} = \boxed{3}$.

:::remarque Vérification
Réponses attendues : $\vec{u} \cdot \vec{v} = 1$, $\cos\theta = \dfrac{\sqrt{2}}{10}$ ; $\vec{a} \cdot \vec{b} = 0$ donc orthogonaux ; $d = 4$ ; centre $(-1\,;\,3)$ et rayon $3$ ; $\vec{p} \cdot \vec{q} = 0$ donc orthogonaux et $\lVert\vec{p}\rVert = 3$.
:::
