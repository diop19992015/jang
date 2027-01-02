---
titre: Nombres complexes et géométrie
accroche: Affixe d’un point, d’un vecteur · Alignement et configurations · Similitudes planes directes
series: S2, S4, S5
ordre: 44
duree: 45
demo: false
statut: publie
objectifs:
  - Affixe d’un point, d’un vecteur
  - Alignement et configurations
  - Similitudes planes directes
partie: Algèbre et géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
La géométrie complexe transforme les **questions de configuration** (alignement, milieu, cercle, rotation) en **calculs sur des affixes**. Au BAC, on retrouve les complexes dans les sujets de géométrie du plan : donner l'affixe d'un point, prouver un alignement ou un triangle rectangle, identifier une rotation ou une homothétie $z \mapsto az + b$. La rédaction est courte quand la méthode est en place.
:::

## Affixes : rappels

:::definition Affixe d'un point et d'un vecteur
Dans le plan complexe, le complexe $z = x + iy$ est l'**affixe** du point $M$ de coordonnées $(x\,;\,y)$.

Le **vecteur** $\vec{AB}$ a pour affixe
$$
z_{\vec{AB}} = z_B - z_A
$$
(arrivée moins départ). Cette affixe ne dépend que du vecteur : $\vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D$.
:::

:::formule Distances et points remarquables
$$
AB = |z_B - z_A|, \qquad z_M = \frac{z_A + z_B}{2} \ \text{(milieu de } [AB]), \qquad z_G = \frac{z_A + z_B + z_C}{3} \ \text{(centre de gravité de } ABC).
$$

Plus généralement, le barycentre $G$ des points pondérés $(A, \alpha)$ et $(B, \beta)$, avec $\alpha + \beta \neq 0$, a pour affixe
$$
z_G = \frac{\alpha z_A + \beta z_B}{\alpha + \beta}.
$$
:::

:::exemple Rappel de calcul
Soient $A(1\,;\,1)$, $B(5\,;\,3)$ : $z_A = 1 + i$, $z_B = 5 + 3i$, donc $z_{\vec{AB}} = 4 + 2i$ et $AB = \sqrt{16+4} = 2\sqrt{5}$. Le milieu de $[AB]$ a pour affixe $\dfrac{(1+i)+(5+3i)}{2} = 3 + 2i$, soit $M(3\,;\,2)$.
:::

:::erreur Le piège du signe
L'affixe de $\vec{AB}$ est toujours $z_B - z_A$ : une erreur de signe fausse tous les calculs qui en découlent.
:::

## Alignement

:::formule Critère d'alignement
Les points $A$, $B$, $C$ (avec $z_B \neq z_A$) sont **alignés** si et seulement si
$$
\frac{z_C - z_A}{z_B - z_A} \in \mathbb{R},
$$
c'est-à-dire si et seulement si le quotient des affixes des vecteurs $\vec{AC}$ et $\vec{AB}$ est un réel (les deux vecteurs ont même direction, de même sens ou de sens contraires).

Autre formulation équivalente : $\vec{AB}$ et $\vec{AC}$ sont colinéaires $\iff z_{\vec{AC}} \times \overline{z_{\vec{AB}}}$ est un **réel** (sa partie imaginaire est nulle).
:::

:::methode Prouver un alignement
1. Calculer $z_B - z_A$ et $z_C - z_A$.
2. Former le quotient $\dfrac{z_C - z_A}{z_B - z_A}$.
3. Le mettre sous forme $a + ib$ et montrer que $b = 0$ (ou multiplier numérateur et dénominateur par le conjugué du dénominateur).
4. Conclure : le quotient étant réel, $A$, $B$, $C$ sont alignés.
:::

:::exemple Vérifier un alignement
Soient $A(0\,;\,0)$, $B(2\,;\,2)$, $C(5\,;\,5)$. Alors $z_B - z_A = 2 + 2i$ et $z_C - z_A = 5 + 5i$, donc

$$
\frac{z_C - z_A}{z_B - z_A} = \frac{5+5i}{2+2i} = \frac{5(1+i)}{2(1+i)} = \frac{5}{2} \in \mathbb{R}.
$$

