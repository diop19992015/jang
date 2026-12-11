---
titre: Vecteurs dans l’espace
accroche: Colinéarité et coplanarité · Bases, repères et coordonnées
series: S1, S3, STIDD
ordre: 18
duree: 45
demo: false
statut: publie
objectifs:
  - Colinéarité et coplanarité
  - Bases, repères et coordonnées
partie: Géométrie dans l’espace
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre pose le vocabulaire de toute la géométrie de l'espace : coordonnées, repères, critères d'alignement et de coplanarité. Ces questions reviennent chaque année au BAC des séries expertes, en début d'exercice (« donner les coordonnées », « montrer que les points sont alignés ») et servent de socle au produit scalaire et aux équations de droites et de plans. Une base mal posée fait échouer tout le reste de la copie.
:::

## Rappels : les vecteurs de l'espace

:::formule Opérations de base
Dans l'espace, un vecteur s'écrit $\vec{u}(x\,;\,y\,;\,z)$ :
- **égalité** : $\vec{u} = \vec{v} \iff$ mêmes coordonnées ;
- **somme** : $\vec{u}(x_1\,;\,y_1\,;\,z_1) + \vec{v}(x_2\,;\,y_2\,;\,z_2) = (x_1 + x_2\,;\,y_1 + y_2\,;\,z_1 + z_2)$ ;
- **multiple** : $\lambda\vec{u} = (\lambda x\,;\,\lambda y\,;\,\lambda z)$ ;
- **relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
:::

:::formule Coordonnées d'un vecteur et d'un point
$$
\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A), \qquad M\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\,;\,\frac{z_A + z_B}{2}\right) \text{ (milieu de } [AB]\text{)}
$$
:::

:::exemple Calcul de base
$A(1\,;\,2\,;\,3)$ et $B(4\,;\,0\,;\,5)$ : $\overrightarrow{AB} = (3\,;\,-2\,;\,2)$ et le milieu de $[AB]$ est $\left(\dfrac{5}{2}\,;\,1\,;\,4\right)$.
:::

## Colinéarité

:::formule Critère de colinéarité
Deux vecteurs $\vec{u}(x_1\,;\,y_1\,;\,z_1)$ et $\vec{v}(x_2\,;\,y_2\,;\,z_2)$ non nuls sont **colinéaires** si et seulement s'il existe un réel $\lambda$ tel que $\vec{u} = \lambda\vec{v}$, c'est-à-dire si leurs coordonnées sont **proportionnelles**.

Équivalent : les trois produits croisés sont nuls :
$$
x_1y_2 - x_2y_1 = 0, \qquad x_1z_2 - x_2z_1 = 0, \qquad y_1z_2 - y_2z_1 = 0.
$$
:::

:::formule Alignement de trois points
$A$, $B$, $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires — vecteurs de **même origine** $A$ :
$$
\boxed{(x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A)}
$$

(et de même pour les plans $xz$ et $yz$ dans l'espace).
:::

:::methode Démontrer un alignement
1. Calculer les deux vecteurs **partant du même point** ($\overrightarrow{AB}$ et $\overrightarrow{AC}$).
2. Montrer la proportionnalité des coordonnées : $\overrightarrow{AC} = \lambda\,\overrightarrow{AB}$.
3. Conclure : vecteurs colinéaires de même origine $\Rightarrow$ points alignés.
:::

:::exemple Alignement
$A(1\,;\,2\,;\,3)$, $B(2\,;\,4\,;\,6)$, $C(3\,;\,6\,;\,9)$ :
$$
\overrightarrow{AB} = (1\,;\,2\,;\,3), \qquad \overrightarrow{AC} = (2\,;\,4\,;\,6) = 2\,\overrightarrow{AB}.
$$

Les coordonnées sont proportionnelles ($\lambda = 2$) et les vecteurs ont l'origine commune $A$ : $\boxed{A, B, C \text{ sont alignés}}$.
:::

:::erreur Erreurs d'alignement
1. Comparer $\overrightarrow{AB}$ et $\overrightarrow{CD}$ (origines différentes) pour conclure sur $A$, $B$, $C$, $D$ : il faut des vecteurs de **même origine**.
2. Néglier une coordonnée : la proportionnalité doit se vérifier sur **toutes** les coordonnées (les nuls obligent à regarder les autres).
3. Oublier la conclusion géométrique (« donc les points sont alignés ») après le calcul.
:::

## Coplanarité

:::formule Critère de coplanarité
Trois vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ sont **coplanaires** si et seulement si l'un des trois est une combinaison linéaire des deux autres.

Cas pratique (points $A$, $B$, $C$ **non alignés**) : $A$, $B$, $C$, $D$ sont coplanaires si et seulement s'il existe deux réels $\alpha$ et $\beta$ tels que
$$
\boxed{\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}}
$$
:::

:::methode Vérifier une coplanarité
1. Vérifier d'abord que $A$, $B$, $C$ ne sont **pas alignés** (sinon, prendre un autre triplet).
2. Poser $\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$ et identifier les coordonnées : système à deux inconnues.
3. Vérifier que la solution trouvée convient à **toutes** les coordonnées (sinon : non coplanaires).
4. Conclure sur les quatre points.
:::

