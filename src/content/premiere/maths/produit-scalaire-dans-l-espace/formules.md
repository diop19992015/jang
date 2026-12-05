## Définition et propriétés

:::formule Définition (loi des cosinus)
$$
\boxed{\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta} \qquad \theta = \widehat{(\vec{u}\,;\,\vec{v})}
$$
:::

:::formule Propriétés
- $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ;
- $(\vec{u} + \vec{w}) \cdot \vec{v} = \vec{u} \cdot \vec{v} + \vec{w} \cdot \vec{v}$ ;
- $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$ ;
- $\lVert\vec{u} + \vec{v}\rVert^2 = \lVert\vec{u}\rVert^2 + 2\,\vec{u} \cdot \vec{v} + \lVert\vec{v}\rVert^2$.
:::

## Expression analytique

:::formule Produit scalaire en coordonnées (repère orthonormé)
$$
\boxed{\vec{u}(x_1\,;\,y_1\,;\,z_1) \cdot \vec{v}(x_2\,;\,y_2\,;\,z_2) = x_1x_2 + y_1y_2 + z_1z_2}
$$
:::

:::formule Norme et distance
$$
\boxed{\lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2}} \qquad \overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}
$$
:::

:::formule Cosinus de l'angle
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} \qquad \theta \in [0\,;\,\pi]
$$
:::

:::remarque Valeurs remarquables de $\cos\theta$
- $\cos\theta = 0 \Rightarrow \theta = 90°$ (orthogonalité) ;
- $\cos\theta = 1 \Rightarrow \theta = 0°$ (mêmes sens) ;
- $\cos\theta = -1 \Rightarrow \theta = 180°$ (sens contraires).
:::

## Orthogonalité

:::formule Critère
$$
\boxed{\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0 \iff x_1x_2 + y_1y_2 + z_1z_2 = 0}
$$
:::

:::formule Projection orthogonale
$$
\text{proj}_{\vec{v}}\,\vec{u} = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert^2}\,\vec{v} \qquad \text{composante : } c = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert}
$$
:::

:::formule Distance d'un point à une droite de l'espace
$$
\boxed{d\big(M\,;\,(\Delta)\big) = \sqrt{\lVert\overrightarrow{AM}\rVert^2 - \left(\frac{\overrightarrow{AM} \cdot \vec{v}}{\lVert\vec{v}\rVert}\right)^2}}
$$

$(\Delta)$ passe par $A$, de vecteur directeur $\vec{v}$.
:::

:::methode Prouver un angle droit dans l'espace
1. Choisir les deux vecteurs **partant du sommet** de l'angle.
2. Calculer le produit scalaire en coordonnées.
3. Résultat $0$ (vecteurs non nuls) $\Rightarrow$ angle droit.
:::

## Sphère

:::formule Équation de la sphère
$$
\boxed{(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2} \qquad C(a\,;\,b\,;\,c)
$$
:::

:::formule Forme développée
$x^2 + y^2 + z^2 + Dx + Ey + Fz + G = 0$ : centre $\left(-\dfrac{D}{2}\,;\,-\dfrac{E}{2}\,;\,-\dfrac{F}{2}\right)$ et
$$
r = \sqrt{\frac{D^2}{4} + \frac{E^2}{4} + \frac{F^2}{4} - G}
$$

- radicand $> 0$ : sphère ; $= 0$ : un point ; $< 0$ : ensemble vide.
:::

:::exemple
$x^2 + y^2 + z^2 - 4x + 6y - 8z + 9 = 0$ : centre $(2\,;\,-3\,;\,4)$, $r^2 = 4 + 9 + 16 - 9 = 20$, donc $r = 2\sqrt{5}$.
:::

## À mémoriser absolument

- $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta = x_1x_2 + y_1y_2 + z_1z_2$.
- $\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$ : vecteurs de même origine.
- $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\lVert\vec{v}\rVert}$ avec $\theta \in [0\,;\,\pi]$.
- Distance point-droite : $\sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2}$, jamais $\lVert\overrightarrow{AM}\rVert - c$.
- Sphère : $(x-a)^2 + (y-b)^2 + (z-c)^2 = r^2$ ; centre = opposé des coefficients, $r$ = racine du radicand.
