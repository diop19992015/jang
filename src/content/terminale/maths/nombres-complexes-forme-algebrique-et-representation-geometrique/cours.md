---
titre: "Nombres complexes : forme algébrique et représentation géométrique"
accroche: Partie réelle, partie imaginaire, conjugué · Affixe d’un point, d’un vecteur · Module
series: S1, S3, STIDD
ordre: 16
duree: 45
demo: false
statut: publie
objectifs:
  - Partie réelle, partie imaginaire, conjugué
  - Affixe d’un point, d’un vecteur
  - Module
partie: Algèbre
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les nombres complexes sont le **pont entre l'algèbre et la géométrie** : calculer un conjugué et un module, donner l'affixe d'un point ou d'un vecteur, écrire l'équation d'un cercle sous forme complexe sont des questions courtes fréquentes. C'est aussi l'entrée des chapitres suivants (argument, forme exponentielle, transformations du plan).
:::

## Le corps des nombres complexes

:::definition L'unité imaginaire
On admet qu'il existe un ensemble, noté $\mathbb{C}$ et appelé ensemble des **nombres complexes**, qui contient $\mathbb{R}$, qui est muni d'une addition et d'une multiplication prolongeant celles de $\mathbb{R}$ (avec les mêmes règles de calcul), et qui contient un nombre $i$ tel que

$$
i^2 = -1.
$$
:::

:::definition Forme algébrique
Tout nombre complexe $z$ s'écrit de manière **unique** sous la **forme algébrique**

$$
z = x + i\,y,
$$

où $x$ et $y$ sont des réels : $x$ est la **partie réelle** de $z$ (notée $\operatorname{Re}(z)$) et $y$ la **partie imaginaire** de $z$ (notée $\operatorname{Im}(z)$) — c'est-à-dire le réel $y$, pas le nombre $iy$.
:::

:::erreur Attention à la partie imaginaire
Pour $z = 3 + 5i$, on a $\operatorname{Re}(z) = 3$ et $\operatorname{Im}(z) = 5$, **pas** $5i$. La partie imaginaire est toujours un **réel**. Ainsi $z$ est réel si et seulement si $\operatorname{Im}(z) = 0$.
:::

:::exemple Résoudre une équation dans $\mathbb{C}$
Résoudre $z^2 + 4 = 0$ dans $\mathbb{C}$.

L'équation s'écrit $z^2 = -4 = 4i^2 = (2i)^2$, donc $(z - 2i)(z + 2i) = 0$ et $z = 2i$ ou $z = -2i$. Les deux solutions sont conjuguées l'une de l'autre ; aucune n'est réelle : l'équation, sans solution dans $\mathbb{R}$, en a deux dans $\mathbb{C}$.
:::

## Égalité et opérations

:::formule Égalité
Pour $z = x+iy$ et $t = u+iv$ avec $x, y, u, v \in \mathbb{R}$ :

$$
z = t \iff x = u \text{ et } y = v.
$$

Deux complexes sont égaux si et seulement si leurs parties réelles sont égales et leurs parties imaginaires sont égales.
:::

:::formule Addition et multiplication par un réel
$$
(x+iy) + (u+iv) = (x+u) + i(y+v), \qquad \lambda(x+iy) = \lambda x + i\,\lambda y \quad (\lambda \in \mathbb{R}).
$$
:::

:::formule Multiplication
$$
(x+iy)(u+iv) = (xu - yv) + i(xv + yu),
$$

en développant avec $i^2 = -1$.
:::

