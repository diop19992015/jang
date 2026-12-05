## Produit scalaire dans le plan

:::formule Définition géométrique
$$
\boxed{\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta} \qquad \theta = \widehat{(\vec{u}\,;\,\vec{v})}
$$
:::

:::formule Expression analytique
$$
\vec{u}(x_1\,;\,y_1), \ \vec{v}(x_2\,;\,y_2) \qquad \boxed{\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2}
$$
:::

:::formule Propriétés
- $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ (commutativité) ;
- $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ (distributivité) ;
- $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$ ;
- $\lambda\vec{u} \cdot \vec{v} = \lambda (\vec{u} \cdot \vec{v})$.
:::

:::formule Cosinus de l'angle et orthogonalité
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} \qquad \vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0 \ (\vec{u}, \vec{v} \neq \vec{0})
$$
:::

## Distances

:::formule Distance d'un point à une droite
$$
\boxed{d\big(M(x_0\,;\,y_0)\,;\, (ax+by+c=0)\big) = \frac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2 + b^2}}}
$$
:::

:::formule Version vecteurs
$(\Delta)$ passe par $A$ et a pour vecteur directeur $\vec{u}(a\,;\,b)$, avec $\vec{u}^{\perp} = (-b\,;\,a)$ :
$$
d\big(M\,;\,(\Delta)\big) = \frac{\lvert \overrightarrow{AM} \cdot \vec{u}^{\perp} \rvert}{\lVert\vec{u}\rVert}
$$
:::

:::formule Distance entre deux points
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} \qquad \text{(espace : } +\, (z_B - z_A)^2 \text{)}
$$
:::

:::remarque Vérifications rapides
- $\sqrt{3^2 + 4^2} = 5$ : c'est la plus classique.
- La distance d'un point **de la droite** vaut $0$ : $ax_0 + by_0 + c = 0$.
- La distance est toujours positive : valeur absolue obligatoire.
:::

## Lignes de niveau

:::formule Définition
$$
\mathcal{L}_c = \big\{ (x\,;\,y) \ : \ f(x\,;\,y) = c \big\}
$$
:::

| Fonction $f$ | Ligne de niveau de valeur $c$ | Courbe |
| --- | --- | --- |
| $x^2 + y^2$ | $x^2 + y^2 = c$ | cercle de rayon $\sqrt{c}$ (vide si $c < 0$) |
| $ax + by$ | $ax + by = c$ | droite ; niveaux parallèles |
| $x + y$ | $x + y = c$ | droite de pente $-1$ |

:::remarque Propriétés
Deux lignes de niveau de valeurs différentes **ne se coupent jamais**. Pour $f$ affine, le vecteur $(a\,;\,b)$ est orthogonal à toutes les lignes de niveau.
:::

## Cercle

:::formule Équation canonique
$$
\boxed{(x - a)^2 + (y - b)^2 = r^2} \qquad \text{centre } C(a\,;\,b), \ \text{rayon } r > 0
$$
:::

:::formule Forme développée → centre et rayon
Pour $x^2 + y^2 + Dx + Ey + F = 0$ :
$$
C\left(-\frac{D}{2}\,;\,-\frac{E}{2}\right) \qquad r = \sqrt{\frac{D^2}{4} + \frac{E^2}{4} - F}
$$

- radicand $> 0$ : cercle ; $= 0$ : un point ; $< 0$ : ensemble vide.
:::

:::methode Complétion de carré
1. Regrouper : $(x^2 + Dx) + (y^2 + Ey) = -F$.
2. Compléter : $x^2 + Dx = \left(x + \dfrac{D}{2}\right)^2 - \dfrac{D^2}{4}$.
3. Isoler : $(x-a)^2 + (y-b)^2 = r^2$, puis vérifier $r^2 > 0$.
:::

:::exemple
$x^2 + y^2 - 4x + 6y - 12 = 0$ : centre $(2\,;\,-3)$, $r^2 = 4 + 9 + 12 = 25$, donc $r = 5$.
:::

## Produit scalaire dans l'espace

:::formule Expression analytique
$$
\boxed{\vec{u}(x_1\,;\,y_1\,;\,z_1) \cdot \vec{v}(x_2\,;\,y_2\,;\,z_2) = x_1x_2 + y_1y_2 + z_1z_2}
$$
:::

:::formule Norme et orthogonalité
$$
\lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2} \qquad \vec{u} \perp \vec{v} \iff x_1x_2 + y_1y_2 + z_1z_2 = 0
$$
:::

:::remarque Mêmes propriétés
Communautativité, distributivité et $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$ restent valables dans l'espace : toutes les méthodes du plan s'y transposent.
:::

## À mémoriser absolument

- $\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2 (+ z_1z_2)$ et $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta$.
- $\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$.
- $d = \dfrac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2+b^2}}$ : absolue au numérateur, racine au dénominateur.
- Cercle : $(x-a)^2 + (y-b)^2 = r^2$ ; centre $= -\dfrac{D}{2}$, $r = \sqrt{\dfrac{D^2}{4} + \dfrac{E^2}{4} - F}$.
- Ligne de niveau : poser $f(x\,;\,y) = c$ et reconnaître la courbe.