Le quotient étant réel, $A$, $B$ et $C$ sont bien alignés (ce sont les points de la droite $y = x$, ce qu'on voyait aussi en coordonnées).
:::

## Configurations du plan

:::formule Module et argument d'un quotient
Pour trois points distincts $A$, $B$, $C$ :
$$
\left|\frac{z_C - z_A}{z_B - z_A}\right| = \frac{AC}{AB}, \qquad \arg\left(\frac{z_C - z_A}{z_B - z_A}\right) = (\vec{AB}\,,\,\vec{AC}) \quad (\text{mod } 2\pi).
$$

Conséquences, en notant $q = \dfrac{z_C - z_A}{z_B - z_A}$ :
- $q$ réel : $A$, $B$, $C$ alignés ;
- $q$ imaginaire pur : $ABC$ rectangle en $A$ ;
- $q = i$ ou $q = -i$ : $ABC$ rectangle isocèle en $A$ ;
- $q = e^{i\pi/3}$ ou $q = e^{-i\pi/3}$ : $ABC$ équilatéral.
:::

:::formule Triangle rectangle et isocèle
- $ABC$ **rectangle en $A$** $\iff \vec{AB} \cdot \vec{AC} = 0$, soit $\operatorname{Re}\big(z_{\vec{AB}} \times \overline{z_{\vec{AC}}}\big) = 0$ (la partie réelle du produit du premier par le conjugué du second est nulle).
- $ABC$ **isocèle en $A$** $\iff |z_B - z_A| = |z_C - z_A|$.
:::

:::formule Cercle
Le lieu des points $M$ d'affixe $z$ tels que
$$
|z - a| = r
$$
est le **cercle** de centre $C$ d'affixe $a$ et de rayon $r$. En coordonnées : $(x - x_a)^2 + (y - y_a)^2 = r^2$.
:::

:::exemple Lire un lieu
Le lieu $\gamma$ des points $M$ d'affixe $z$ vérifiant $|z - (3 + 2i)| = 1$ est le cercle de centre $C(3\,;\,2)$ et de rayon $1$. Inversement, le cercle de centre $O$ et rayon $4$ s'écrit $|z| = 4$.
:::

:::formule Équidistance (médiatrice)
Le lieu des points $M$ tels que $MA = MB$ s'écrit $|z - z_A| = |z - z_B|$ : c'est la **médiatrice** du segment $[AB]$. En développant avec $z\overline{z} = |z|^2$, on retrouve une équation de droite.
:::

## Similitudes planes directes

:::definition Similitude directe
Une **similitude directe** du plan complexe est une application $f$ de la forme
$$
f(z) = az + b, \qquad a \in \mathbb{C}^*, \ b \in \mathbb{C}.
$$

Décomposition avec $a = \rho\,e^{i\varphi}$ (avec $\rho = |a| > 0$ et $\varphi = \operatorname{Arg}(a)$) :
1. $z \mapsto e^{i\varphi}z$ : **rotation** d'angle $\varphi$ autour de l'origine ;
2. $z \mapsto \rho z$ : **homothétie** de centre $O$ et de rapport $\rho$ ;
3. $z \mapsto z + b$ : **translation** du vecteur d'affixe $b$.
:::

:::formule Interprétation des coefficients
Pour $f(z) = az + b$ :
- $|a|$ est le **rapport** de la similitude (agrandissement si $|a| > 1$, réduction si $|a| < 1$) ;
- $\operatorname{Arg}(a)$ est l'**angle de rotation** ;
- $b$ donne le vecteur de **translation**.

Cas particuliers :
- $a = 1$ : **translation** de vecteur d'affixe $b$ ;
- $a$ réel, $a \neq 1$ : **homothétie** de rapport $a$ et de centre d'affixe $\dfrac{b}{1-a}$ ;
- $|a| = 1$, $a \neq 1$ : **rotation** d'angle $\operatorname{Arg}(a)$ et de centre d'affixe $\dfrac{b}{1-a}$ ;
- $a = -1$ : $f(z) = b - z$, symétrie centrale de centre d'affixe $\dfrac{b}{2}$.
:::

:::formule Écritures complexes à connaître
Soit $\Omega$ un point d'affixe $\omega$.
- Rotation de centre $\Omega$ et d'angle $\theta$ : $z' - \omega = e^{i\theta}(z - \omega)$.
- Homothétie de centre $\Omega$ et de rapport $k$ ($k$ réel non nul) : $z' - \omega = k(z - \omega)$.
- Similitude directe de centre $\Omega$, de rapport $k > 0$ et d'angle $\theta$ : $z' - \omega = k\,e^{i\theta}(z - \omega)$.

Exemple : la rotation de centre $\Omega(1\,;\,0)$ et d'angle $\dfrac{\pi}{2}$ s'écrit $z' - 1 = i(z - 1)$, soit $z' = iz + 1 - i$.
:::

:::methode Identifier une transformation
1. Écrire $f(z) = az + b$ en identifiant $a$ et $b$.
2. Calculer $|a|$ (rapport) et $\operatorname{Arg}(a)$ (angle).
3. Si $|a| = 1$, c'est une isométrie directe ; sinon, il y a dilatation.
4. $b$ donne la translation — on peut aussi trouver le **point fixe** en résolvant $z^* = az^* + b$, c'est-à-dire $z^* = \dfrac{b}{1 - a}$ (quand $a \neq 1$) : c'est le centre de la rotation combinée à l'homothétie.
:::

:::exemple Repérer une similitude
Soit $f(z) = (1 + i)z + 2$.

Module : $|1+i| = \sqrt{2}$ ; argument : $\operatorname{Arg}(1+i) = \dfrac{\pi}{4}$. Donc $f$ est une **similitude directe** de rapport $\sqrt{2}$ et d'angle de rotation $\dfrac{\pi}{4}$, suivie d'une translation du vecteur d'affixe $2$.

Point fixe : $z^* = \dfrac{b}{1 - a} = \dfrac{2}{1 - (1+i)} = \dfrac{2}{-i} = 2i$. Ainsi $f$ est la rotation d'angle $\dfrac{\pi}{4}$ autour du point d'affixe $2i$, composée de l'homothétie de même centre et de rapport $\sqrt{2}$.
:::

:::formule Image d'une figure
- L'image d'un **cercle** de centre $a$ et rayon $r$ par $f(z) = az + b$ est le cercle de centre $f(a)$ et de rayon $|a|\,r$.
- L'image d'un **segment** $[AB]$ est le segment $[f(A)f(B)]$, dont la longueur est multipliée par $|a|$.
- Une similitude directe **conserve les angles orientés** et multiplie toutes les distances par $|a|$ (donc conserve les rapports de distances).
:::

:::exemple Image d'un cercle
Le cercle $\mathcal{C}$ de centre $C(1\,;\,0)$ et de rayon $3$ a pour image par $f(z) = 2iz + 1$ le cercle de centre $f(1) = 2i + 1$, soit $C'(1\,;\,2)$, et de rayon $|2i| \times 3 = 6$.
:::

:::piege Rotation seule ou rotation + homothétie ?
Le facteur $|a|$ change les **longueurs** : si $|a| \neq 1$, ce n'est **pas** une simple rotation. Dire « $f$ est une rotation d'angle $\operatorname{Arg}(a)$ » sans mentionner le rapport $|a|$ (quand $|a| \neq 1$) est faux.
:::

## Ce qu'il faut retenir

- Affixe de $\vec{AB}$ : $z_B - z_A$ ; distance $AB = |z_B - z_A|$ ; milieu : $\dfrac{z_A + z_B}{2}$ ; centre de gravité : $\dfrac{z_A + z_B + z_C}{3}$.
- $A$, $B$, $C$ alignés $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$ ; module du quotient $= \dfrac{AC}{AB}$, argument $= (\vec{AB}, \vec{AC})$.
- Rotation de centre $\omega$ et d'angle $\theta$ : $z' - \omega = e^{i\theta}(z - \omega)$ ; homothétie : $z' - \omega = k(z - \omega)$.
- Rectangle en $A$ $\iff \operatorname{Re}\big(z_{\vec{AB}}\,\overline{z_{\vec{AC}}}\big) = 0$ ; isocèle en $A$ $\iff |z_B - z_A| = |z_C - z_A|$.
- $|z - a| = r$ : cercle de centre $a$ et rayon $r$ ; $|z - z_A| = |z - z_B|$ : médiatrice.
- $f(z) = az + b$ avec $a = \rho e^{i\varphi}$ : rotation d'angle $\varphi$, homothétie de rapport $\rho$, translation $b$ — une **similitude directe** ; point fixe $\dfrac{b}{1 - a}$ si $a \neq 1$.
- L'image d'un cercle par $f(z) = az + b$ est un cercle de centre $f(a)$ et de rayon $|a|\,r$.
