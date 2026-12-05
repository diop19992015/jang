---
titre: "L’outil métrique : produit scalaire"
accroche: Distance d’un point à une droite · Lignes de niveau · Cercle · Produit scalaire dans l’espace
series: S2, S4, S5
ordre: 46
duree: 45
demo: false
statut: publie
objectifs:
  - Distance d’un point à une droite
  - Lignes de niveau
  - Cercle
  - Produit scalaire dans l’espace
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le produit scalaire est l'outil de distance par excellence du BAC : distance d'un point à une droite, orthogonalité, angles et longueurs s'y traitent tous ensemble. S'y ajoutent deux classiques : l'équation du cercle (centre et rayon à partir d'une équation du second degré) et les lignes de niveau, qui préparent l'étude des fonctions de deux variables. Une question de ce type tombe presque chaque année pour 2 à 4 points.
:::

## Rappels : le produit scalaire dans le plan

:::formule Définitions
Pour deux vecteurs $\vec{u}$ et $\vec{v}$ du plan :
$$
\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta \qquad \text{avec } \theta = \widehat{(\vec{u}\,;\,\vec{v})}
$$

Si $\vec{u}(x_1\,;\,y_1)$ et $\vec{v}(x_2\,;\,y_2)$ :
$$
\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2
$$

Propriétés : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ; $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ ; $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$.
:::

:::formule Cosinus de l'angle et orthogonalité
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} \qquad \vec{u} \neq \vec{0}, \ \vec{v} \neq \vec{0}
$$

$$
\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0
$$
:::

:::exemple Calculs de base
$\vec{u}(1\,;\,2)$, $\vec{v}(3\,;\,-1)$ :
$$
\vec{u} \cdot \vec{v} = 1 \times 3 + 2 \times (-1) = 3 - 2 = 1.
$$

$\lVert\vec{u}\rVert = \sqrt{1^2+2^2} = \sqrt{5}$, $\lVert\vec{v}\rVert = \sqrt{9+1} = \sqrt{10}$, donc
$$
\cos\theta = \frac{1}{\sqrt{5}\sqrt{10}} = \frac{1}{\sqrt{50}} = \frac{1}{5\sqrt{2}} = \frac{\sqrt{2}}{10}.
$$
:::

## Distance d'un point à une droite

:::definition Projection orthogonale
Soit $(\Delta)$ une droite du plan et $M$ un point. Le **projeté orthogonal** $H$ de $M$ sur $(\Delta)$ est le point de $(\Delta)$ tel que $(MH) \perp (\Delta)$. La distance demandée est $d(M\,;\,(\Delta)) = \overline{MH}$.
:::

:::formule Distance point-droite
Soit $(\Delta)$ passant par un point $A$ de vecteur directeur $\vec{u}(a\,;\,b)$ et $M$ un point du plan. En notant $\vec{u}^{\perp} = (-b\,;\,a)$ (un vecteur orthogonal à $\vec{u}$) :
$$
\boxed{d\big(M\,;\,(\Delta)\big) = \frac{\lvert \overrightarrow{AM} \cdot \vec{u}^{\perp} \rvert}{\lVert\vec{u}\rVert}}
$$

Si $(\Delta)$ a pour équation $ax + by + c = 0$ et $M(x_0\,;\,y_0)$ :
$$
\boxed{d\big(M\,;\,(\Delta)\big) = \frac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2 + b^2}}}
$$
:::

:::methode Calculer une distance point-droite
1. Écrire la droite sous forme d'équation $ax+by+c=0$ (ou repérer un point et un vecteur directeur).
2. Appliquer la formule : numérateur = valeur absolue, dénominateur = norme du vecteur directeur.
3. Simplifier le résultat et **vérifier le signe** : une distance est toujours $\geq 0$.
:::

:::exemple Application de la formule
Distance de $M(2\,;\,6)$ à la droite $3x + 4y - 10 = 0$ :
$$
d = \frac{\lvert 3 \times 2 + 4 \times 6 - 10 \rvert}{\sqrt{3^2 + 4^2}} = \frac{\lvert 6 + 24 - 10 \rvert}{5} = \frac{20}{5} = \boxed{4}.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la **valeur absolue** au numérateur : une distance ne peut pas être négative.
2. Diviser par $\sqrt{a^2+b^2}$ sans le développer : $\sqrt{3^2+4^2} = 5$, pas $7$.
3. Négliger la constante $c$ de l'équation de la droite.
:::

## Lignes de niveau

:::definition Ligne de niveau
Soit $f$ une fonction de deux variables réelles. La **ligne de niveau de valeur $c$** est l'ensemble des points du plan où $f$ prend la valeur $c$ :
$$
\mathcal{L}_c = \big\{ (x\,;\,y) \ : \ f(x\,;\,y) = c \big\}.
$$

Elle se représente dans le plan : c'est la trace sur le plan $z = c$ de la surface $z = f(x\,;\,y)$.
:::

:::formule Exemples de lignes de niveau
| Fonction | Ligne de niveau de valeur $c$ | Nature |
| --- | --- | --- |
| $f(x\,;\,y) = x^2 + y^2$ | $x^2 + y^2 = c$ | cercle (vide si $c < 0$, point si $c = 0$) |
| $f(x\,;\,y) = ax + by$ | $ax + by = c$ | droite ; les lignes de niveau sont **parallèles** |
| $f(x\,;\,y) = x + y$ | $x + y = c$ | droite de coefficient directeur $-1$ |
:::

