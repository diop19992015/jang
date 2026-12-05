---
titre: L’outil des transformations
accroche: Translations, homothéties, symétries, rotations · Composées simples
series: S2, S4, S5
ordre: 49
duree: 45
demo: false
statut: publie
objectifs:
  - Translations, homothéties, symétries, rotations
  - Composées simples
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les transformations du plan sont un classique du BAC de Première : on vous demande de reconnaître une transformation à partir d'un dessin ou de coordonnées, de calculer l'image d'un point, puis de composer deux transformations simples. Maîtriser l'expression analytique d'une image fait gagner des points rapides, et les propriétés de conservation (longueurs, angles, alignements, parallélismes) servent dans tous les autres exercices de géométrie.
:::

## Translation

:::definition Translation du plan
Soit $\vec{v}$ un vecteur non nul du plan. La **translation de vecteur $\vec{v}$** est la transformation $T$ qui à tout point $M$ associe le point $M'$ tel que
$$
\overrightarrow{MM'} = \vec{v}.
$$

Autrement dit, chaque point du plan se déplace dans la direction et le sens de $\vec{v}$, de la longueur $\lVert\vec{v}\rVert$.
:::

:::formule Propriété caractéristique et expression analytique
- **Caractéristique** : $T$ est une translation si et seulement si, pour tout couple de points $A$, $B$, on a $\overrightarrow{A'B'} = \overrightarrow{AB}$.
- **Expression** : si $\vec{v}(a\,;\,b)$ et $M(x\,;\,y)$, alors $M'(x+a\,;\,y+b)$.
- La translation conserve les longueurs, les angles, les alignements et les parallélismes.
:::

:::exemple Image par une translation
$T$ est la translation de vecteur $\vec{v}(-1\,;\,5)$. L'image de $A(2\,;\,3)$ est
$$
A' = (2 + (-1)\,;\,3 + 5) = \boxed{(1\,;\,8)}.
$$

Vérification avec $B(5\,;\,1)$ : $B'(4\,;\,6)$, et $\overrightarrow{AB} = (3\,;\,-2)$ tandis que $\overrightarrow{A'B'} = (3\,;\,-2)$ : les vecteurs sont bien égaux, la propriété caractéristique est vérifiée.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe du vecteur : $\vec{v}(-1\,;\,5)$, c'est $-1$ pour l'abscisse, pas $+1$.
2. Donner un point invariant à une translation de vecteur non nul : $T(M) = M$ impliquerait $\vec{v} = \vec{0}$, donc **aucun** point n'est fixe.
3. Confondre la translation (aucun centre) et l'homothétie (un centre).
:::

## Homothétie

:::definition Homothétie du plan
Soient $O$ un point (le **centre**) et $k$ un réel non nul (le **rapport**). L'**homothétie de centre $O$ et de rapport $k$**, notée $H$, associe à tout point $M$ le point $M'$ tel que $O$, $M$, $M'$ sont alignés et
$$
\overrightarrow{OM'} = k\,\overrightarrow{OM}.
$$
:::

:::formule Propriétés de l'homothétie
- **Expression analytique** : si $O(a\,;\,b)$ et $M(x\,;\,y)$, alors $M'\big(a + k(x-a)\,;\,b + k(y-b)\big)$ ; si $O$ est l'origine, $M'(kx\,;\,ky)$.
- L'homothétie conserve les **alignements**, les **parallélismes** et les **angles** ; elle multiplie toutes les longueurs par $\lvert k\rvert$.
- Elle transforme un cercle de rayon $r$ en cercle de rayon $\lvert k\rvert\,r$.
:::

:::remarque Points invariants et valeurs remarquables de $k$
- $k = 1$ : c'est l'**identité**, tous les points sont invariants.
- $k = -1$ : c'est la **symétrie centrale** de centre $O$.
- $k \neq 1$ : **seul le centre $O$** est invariant.
- $0 < \lvert k\rvert < 1$ : réduction ; $\lvert k\rvert > 1$ : agrandissement ; $k < 0$ : le centre $O$ est situé entre $M$ et $M'$.
:::

:::methode Trouver le centre et le rapport
1. Prendre un couple point / image connu, par exemple $A$ et $A'$.
2. Calculer $\overrightarrow{OA}$ et $\overrightarrow{OA'}$ si le centre est connu, sinon utiliser l'alignement de $O$, $M$, $M'$.
3. Le rapport est le rapport signé $k = \dfrac{\overrightarrow{OM'}}{\overrightarrow{OM}}$ sur la droite $OM$.
:::

:::exemple Calcul d'une homothétie
$H$ est d'origine $O(0\,;\,0)$ et de rapport $k = -2$. L'image de $A(3\,;\,-1)$ est
$$
A' = (-2 \times 3\,;\,-2 \times (-1)) = \boxed{(-6\,;\,2)}.
$$

Comme $k < 0$, le centre est bien entre $A$ et $A'$ : $\overrightarrow{OA} = (3\,;\,-1)$ et $\overrightarrow{OA'} = (-6\,;\,2) = -2\,\overrightarrow{OA}$, ce qui confirme le rapport demandé.
:::

## Symétrie orthogonale

:::definition Symétrie orthogonale
Soit $(\Delta)$ une droite du plan. La **symétrie orthogonale d'axe $(\Delta)$**, notée $S$, envoie tout point $M$ sur le point $M'$ tel que $(\Delta)$ soit la **perpendiculaire au milieu** du segment $[MM']$.
:::

:::formule Propriétés de la symétrie orthogonale
- **Points invariants** : exactement les points de $(\Delta)$.
- $S$ conserve les longueurs, les angles, les alignements et les parallélismes.
- **Axe $(Ox)$** : $S(x\,;\,y) = (x\,;\,-y)$ ; **axe $(Oy)$** : $S(x\,;\,y) = (-x\,;\,y)$.
- **Axe vertical** $x = a$ : $S(x\,;\,y) = (2a - x\,;\,y)$ ; **axe horizontal** $y = b$ : $S(x\,;\,y) = (x\,;\,2b - y)$.
:::

:::remarque La symétrie centrale
La **symétrie centrale de centre $O(a\,;\,b)$** est l'homothétie de centre $O$ et de rapport $-1$ : $M'$ est tel que $\overrightarrow{OM'} = -\overrightarrow{OM}$, soit $M'(2a - x\,;\,2b - y)$ pour $M(x\,;\,y)$ (en particulier $(-x\,;\,-y)$ si $O$ est l'origine). Ses points invariants : le centre seul.
:::

:::exemple Image par une symétrie
$S$ est la symétrie orthogonale d'axe $(Ox)$. L'image de $A(2\,;\,5)$ est $A'(2\,;\,-5)$. L'image de $B(-3\,;\,4)$ par la symétrie centrale d'origine est $B'(3\,;\,-4)$ : les longueurs sont conservées, seul le sens change.
:::

## Rotation

:::definition Rotation du plan
Soient $O$ un point (le **centre**) et $\theta$ un angle orienté. La **rotation de centre $O$ et d'angle $\theta$**, notée $R$, envoie $M$ sur $M'$ tel que
$$
\overline{OM'} = \overline{OM} \qquad \text{et} \qquad \widehat{(OM\,;\,OM')} = \theta \ [2\pi].
$$

Si $\theta > 0$, la rotation est **directe** (sens anti-horaire) ; si $\theta < 0$, elle est **indirecte** (sens horaire).
:::

:::formule Propriétés de la rotation
- Elle conserve les longueurs, les angles, les alignements et les parallélismes.
- **Points invariants** : le centre $O$ seul, lorsque $\theta \not\equiv 0 \ [2\pi]$.
- Rotation d'angle $0$ : identité. Rotation d'angle $\pi$ : symétrie centrale.
- Rotation **directe de $90°$** d'origine : $R(x\,;\,y) = (-y\,;\,x)$ ; de $-90°$ : $R(x\,;\,y) = (y\,;\,-x)$.
:::

:::exemple Construire une rotation
$R$ est la rotation d'origine $O(0\,;\,0)$ et d'angle $90°$ direct. L'image de $A(2\,;\,1)$ est
$$
A' = (-1\,;\,2).
$$

Vérification : $\overline{OA} = \sqrt{2^2 + 1^2} = \sqrt{5}$ et $\overline{OA'} = \sqrt{(-1)^2 + 2^2} = \sqrt{5}$ : la distance au centre est bien conservée.
:::

## Composées simples

:::definition Composée de transformations
Soient $T_1$ et $T_2$ deux transformations. La **composée** $T_2 \circ T_1$ est la transformation qui à $M$ associe $T_2\big(T_1(M)\big)$ : on applique d'abord $T_1$ (à droite), puis $T_2$.
:::

:::formule Règles de composition
| Composée | Résultat |
| --- | --- |
| $T_{\vec{v}} \circ T_{\vec{w}}$ | translation de vecteur $\vec{v} + \vec{w}$ |
| $H_{O,k} \circ H_{O,k'}$ (même centre) | homothétie de centre $O$ et de rapport $kk'$ |
| $R_{O,\alpha} \circ R_{O,\beta}$ (même centre) | rotation de centre $O$ et d'angle $\alpha + \beta$ |
| $S \circ S$ (même axe) | identité |
| $S_1 \circ S_2$ (axes parallèles à distance $d$) | translation de norme $2d$, direction perpendiculaire aux axes |
| $S_1 \circ S_2$ (axes sécants d'angle $\alpha$) | rotation de centre au point d'intersection, d'angle $2\alpha$ |
:::

:::formule Directes et indirectes
- **Directes** : identité, translation, homothétie, rotation.
- **Indirectes** : symétrie orthogonale.
- Composée de deux **directes** : directe. Composée d'une directe et d'une indirecte : **indirecte**. Composée de deux **indirectes** : directe.
:::

:::methode Reconnaître une composée
1. Appliquer la composition à deux points simples (l'origine et un point à coordonnées faciles).
2. Chercher la transformation qui envoie l'un sur l'autre : comparer les images.
3. Identifier les paramètres (vecteur, centre, rapport, angle) puis vérifier sur un troisième point.
4. Contrôler le sens : directe ou indirecte ?
:::

:::exemple Composer une translation et une symétrie
Soit $F = S_{(Ox)} \circ T$, où $T$ est la translation de vecteur $(0\,;\,4)$. Pour $M(x\,;\,y)$ :
$$
T(M) = (x\,;\,y+4), \qquad S_{(Ox)}\big(T(M)\big) = (x\,;\,-y-4).
$$

Or la symétrie orthogonale d'axe la droite $y = -2$ a pour expression $(x\,;\,y) \mapsto (x\,;\,-4-y)$ : donc $F$ est la **symétrie orthogonale d'axe $y = -2$**. Le résultat est bien indirect, comme l'annonce la règle directe ◦ indirecte = indirecte.
:::

:::piege L'ordre compte
$T \circ S$ n'est pas forcément $S \circ T$. Dans $T_2 \circ T_1$, c'est $T_1$ qui s'applique en premier. Avant de conclure, teste ta formule sur un point simple : si elle échoue, l'ordre est inversé.
:::

## Ce qu'il faut retenir

- **Translation** : $\overrightarrow{MM'} = \vec{v}$, aucun point invariant, expression $(x+a\,;\,y+b)$.
- **Homothétie** : $\overrightarrow{OM'} = k\,\overrightarrow{OM}$, seul le centre est invariant si $k \neq 1$, longueurs multipliées par $\lvert k\rvert$ ; $k = -1$ est la symétrie centrale.
- **Symétrie orthogonale** : points invariants = les points de l'axe, expression $(x\,;\,-y)$ selon $(Ox)$.
- **Rotation** : conserve les longueurs, seul le centre est invariant, $90°$ direct : $(x\,;\,y) \mapsto (-y\,;\,x)$.
- **Composées** : somme des vecteurs pour deux translations ; même centre pour homothéties et rotations ; deux symétries donnent identité, translation ($2d$) ou rotation ($2\alpha$).
- Toujours vérifier le **sens** (direct / indirect) et tester la formule obtenue sur un **point particulier**.
