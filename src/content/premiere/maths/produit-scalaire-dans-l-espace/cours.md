---
titre: Produit scalaire dans l’espace
accroche: Orthogonalité · Expression analytique
series: S1, S3, STIDD
ordre: 19
duree: 45
demo: false
statut: publie
objectifs:
  - Orthogonalité
  - Expression analytique
partie: Géométrie dans l’espace
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Dans les séries expertes (S1, S3), le produit scalaire dans l'espace est l'outil qui traite d'un seul coup les angles, les longueurs, les perpendicularités et les distances dans un repère. Les questions d'orthogonalité (« montrer que $(AB) \perp (BC)$ ») et d'expression analytique tombent presque chaque année, seules ou en préalable à une étude de sphère ou à un calcul de distance. La démonstration de la définition par la loi des cosinus est elle-même un classique de contrôle.
:::

## Le produit scalaire dans l'espace

:::formule Définition (loi des cosinus)
Soient $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls de l'espace et $\theta = \widehat{(\vec{u}\,;\,\vec{v})}$. On appelle **produit scalaire** :
$$
\boxed{\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta}
$$

*Démonstration.* Soient $O$, $U$, $V$ tels que $\overrightarrow{OU} = \vec{u}$ et $\overrightarrow{OV} = \vec{v}$. La loi des cosinus dans le triangle $OUV$ donne $\overline{UV}^2 = \lVert\vec{u}\rVert^2 + \lVert\vec{v}\rVert^2 - 2\lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta$. Or $\vec{u} - \vec{v} = \overrightarrow{VU}$ et, en développant $\lVert\vec{u} - \vec{v}\rVert^2$ (développement du carré du vecteur), on obtient le même développement moins $2\,\vec{u} \cdot \vec{v}$ : l'identification des deux expressions donne la formule.
:::

:::formule Propriétés algébriques
Pour $\vec{u}$, $\vec{v}$, $\vec{w}$ de l'espace et $\lambda \in \mathbb{R}$ :
$$
\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u} \qquad (\vec{u} + \vec{w}) \cdot \vec{v} = \vec{u} \cdot \vec{v} + \vec{w} \cdot \vec{v}
$$

$$
\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2 \qquad \lVert\vec{u} + \vec{v}\rVert^2 = \lVert\vec{u}\rVert^2 + 2\,\vec{u} \cdot \vec{v} + \lVert\vec{v}\rVert^2
$$
:::

:::remarque Le cas du plan
Ces propriétés sont **exactement** celles du plan : tout ce qui s'y démontre (formules de calcul, critères d'orthogonalité) se transpose dans l'espace sans changer.
:::

## Expression analytique

:::formule Dans un repère orthonormé
Soit $(O\,;\,\vec{e_1}\,;\,\vec{e_2}\,;\,\vec{e_3})$ un repère **orthonormé** et $\vec{u}(x_1\,;\,y_1\,;\,z_1)$, $\vec{v}(x_2\,;\,y_2\,;\,z_2)$ :
$$
\boxed{\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2 + z_1z_2}
$$

Conséquences :
$$
\lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2} \qquad \overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}
$$
:::

:::remarque D'où vient cette formule ?
Dans un repère orthonormé, $\vec{e_i} \cdot \vec{e_j} = 1$ si $i = j$ et $0$ sinon. En développant $\vec{u} \cdot \vec{v} = (x_1\vec{e_1} + y_1\vec{e_2} + z_1\vec{e_3}) \cdot (x_2\vec{e_1} + y_2\vec{e_2} + z_2\vec{e_3})$ par bilinéarité, seules les produits alignés subsistent : il reste $x_1x_2 + y_1y_2 + z_1z_2$.
:::

:::exemple Angle de deux vecteurs
$\vec{u}(1\,;\,2\,;\,2)$ et $\vec{v}(2\,;\,-1\,;\,2)$ :
$$
\vec{u} \cdot \vec{v} = 2 - 2 + 4 = 4, \qquad \lVert\vec{u}\rVert = \sqrt{1 + 4 + 4} = 3, \qquad \lVert\vec{v}\rVert = \sqrt{4 + 1 + 4} = 3.
$$
$$
\cos\theta = \frac{4}{3 \times 3} = \frac{4}{9}, \qquad \theta = \arccos\frac{4}{9} \approx 63{,}6°.
$$
:::

## Orthogonalité

:::formule Critère d'orthogonalité
$$
\boxed{\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0} \qquad \text{soit} \qquad x_1x_2 + y_1y_2 + z_1z_2 = 0
$$

Deux droites de l'espace sont **perpendiculaires** si leurs vecteurs directeurs sont orthogonaux.
:::

