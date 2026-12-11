---
titre: Applications du produit scalaire
accroche: Distance d’un point à une droite · Lignes de niveau
series: S1, S3, STIDD
ordre: 15
duree: 45
demo: false
objectifs:
  - Distance d’un point à une droite
  - Lignes de niveau
---

:::remarque À quoi ça sert au BAC ?
La distance d’un point à une droite est une question récurrente du BAC : elle apparaît dans les exercices de géométrie (distance entre deux droites parallèles, aire d’un triangle, rayon du cercle inscrit) et comme outil de démonstration. Les lignes de niveau permettent de résoudre graphiquement des problèmes d’optimisation (aire maximale, coût minimal) sans dérivée : c’est un classique des sujets en deux parties.
:::

## Rappels indispensables

Avant d’aller plus loin, trois acquis doivent être maîtrisés :

:::formule Le produit scalaire dans le repère
Soient $\vec{u}(x_u\,;\,y_u)$ et $\vec{v}(x_v\,;\,y_v)$ :
$$
\vec{u}\cdot\vec{v} = x_u x_v + y_u y_v
$$

et aussi
$$
\vec{u}\cdot\vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos\theta \qquad \theta = \widehat{(\vec{u}\,;\vec{v})}.
$$
:::

:::formule Orthogonalité
$$
\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v} = 0
$$

En particulier, $\vec{n}(a\,;\,b)$ est **normal** à la droite d’équation $ax+by+c=0$, et $\vec{d}(-b\,;\,a)$ lui est **directeur**.
:::

:::remarque Équation générale d’une droite
Une droite du plan s’écrit $ax+by+c=0$ avec $(a\,;\,b)\neq(0\,;\,0)$. On peut multiplier ou diviser toute l’équation par un même réel non nul : $2x-4y+6=0$ et $x-2y+3=0$ représentent la **même** droite.
:::

## Distance d’un point à une droite

:::definition Distance d’un point à une droite
Soient $M$ un point du plan et $(D)$ une droite. La **distance** $d\big(M\,;(D)\big)$ est la longueur du segment $[MH]$, où $H$ est le **projeté orthogonal** de $M$ sur $(D)$ : c’est le plus petit des distances entre $M$ et les points de $(D)$.
:::

:::formule Formule cartésienne
Si $(D)$ a pour équation $ax+by+c=0$ et si $M$ a pour coordonnées $(x_M\,;\,y_M)$, alors
$$
\boxed{\,d\big(M\,;(D)\big) = \frac{\big|a x_M + b y_M + c\big|}{\sqrt{a^2+b^2}}\,}
$$
:::

:::methode Calculer une distance point–droite
1. Mettre l’équation de $(D)$ sous la forme $ax+by+c=0$ (tout d’un côté, réduit).
2. Lire les coefficients $a$, $b$, $c$ (les **signes** comptent !).
3. Calculer $ax_M+by_M+c$, prendre la **valeur absolue**.
4. Diviser par $\sqrt{a^2+b^2}$ et simplifier.
:::

:::exemple Application numérique
Soit $M(2\,;\,1)$ et $(D): 3x-4y+10=0$.
$$
d\big(M\,;(D)\big) = \frac{|3\times 2 - 4\times 1 + 10|}{\sqrt{3^2+(-4)^2}} = \frac{|6-4+10|}{\sqrt{25}} = \frac{12}{5} = 2{,}4.
$$

$M$ n’appartient pas à $(D)$ puisque la distance est non nulle, ce qui est cohérent.
:::

:::formule Formule vectorielle
Si $A$ est un point de $(D)$, $\vec{d}$ un vecteur directeur de $(D)$ et $\vec{n}$ un vecteur normal non nul, alors
$$
\boxed{\,d\big(M\,;(D)\big) = \frac{|\vec{AM}\cdot\vec{n}|}{\|\vec{n}\|}\,}
$$
:::

:::exemple Droite passant par deux points
Soient $A(1\,;\,1)$, $B(3\,;\,5)$ et $M(1\,;\,2)$. La droite $(AB)$ admet pour vecteur directeur $\vec{AB}(2\,;\,4)$, donc pour vecteur normal $\vec{n}(4\,;\,-2)$ et, en passant par $A$, pour équation
$$
4(x-1) - 2(y-1) = 0 \iff 2x - y - 1 = 0.
$$

