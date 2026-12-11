---
titre: Transformations
accroche: "Rappels : translation, symétries · Homothétie et rotation · Composition de transformations"
series: S1, S2, S3, S4, S5, STIDD
ordre: 14
duree: 45
demo: false
statut: publie
objectifs:
  - "Rappels : translation, symétries"
  - Homothétie et rotation
  - Composition de transformations
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les transformations du plan sont un classique des sujets de géométrie : construire l’image d’une figure, reconnaître une transformation, composer des transformations. Elles s’appuient sur le repérage (coordonnées) et préparent les rotations et symétries étudiées plus tard en Terminale.
:::

## Rappels : translation et symétries

:::definition Translation
La translation de vecteur $\vec{v}$ transforme chaque point $M$ en $M'$ tel que $\overrightarrow{MM'}=\vec{v}$.

Elle conserve les longueurs, les angles et l’orientation des figures.
:::

:::formule Coordonnées d’une translation
$$
M(x\,;y) \longmapsto M'(x+a\,;y+b) \quad \text{si } \vec{v}=(a\,;b)
$$
:::

:::definition Symétrie centrale
La symétrie centrale de centre $O$ transforme $M$ en $M'$ tel que $O$ est le **milieu** de $[MM']$.

$$
M(x\,;y)\longmapsto M'(-x\,;-y) \text{ dans le repère centré en } O
$$
:::

:::definition Symétrie axiale
La symétrie par rapport à une droite $(d)$ transforme $M$ en $M'$ tel que $(d)$ est la **médiatrice** de $[MM']$.

| Axe | Image de $M(x\,;y)$ |
| --- | --- |
| Axe des abscisses ($(d):y=0$) | $M'(x\,;-y)$ |
| Axe des ordonnées ($(d):x=0$) | $M'(-x\,;y)$ |
| Droite $y=x$ | $M'(y\,;x)$ |
:::

:::erreur Attention
La symétrie centrale est de **deux points** (centre), l’axiale est rapport à une **droite**. Ne pas confondre : une symétrie axiale inverse l’orientation des figures, la translation la conserve.
:::

## Homothétie

:::definition Homothétie
L’homothétie de centre $O$ et de rapport $k$ transforme $M$ en $M'$ tel que :

$$
\overrightarrow{OM'}=k\,\overrightarrow{OM}
$$

- $k>1$ : agrandissement ;
- $0<k<1$ : réduction ;
- $k<0$ : homothétie « à l’envers » (point de l’autre côté du centre).
:::

:::formule Propriétés de l’homothétie
- Elle transforme une droite en une **droite parallèle**.
- Elle multiplie toutes les longueurs par $|k|$ et les aires par $k^2$.
- Le centre est le seul point invariant.
- $\overrightarrow{O M'}=k\overrightarrow{OM}$ donne les coordonnées : $M'(kx\,;ky)$ si $O$ est l’origine.
:::

:::exemple Homothétie
Centre $O(0\,;0)$, rapport $k=2$ : $A(3\,;4)\mapsto A'(6\,;8)$, et $AB=6$ devient $A'B'=12$.
:::

:::piege Rapport négatif
Pour $k=-1$, l’homothétie est la **symétrie centrale** de centre $O$. $A(2\,;3)$ devient $A'(-2\,;-3)$ : c’est bien l’opposé, pas le point lui-même.
:::

## Rotation

:::definition Rotation
La rotation de centre $O$ et d’angle $\alpha$ transforme $M$ en $M'$ tel que :

- $OM'=OM$ (distance conservée) ;
- l’angle $\widehat{MOM'}$ mesure $\alpha$ dans le sens direct (si $\alpha>0$).
:::

:::formule Coordonnées dans le repère centré en $O$
$$
M(x\,;y)\longmapsto M'(x\cos\alpha-y\sin\alpha\,;\ x\sin\alpha+y\cos\alpha)
$$
:::

:::exemple Rotations usuelles (centre $O$)
| Angle | Image de $M(x\,;y)$ |
| --- | --- |
| $90°$ | $(-y\,;x)$ |
| $180°$ | $(-x\,;-y)$ |
| $270°$ | $(y\,;-x)$ |
| $-90°$ | $(y\,;-x)$ |
:::

:::methode Tourner un point de 90°
1. Changer les deux coordonnées et changer de signe : $(x\,;y)\mapsto(y\,;-x)$ pour $-90°$.
2. Vérifier : la distance à l’origine est conservée ($x^2+y^2$ inchangé).
:::

## Composition de transformations

:::definition Composition
La composition $t_2\circ t_1$ signifie : on applique d’abord $t_1$, puis $t_2$.

:::

:::formule Cas particuliers
- Deux translations : une translation, de vecteur $\vec{v_1}+\vec{v_2}$.
- Deux homothéties de même centre $O$ et rapports $k_1$, $k_2$ : une homothétie de centre $O$ et de rapport $k_1k_2$.
- Deux rotations de même centre : une rotation d’angle la somme des angles.
- Symétries axiales de deux droites parallèles : une translation.
- Symétries axiales de deux droites perpendiculaires : une rotation de $180°$.
:::

:::methode Composer des transformations
1. Appliquer la première transformation au point ou à la figure.
2. Appliquer la seconde au résultat.
3. Identifier la transformation équivalente si elle fait partie des cas particuliers.
:::

:::exemple Composition
Translation $\vec{v}=(2\,;0)$ suivie de translation $\vec{w}=(0\,;3)$ : c’est la translation de vecteur $(2\,;3)$.

Homothétie $k=2$ puis $k=3$ (même centre) : homothétie $k=6$.
:::

## Vocabulaire du chapitre

- **Translation** : déplacement de tout le plan selon un vecteur.
- **Symétrie axiale** : rapport à une droite.
- **Symétrie centrale** : rapport à un point.
- **Homothétie** : centre + rapport, conserve les directions.
- **Rotation** : centre + angle, conserve les distances.
- **Composition** : application successive de deux transformations.

## Ce qu’il faut retenir

- Translation : $M(x\,;y)\mapsto M'(x+a\,;y+b)$ ; conserve longueurs et angles.
- Symétrie axiale : change le signe de la coordonnée perpendiculaire à l’axe.
- Symétrie centrale = homothétie de rapport $-1$.
- Homothétie : $\overrightarrow{OM'}=k\overrightarrow{OM}$ ; longueurs $\times|k|$, aires $\times k^2$.
- Rotation : distance conservée, coordonnées par la formule (ou table des angles à 90°).
- Composition : deux translations se somment, deux homothéties de même centre se multiplient.