:::methode Montrer que deux droites sont perpendiculaires
1. Choisir deux vecteurs **de même origine** sur chaque droite (point du sommet de l'angle).
2. Calculer leur produit scalaire en coordonnées.
3. Si le résultat est $0$ et que les vecteurs ne sont pas nuls, conclure : droites perpendiculaires, angle droit.
:::

:::exemple Angle droit
$A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$, $C(0\,;\,1\,;\,1)$ :
$$
\overrightarrow{BA} = (1\,;\,-1\,;\,0), \qquad \overrightarrow{BC} = (0\,;\,0\,;\,1), \qquad \overrightarrow{BA} \cdot \overrightarrow{BC} = 0 + 0 + 0 = 0.
$$

Les vecteurs non nuls étant orthogonaux, $\boxed{(BA) \perp (BC)}$ : le triangle $ABC$ est **rectangle en $B$**.
:::

:::formule Projection orthogonale
La projection du vecteur $\vec{u}$ sur la direction de $\vec{v}$ ($\vec{v} \neq \vec{0}$) est
$$
\text{proj}_{\vec{v}}\,\vec{u} = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert^2}\,\vec{v}, \qquad \text{composante : } \text{comp}_{\vec{v}}\,\vec{u} = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert}.
$$
:::

:::formule Distance d'un point à une droite de l'espace
Soit $(\Delta)$ passant par $A$, de vecteur directeur $\vec{v}$, et $M$ un point. En posant $c = \text{comp}_{\vec{v}}\,\overrightarrow{AM}$ (composante scalaire), le théorème de Pythagore donne
$$
\boxed{d\big(M\,;\,(\Delta)\big) = \sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2}}
$$
:::

:::exemple Distance dans l'espace
$(\Delta)$ passe par $A(1\,;\,0\,;\,0)$ avec $\vec{v}(1\,;\,1\,;\,0)$, et $M(0\,;\,0\,;\,1)$. On a $\overrightarrow{AM} = (-1\,;\,0\,;\,1)$ :
$$
c = \frac{\overrightarrow{AM} \cdot \vec{v}}{\lVert\vec{v}\rVert} = \frac{-1 + 0 + 0}{\sqrt{2}} = -\frac{1}{\sqrt{2}}, \qquad \lVert\overrightarrow{AM}\rVert^2 = 2.
$$
$$
d = \sqrt{2 - \frac{1}{2}} = \sqrt{\frac{3}{2}} = \boxed{\frac{\sqrt{6}}{2}} \approx 1,22.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert + \lVert\vec{v}\rVert$ ou oublier le cosinus dans la définition.
2. Utiliser deux vecteurs de **points différents** pour prouver un angle droit : il faut une origine commune (le sommet).
3. Diviser par $\lVert\vec{v}\rVert$ au lieu de $\lVert\vec{v}\rVert^2$ dans la projection.
4. Dans la distance, soustraire la composante **sans la mettre au carré**.
:::

## Application : la sphère

:::formule Équation de la sphère
La sphère de centre $C(a\,;\,b\,;\,c)$ et de rayon $r$ est le lieu des points $M$ tels que $\overline{CM} = r$, c'est-à-dire
$$
\boxed{(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2}
$$

Écriture vectorielle : $(\overrightarrow{CM})^2 = r^2$, ou $\overrightarrow{CM} \cdot \overrightarrow{CM} = r^2$.
:::

:::exemple Centre et rayon d'une sphère
Étudions $x^2 + y^2 + z^2 - 4x + 6y - 8z + 9 = 0$. On complète les carrés :
$$
(x - 2)^2 - 4 + (y + 3)^2 - 9 + (z - 4)^2 - 16 + 9 = 0
$$
$$
(x - 2)^2 + (y + 3)^2 + (z - 4)^2 = 20.
$$

Donc le centre est $C(\boxed{2\,;\,-3\,;\,4})$ et le rayon est $r = \sqrt{20} = \boxed{2\sqrt{5}}$.
:::

:::piege Attention aux signes
Comme pour le cercle, le centre s'lit avec l'**opposé** du coefficient : $(x - 2)^2$ donne $+2$ en abscisse, $(y + 3)^2$ donne $-3$. Et ne pas oublier la racine carrée pour $r$.
:::

## Ce qu'il faut retenir

- $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta$ (défini via la loi des cosinus), propriétés : commutativité, distributivité, $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$.
- Dans un repère orthonormé : $\vec{u} \cdot \vec{v} = x_1x_2 + y_1y_2 + z_1z_2$ et $\lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2}$.
- $\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$ : toujours des vecteurs de **même origine** pour un angle droit.
- Projection : $\text{proj}_{\vec{v}}\vec{u} = \dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert^2}\vec{v}$ ; distance point-droite : $\sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2}$.
- Sphère : $(x-a)^2 + (y-b)^2 + (z-c)^2 = r^2$, obtenue par complétion de carrés.