D’où
$$
d\big(M\,;(AB)\big) = \frac{|2\times 1 - 1 - 1|}{\sqrt{2^2+(-1)^2}} = \frac{1}{\sqrt{5}} = \frac{\sqrt{5}}{5}.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la **valeur absolue** : $ax_M+by_M+c$ peut être négatif, une distance n’est jamais négative.
2. Utiliser l’équation $y=mx+p$ dans la formule au lieu de tout ramener à $ax+by+c=0$.
3. Diviser par $\sqrt{a^2+b^2}$… oublié : c’est la cause n°1 de points perdus. Avec $a=3$, $b=-4$, on divise par $5$, pas par $7$.
:::

## Lignes de niveau

:::definition Ligne de niveau
Soit $f$ une fonction définie sur une partie du plan. Pour un réel $k$, la **ligne de niveau d’ordre $k$** est l’ensemble des points du domaine où la fonction prend la valeur $k$ :
$$
\mathcal{C}_k = \big\{(x\,;\,y) \text{ du domaine} \ : \ f(x\,;\,y) = k\big\}.
$$
:::

:::remarque Lecture géométrique
Une ligne de niveau rassemble tous les points de « même altitude » : sur une carte topographique, ce sont les courbes d’égale hauteur. Plus les lignes sont serrées, plus la fonction varie vite dans la région.
:::

:::formule Lignes de niveau usuelles
| Fonction $f(x\,;\,y)$ | Ligne de niveau d’ordre $k$ | Courbe obtenue |
| --- | --- | --- |
| $x^2+y^2$ | $x^2+y^2=k$ ($k>0$) | cercle de centre $O$ et de rayon $\sqrt{k}$ |
| $xy$ | $xy=k$ ($k\neq 0$) | hyperbole aux axes asymptotes |
| $ax+by$ | $ax+by=k$ | droite parallèle à $ax+by=0$ |
| $d\big(P\,;(D)\big)$ | $d\big(P\,;(D)\big)=k$ | deux droites parallèles à $(D)$, de part et d’autre |
:::

:::methode Reconnaître et exploiter une ligne de niveau
1. Fixer la valeur $k$ et écrire l’équation $f(x\,;\,y)=k$.
2. Rechercher dans le tableau ci-dessus la courbe familière (cercle, hyperbole, droite).
3. Interpréter : si $k$ augmente, quelle courbe obtient-on ? (cercle de rayon plus grand, etc.)
4. Pour un problème d’optimisation, chercher la ligne de niveau qui **touche** (est tangente à) la contrainte : c’est là que se trouve l’extremum.
:::

:::exemple Aire maximale d’un rectangle
Un rectangle de périmètre $40$ cm a pour côtés $x$ et $y$ avec $x+y=20$ (contrainte) et pour aire $A=xy$ (objectif).

Les lignes de niveau de $A$ sont les hyperboles $xy=A$. On cherche la plus grande hyperbole rencontrant la droite $x+y=20$. L’hyperbole $xy=100$ est tangente à cette droite au point $(10\,;\,10)$ : l’aire maximale vaut $100$ cm², atteinte pour un carré de côté $10$ cm.
:::

:::piege Attention
- Une ligne de niveau n’est **pas** la courbe de la fonction $x\mapsto f(x\,;\,y)$ : on fige $k$, on ne fait pas varier une variable.
- $k$ doit être atteignable : $x^2+y^2=-3$ ne décrit rien (pas de point du plan).
- Dans un problème, ne pas oublier l’**intervalle de validité** ($x>0$, $y>0$ pour des longueurs).
:::

## Ce qu’il faut retenir

- $d\big(M\,;(ax+by+c=0)\big) = \dfrac{|ax_M+by_M+c|}{\sqrt{a^2+b^2}}$ : équation ramenée à $ax+by+c=0$, valeur absolue, racine du carré des coefficients.
- Version vectorielle : $d = \dfrac{|\vec{AM}\cdot\vec{n}|}{\|\vec{n}\|}$, avec $A$ sur la droite et $\vec{n}$ normal.
- $\vec{n}(a\,;\,b)$ normal et $\vec{d}(-b\,;\,a)$ directeur pour $ax+by+c=0$.
- Ligne de niveau d’ordre $k$ : ensemble des points où $f(x\,;\,y)=k$ ; cercle pour $x^2+y^2$, hyperbole pour $xy$, droite pour une fonction affine.
- En optimisation, l’extremum correspond à la ligne de niveau **tangente** à la contrainte.