:::remarque Propriétés à connaître
- Deux lignes de niveau de valeurs **différentes ne se coupent jamais** : un même point ne peut pas avoir deux images.
- Pour $f$ affine, le vecteur $(a\,;\,b)$ est **orthogonal** à toutes les lignes de niveau $ax+by=c$.
- Plus les lignes de niveau sont serrées, plus la fonction varie vite dans cette zone.
:::

:::exemple Décrire une ligne de niveau
Soit $f(x\,;\,y) = x^2 + y^2$. La ligne de niveau de valeur $9$ est $x^2 + y^2 = 9$ : c'est le **cercle de centre $O(0\,;\,0)$ et de rayon $3$**. La ligne de niveau de valeur $-1$ est vide, car $x^2+y^2 \geq 0$ pour tout point du plan.
:::

## Cercle

:::definition Équation d'un cercle
Le cercle de centre $C(a\,;\,b)$ et de rayon $r > 0$ est l'ensemble des points $M(x\,;\,y)$ tels que $\overline{CM} = r$, c'est-à-dire
$$
\boxed{(x - a)^2 + (y - b)^2 = r^2}
$$
:::

:::formule Forme développée et centre / rayon
En développant :
$$
x^2 + y^2 - 2ax - 2by + (a^2 + b^2 - r^2) = 0
$$

Réciproquement, une équation $x^2 + y^2 + Dx + Ey + F = 0$ représente :
- un **cercle** de centre $\left(-\dfrac{D}{2}\,;\,-\dfrac{E}{2}\right)$ et de rayon $r = \sqrt{\dfrac{D^2}{4} + \dfrac{E^2}{4} - F}$ si $\dfrac{D^2}{4} + \dfrac{E^2}{4} - F > 0$ ;
- un **point unique** si $\dfrac{D^2}{4} + \dfrac{E^2}{4} - F = 0$ ;
- un **ensemble vide** si $\dfrac{D^2}{4} + \dfrac{E^2}{4} - F < 0$.
:::

:::methode Passer de l'équation développée au centre et au rayon
1. Regrouper les termes en $x$ et les termes en $y$.
2. **Compléter le carré** : $x^2 + Dx = \left(x + \dfrac{D}{2}\right)^2 - \dfrac{D^2}{4}$.
3. Identifier l'équation sous la forme $(x-a)^2 + (y-b)^2 = r^2$.
4. Lire le centre et le rayon, puis vérifier que $r^2 > 0$.
:::

:::exemple Équation développée
Étudions $x^2 + y^2 - 4x + 6y - 12 = 0$.
$$
(x^2 - 4x) + (y^2 + 6y) = 12 \quad \Longrightarrow \quad (x - 2)^2 - 4 + (y + 3)^2 - 9 = 12
$$
$$
(x - 2)^2 + (y + 3)^2 = 25 = 5^2.
$$

Donc c'est le cercle de centre $C(2\,;\,-3)$ et de rayon $r = 5$.
:::

:::erreur Erreurs fréquentes sur le cercle
1. Lire le centre $(2\,;\,-3)$ comme $(-2\,;\,3)$ : dans $(x-a)^2$, le centre est l'**opposé** du coefficient de $x$.
2. Donner $r = 25$ au lieu de $r = 5$ : il ne faut pas oublier de prendre la racine carrée de $r^2$.
3. Oublier d'isoler la constante : $r^2$ se lit après avoir déplacé les termes du second degré.
:::

## Produit scalaire dans l'espace

:::formule Définition et expression analytique
Pour deux vecteurs $\vec{u}$ et $\vec{v}$ de l'espace :
$$
\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta
$$

Si $\vec{u}(x_1\,;\,y_1\,;\,z_1)$ et $\vec{v}(x_2\,;\,y_2\,;\,z_2)$ :
$$
\boxed{\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2 + z_1z_2}
$$

Toutes les propriétés du plan restent valables : commutativité, distributivité, $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$.
:::

:::formule Orthogonalité et norme dans l'espace
$$
\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0 \qquad \lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2}
$$

La distance entre $A(x_A\,;\,y_A\,;\,z_A)$ et $B(x_B\,;\,y_B\,;\,z_B)$ est
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}.
$$
:::

:::exemple Orthogonalité dans l'espace
$\vec{u}(1\,;\,2\,;\,-1)$ et $\vec{v}(2\,;\,-1\,;\,0)$ :
$$
\vec{u} \cdot \vec{v} = 1 \times 2 + 2 \times (-1) + (-1) \times 0 = 2 - 2 + 0 = 0.
$$

Le produit scalaire étant nul et aucun vecteur n'étant nul, $\boxed{\vec{u} \perp \vec{v}}$.
:::

## Ce qu'il faut retenir

- $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta = x_1x_2 + y_1y_2$ (dans l'espace : $+ z_1z_2$).
- $\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$ ; $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\lVert\vec{v}\rVert}$.
- Distance point-droite : $d = \dfrac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2+b^2}}$, toujours avec une valeur absolue.
- Lignes de niveau : $f(x\,;\,y) = c$ ; deux niveaux différents ne se coupent pas ; pour $f$ affine, elles sont parallèles.
- Cercle : $(x-a)^2 + (y-b)^2 = r^2$ ; centre $\left(-\dfrac{D}{2}\,;\,-\dfrac{E}{2}\right)$ et $r = \sqrt{\dfrac{D^2}{4} + \dfrac{E^2}{4} - F}$ pour $x^2+y^2+Dx+Ey+F=0$.
- Compléter le carré reste la méthode incontournable pour passer d'une équation développée au centre et au rayon.