:::exemple Calcul avec $i$
$$
(2+3i)(1-2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i.
$$

De même, $\dfrac{1}{1+i} = \dfrac{1-i}{(1+i)(1-i)} = \dfrac{1-i}{1+1} = \dfrac{1}{2} - \dfrac{i}{2}$ : on multiplie numérateur et dénominateur par le conjugué du dénominateur.
:::

:::formule Puissances de $i$
$$
i^0 = 1, \qquad i^1 = i, \qquad i^2 = -1, \qquad i^3 = -i, \qquad i^4 = 1.
$$

Les puissances de $i$ se répètent de $4$ en $4$ : $i^{4k} = 1$, $i^{4k+1} = i$, $i^{4k+2} = -1$, $i^{4k+3} = -i$. Exemple : $i^{23} = i^{4 \times 5 + 3} = -i$.
:::

:::formule Inverse d'un complexe non nul
Pour $z = x + iy \neq 0$ :
$$
\frac{1}{z} = \frac{\overline{z}}{z\,\overline{z}} = \frac{x - iy}{x^2 + y^2}.
$$
:::

## Conjugué

:::definition Conjugué
Le **conjugué** du complexe $z = x+iy$ est

$$
\overline{z} = x - i\,y.
$$

Géométriquement, $\overline{z}$ est le symétrique de $z$ par rapport à l'axe des réels.
:::

:::formule Propriétés du conjugué
- $\overline{\overline{z}} = z$ et $\overline{z} = z \iff z \in \mathbb{R}$ ;
- $z + \overline{z} = 2\operatorname{Re}(z)$ et $z - \overline{z} = 2i\operatorname{Im}(z)$ ;
- $\overline{z_1 + z_2} = \overline{z_1} + \overline{z_2}$, $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$, $\overline{\left(\dfrac{z_1}{z_2}\right)} = \dfrac{\overline{z_1}}{\overline{z_2}}$ ;
- $z$ est réel $\iff \overline{z} = z$ ; $z$ est purement imaginaire $\iff \overline{z} = -z$.
:::

:::methode Montrer que $z$ est réel ou purement imaginaire
1. Calculer $\overline{z}$ (ou calculer $z - \overline{z}$ et $z + \overline{z}$).
2. Si $\overline{z} = z$, alors $\operatorname{Im}(z) = 0$ : $z$ est réel.
3. Si $\overline{z} = -z$, alors $\operatorname{Re}(z) = 0$ : $z$ est purement imaginaire (éventuellement nul).
:::

## Module

:::definition Module
Le **module** de $z = x+iy$ est le réel positif

$$
|z| = \sqrt{x^2 + y^2}.
$$

C'est la **distance** à l'origine dans le plan complexe.
:::

:::formule Identité fondamentale
$$
z\,\overline{z} = |z|^2 = x^2 + y^2.
$$

Cette formule sert à diviser deux complexes : $\dfrac{z_1}{z_2} = \dfrac{z_1\,\overline{z_2}}{|z_2|^2}$ pour $z_2 \neq 0$.
:::

:::formule Propriétés du module
- $|z| \geq 0$ et $|z| = 0 \iff z = 0$ ;
- $|\lambda z| = |\lambda|\,|z|$ pour $\lambda \in \mathbb{R}$ et $|z_1 z_2| = |z_1|\,|z_2|$, d'où $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$ ;
- $|\overline{z}| = |z|$ et $|z| = \sqrt{z\overline{z}}$ ;
- **Inégalité triangulaire** : $|z_1 + z_2| \leq |z_1| + |z_2|$.
:::

:::exemple Calcul de module
Pour $z = 3 + 4i$ : $|z| = \sqrt{9 + 16} = 5$, $\overline{z} = 3 - 4i$ et $z\overline{z} = 9 + 16 = 25 = |z|^2$.

Pour $z = 1+i$ et $t = 2-i$ : $z+t = 3+i$ donc $|z+t| = \sqrt{10} \approx 3{,}16$, tandis que $|z| + |t| = \sqrt{2} + \sqrt{5} \approx 1{,}41 + 2{,}24 = 3{,}65$. L'inégalité triangulaire $|z+t| \leq |z| + |t|$ est bien vérifiée : $3{,}16 \leq 3{,}65$.
:::

## Affixe d'un point et d'un vecteur

:::definition Affixe
Dans le plan complexe, le complexe $z = x+iy$ est l'**affixe** du point $M$ de coordonnées $(x\,;\,y)$ : on dit que $z$ est l'affixe de $M$ et que $M$ est le point représentatif de $z$.

L'**origine** $O$ a pour affixe $0$, le point $I(1\,;\,0)$ a pour affixe $1$.

- Les points de l'**axe des abscisses** (axe réel) ont pour affixes les réels.
- Les points de l'**axe des ordonnées** (axe imaginaire) ont pour affixes les imaginaires purs $iy$.
- Les points d'affixes $z$ et $\overline{z}$ sont symétriques par rapport à l'axe réel ; ceux d'affixes $z$ et $-z$ sont symétriques par rapport à $O$.
:::

:::definition Affixe d'un vecteur
Le **vecteur** $\vec{AB}$ a pour affixe

$$
z_{\vec{AB}} = z_B - z_A,
$$

différence des affixes de ses extrémités. Cette affixe ne dépend que du vecteur, pas de son point d'application : deux vecteurs sont égaux s'ils ont la même affixe.
:::

:::formule Formules géométriques en complexe
- **Distance** : $AB = |z_B - z_A|$.
- **Milieu** : si $M$ est le milieu de $[AB]$, alors $z_M = \dfrac{z_A + z_B}{2}$.
- **Centre de gravité** : $z_G = \dfrac{z_A + z_B + z_C}{3}$ pour le centre de gravité du triangle $ABC$.
- **Somme** : l'affixe de $\vec{u} + \vec{v}$ est la somme des affixes de $\vec{u}$ et $\vec{v}$, et celle de $\lambda\vec{u}$ est $\lambda z_{\vec{u}}$ ($\lambda$ réel).
- **Égalité de vecteurs** : $\vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D$.
- **Alignement** : $A$, $B$ et $C$ sont alignés $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$ (avec $z_B \neq z_A$).
:::

:::exemple Repérer des points du plan
Soient $A(1\,;\,2)$, $B(4\,;\,6)$ et $M$ le milieu de $[AB]$.

- $z_A = 1 + 2i$, $z_B = 4 + 6i$ ;
- affixe du vecteur $\vec{AB}$ : $z_B - z_A = 3 + 4i$, donc $AB = \sqrt{9+16} = 5$ ;
- affixe du milieu : $z_M = \dfrac{(1+2i) + (4+6i)}{2} = \dfrac{5+8i}{2} = 2{,}5 + 4i$, ce qui donne $M(2{,}5\,;\,4)$, bien le milieu.
:::

## Cercle et translation : premières applications

:::formule Équation complexe d'un cercle
Le lieu des points $M$ d'affixe $z$ tels que

$$
|z - a| = r
$$

est le **cercle** de centre $C$ d'affixe $a$ et de rayon $r$.
:::

:::exemple Équation d'un cercle
Le lieu des points $M$ d'affixe $z$ vérifiant $|z - (3-i)| = 2$ est le cercle de centre $C(3\,;\,-1)$ et de rayon $2$.

Inversement, le cercle de centre $O$ et rayon $5$ s'écrit $|z| = 5$, c'est-à-dire $x^2+y^2 = 25$ en coordonnées.
:::

:::methode Translation dans le plan complexe
Si $T$ est la translation du vecteur d'affixe $c$, l'affixe du point $M'$ image de $M$ par $T$ est

$$
z_{M'} = z_M + c.
$$

Exemple : translation du vecteur $\vec{u}$ d'affixe $2+i$ appliquée au point d'affixe $3i$ donne $z_{M'} = 3i + (2+i) = 2+4i$.
:::

:::piege Ne pas inverser la différence
L'affixe de $\vec{AB}$ est $z_B - z_A$ (arrivée **moins** départ) et jamais $z_A - z_B$, qui est l'affixe de $\vec{BA}$. Une erreur de signe fausse tous les calculs qui suivent.
:::

## Ce qu'il faut retenir

- $z = x+iy$ avec $i^2 = -1$ ; $\operatorname{Re}(z) = x$ et $\operatorname{Im}(z) = y$ sont des **réels**.
- $z = t \iff$ parties réelles égales et parties imaginaires égales.
- $\overline{z} = x - iy$ ; $z\overline{z} = |z|^2$ ; $z$ réel $\iff \overline{z} = z$.
- $|z| = \sqrt{x^2+y^2} \geq 0$ ; $|z_1z_2| = |z_1||z_2|$ ; $|z_1+z_2| \leq |z_1|+|z_2|$.
- Division : multiplier numérateur et dénominateur par le conjugué du dénominateur ; $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$.
- Puissances de $i$ : cycle $i, -1, -i, 1$ de période $4$.
- Affixe de $\vec{AB}$ : $z_B - z_A$ ; distance $AB = |z_B - z_A|$ ; milieu : $\dfrac{z_A+z_B}{2}$.
- $|z - a| = r$ : cercle de centre $a$ et rayon $r$.