:::exemple Coplanarité
$A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,1\,;\,0)$, $D(1\,;\,1\,;\,0)$ :
$$
\overrightarrow{AD} = (1\,;\,1\,;\,0) = 1 \times \overrightarrow{AB} + 1 \times \overrightarrow{AC} \ \checkmark
$$

Donc $\boxed{A, B, C, D \text{ sont coplanaires}}$ (ils appartiennent tous au plan $z = 0$).

En revanche, pour $E(1\,;\,1\,;\,1)$ : $\overrightarrow{AE} = (1\,;\,1\,;\,1)$. En coordonnée $z$, la relation demanderait $1 = \alpha \times 0 + \beta \times 0 = 0$, impossible : $\boxed{A, B, C, E \text{ ne sont pas coplanaires}}$.
:::

:::piege Piège de la coplanarité
Une seule coordonnée incompatible suffit à conclure « non coplanaires » ; inversement, trouver $\alpha$ et $\beta$ sur deux coordonnées ne suffit pas : il faut vérifier la **troisième**.
:::

## Bases et repères

:::definition Base de l'espace
Une famille de trois vecteurs $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ est une **base de l'espace** si et seulement si ces vecteurs ne sont **pas coplanaires** (ils sont deux à deux non nuls et non colinéaires, et le troisième n'appartient pas au plan des deux premiers).
:::

:::formule Théorème de la base
$(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ est une base de l'espace si et seulement si tout vecteur $\overrightarrow{OM}$ s'écrit de **manière unique** :
$$
\overrightarrow{OM} = x\,\vec{u} + y\,\vec{v} + z\,\vec{w}.
$$

Les réels $(x\,;\,y\,;\,z)$ sont les **coordonnées** du point $M$ dans le repère.
:::

:::definition Repère
Un **repère** de l'espace est le couple $(O\,;\,\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ formé d'un point $O$ (l'origine) et d'une base $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$.

Le repère est **orthonormé** si la base est formée de vecteurs de norme $1$ et orthogonaux deux à deux ; il est **direct** si le triplet $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ a le même sens que la main droite.
:::

:::formule Propriétés analytiques
Dans un repère, les coordonnées se manipulent coordonnée par coordonnée :
- $\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ ;
- milieu : $M\left(\dfrac{x_A + x_B}{2}\,;\,\dfrac{y_A + y_B}{2}\,;\,\dfrac{z_A + z_B}{2}\right)$ ;
- centre de gravité : $G\left(\dfrac{x_A + x_B + x_C}{3}\,;\,\dfrac{y_A + y_B + y_C}{3}\,;\,\dfrac{z_A + z_B + z_C}{3}\right)$ ;
- dans un repère **orthonormé** : $\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$ (théorème de Pythagore appliqué deux fois).
:::

:::methode Passer du vecteur aux coordonnées
1. Identifier la base $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ et l'origine $O$.
2. Décomposer $\overrightarrow{OM} = x\vec{u} + y\vec{v} + z\vec{w}$ (les inconnues sont les coordonnées).
3. Si la base est donnée par des points, résoudre le système en identifiant les coordonnées.
4. Vérifier : en recombinant, retrouve-t-on bien $\overrightarrow{OM}$ ?
:::

:::exemple Lecture de coordonnées
Dans un repère $(O\,;\,\vec{i}\,;\,\vec{j}\,;\,\vec{k})$, on a $\overrightarrow{OM} = 2\vec{i} - \vec{j} + 3\vec{k}$ : les coordonnées de $M$ sont $\boxed{(2\,;\,-1\,;\,3)}$.

Si $A(1\,;\,2\,;\,3)$ et $B(4\,;\,6\,;\,8)$, le milieu de $[AB]$ est $\left(\dfrac{5}{2}\,;\,4\,;\,\dfrac{11}{2}\right)$ et $\overline{AB} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire les coordonnées d'un vecteur sans retrancher : $\overrightarrow{AB} = B - A$, pas $A + B$.
2. Utiliser un repère non précisé pour des calculs de distance (il faut un repère **orthonormé**).
3. Affirmer qu'une famille est une base **sans** montrer la non-coplanarité.
4. Confondre les coordonnées d'un **point** (décomposition de $\overrightarrow{OM}$) et celles d'un **vecteur** (différence de points).
:::

## Ce qu'il faut retenir

- $\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ ; milieu et centre de gravité : moyennes des coordonnées.
- Colinéarité : $\vec{u} = \lambda\vec{v}$ (coordonnées proportionnelles) ; alignement : vecteurs **de même origine** colinéaires.
- Coplanarité : $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$ avec $A$, $B$, $C$ non alignés, vérifié sur **toutes** les coordonnées.
- Base : trois vecteurs **non coplanaires** ; théorème : décomposition **unique** en base.
- Repère : origine + base ; repère orthonormé : distances par Pythagore en coordonnées.
- Toujours distinguer coordonnées d'un point et coordonnées d'un vecteur.
