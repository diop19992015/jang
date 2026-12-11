---
titre: "Compléments sur le calcul vectoriel : barycentre"
accroche: Barycentre de plus de trois points · Homogénéité, barycentres partiels · Équations paramétriques de droites
series: S1, S3, STIDD
ordre: 14
duree: 45
demo: false
objectifs:
  - Barycentre de plus de trois points
  - Homogénéité, barycentres partiels
  - Équations paramétriques de droites
---

:::remarque À quoi ça sert au BAC ?
Le barycentre est l’outil le plus efficace pour les démonstrations de géométrie plane : concours des médianes, points de division, alignements, construction de points remarquables. Une question de barycentre (2 à 3 points) apparaît presque chaque année. L’équation paramétrique d’une droite, elle, sert à calculer des intersections, à vérifier un alignement et à passer rapidement de deux points à une équation cartésienne.
:::

## Rappels : le barycentre de deux points

:::definition Barycentre de deux points
Soient $A$ et $B$ deux points et $\alpha$, $\beta$ deux réels de somme non nulle. Le **barycentre** du système $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$ est l’unique point $G$ vérifiant, pour tout point $O$ du plan,
$$
(\alpha + \beta)\,\overrightarrow{OG} = \alpha\,\overrightarrow{OA} + \beta\,\overrightarrow{OB},
$$
c’est-à-dire, sous forme de « moyenne pondérée » :
$$
G = \frac{\alpha A + \beta B}{\alpha + \beta}.
$$
:::

:::formule Position sur la droite $(AB)$
$G$ appartient à la droite $(AB)$ et
$$
\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\,\overrightarrow{AB}, \qquad \overrightarrow{GB} = \frac{\alpha}{\alpha + \beta}\,\overrightarrow{AB}.
$$

- $\alpha = \beta \neq 0$ : $G$ est le **milieu** de $[AB]$ ($\overrightarrow{AG} = \frac{1}{2}\overrightarrow{AB}$) ;
- $\alpha + \beta = 1$ : $G = \alpha A + \beta B$ (forme « convexe », très commode).
:::

:::exemple Calcul numérique
Soient $A(1\,;\,2)$, $B(5\,;\,6)$, $\alpha = 1$ et $\beta = 3$ :
$$
G = \frac{1 \times A + 3 \times B}{4} = \left(\frac{1 + 15}{4}\,;\,\frac{2 + 18}{4}\right) = (4\,;\,5).
$$
Vérification : $\overrightarrow{AG}(3\,;\,3)$ et $\overrightarrow{AB}(4\,;\,4)$, donc $\overrightarrow{AG} = \frac{3}{4}\overrightarrow{AB}$. ✓
:::

## Barycentre de trois points

:::definition Barycentre de trois points
Soient $A$, $B$, $C$ trois points et $\alpha$, $\beta$, $\gamma$ trois réels de somme non nulle. Le barycentre du système $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\}$ est l’unique point $G$ tel que
$$
\boxed{G = \frac{\alpha A + \beta B + \gamma C}{\alpha + \beta + \gamma}}
$$
:::

:::formule Propriété caractéristique (réciproque)
Si $G = \dfrac{\alpha A + \beta B + \gamma C}{\alpha + \beta + \gamma}$, alors pour **tout** point $M$ du plan,
$$
(\alpha + \beta + \gamma)\,\overrightarrow{MG} = \alpha\,\overrightarrow{MA} + \beta\,\overrightarrow{MB} + \gamma\,\overrightarrow{MC}.
$$
Cette égalité vectorielle est la clé des démonstrations : on la vérifie en un point $M$ bien choisi ($A$, $O$…), et elle donne la position de $G$ dans le plan.
:::

:::methode Calculer un barycentre de trois points
1. Vérifier que $\alpha + \beta + \gamma \neq 0$.
2. Composer les coordonnées : $x_G = \dfrac{\alpha x_A + \beta x_B + \gamma x_C}{\alpha + \beta + \gamma}$ et de même pour $y_G$.
3. Simplifier la fraction (diviser par le PMCG si possible).
4. Vérifier (rapide) : si les poids sont égaux, $G$ est le centre de gravité, « au milieu » des trois points.
:::

:::exemple Centre de gravité
$A(0\,;\,0)$, $B(4\,;\,0)$, $C(2\,;\,6)$ : poids égaux ($1\,;\,1\,;\,1$), somme $3$.
$$
G = \left(\frac{0 + 4 + 2}{3}\,;\,\frac{0 + 0 + 6}{3}\right) = (2\,;\,2).
$$
:::

## Barycentre de plus de trois points

:::formule Généralisation
Soient $M_1$, $M_2$, …, $M_n$ des points et $\alpha_1$, $\alpha_2$, …, $\alpha_n$ des réels de somme non nulle. Le barycentre du système $\{(M_1\,;\,\alpha_1)\,;\,\dots\,;\,(M_n\,;\,\alpha_n)\}$ est
$$
\boxed{G = \frac{\alpha_1 M_1 + \alpha_2 M_2 + \dots + \alpha_n M_n}{\alpha_1 + \alpha_2 + \dots + \alpha_n}}
$$
:::

:::remarque Cas des poids égaux
Si $\alpha_1 = \alpha_2 = \dots = \alpha_n \neq 0$, alors
$$
G = \frac{M_1 + M_2 + \dots + M_n}{n},
$$
c’est le **centre de gravité** des $n$ points : moyenne de leurs coordonnées. Pour $n = 2$, c’est le milieu ; pour $n = 3$, c’est le point de concours des médianes.
:::

:::exemple Quatre points
$A(0\,;\,0)$, $B(4\,;\,0)$, $C(4\,;\,3)$, $D(0\,;\,3)$ (un rectangle) : le centre de gravité est
$$
G = \left(\frac{0 + 4 + 4 + 0}{4}\,;\,\frac{0 + 0 + 3 + 3}{4}\right) = (2\,;\,1{,}5),
$$
le centre du rectangle, comme le veut la symétrie.
:::

## Homogénéité et barycentres partiels

:::formule Homogénéité
Multiplier **tous** les poids d’un système par un même réel $k \neq 0$ ne change pas le barycentre :
$$
\text{bary}\{(A\,;\,k\alpha)\,;\,(B\,;\,k\beta)\,;\,(C\,;\,k\gamma)\} = \text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\}.
$$
Ainsi, $(1\,;\,2\,;\,3)$ et $(2\,;\,4\,;\,6)$ donnent exactement le même point.
:::

:::formule Barycentres partiels (associativité)
Pour regrouper les points, on remplace un sous-système par **son** barycentre, en lui attribuant la **somme** des poids remplacés :
$$
\text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\} = \text{bary}\{(G_{AB}\,;\,\alpha+\beta)\,;\,(C\,;\,\gamma)\},
$$
où $G_{AB} = \text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$.
:::

:::methode Réduire un barycentre de quatre points
1. Regrouper $A$ et $B$ en $G_{AB}$ de poids $\alpha + \beta$.
2. Regrouper $C$ et $D$ en $G_{CD}$ de poids $\gamma + \delta$.
3. Le barycentre cherché est le barycentre de $\{(G_{AB}\,;\,\alpha+\beta)\,;\,(G_{CD}\,;\,\gamma+\delta)\}$ : deux points au lieu de quatre.

Les poids doivent toujours être **additionnés** quand on fusionne, jamais conservés tels quels.
:::

:::piege L’erreur classique
Remplacer trois points par leurs barycentres partiels **sans additionner les poids** : si $G_{AB}$ a pour poids $\alpha + \beta$, écrire $\{(G_{AB}\,;\,\alpha)\,;\,(C\,;\,\gamma)\}$ donne un autre point. La somme des poids doit rester égale à la somme initiale.
:::

## Concours et alignement par le barycentre

:::formule Concours des médianes
Le centre de gravité $G$ d’un triangle $ABC$ est à la fois :
- le barycentre de $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ ;
- le barycentre de $\{(M\,;\,2)\,;\,(A\,;\,1)\}$, où $M$ est le milieu de $[BC]$.

D’où $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$ : les trois médianes concourent en $G$, qui les divise dans le rapport $2\,;\,1$.
:::

:::formule Alignement
Trois points $A$, $B$, $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c’est-à-dire (repère)
$$
x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B) = 0.
$$
Autre méthode : montrer que $C$ est le barycentre de $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$ avec $\alpha + \beta \neq 0$ — alors $C \in (AB)$.
:::

## Équations paramétriques de droites

:::definition Équation paramétrique
Soient $A$ un point de la droite $(D)$ et $\vec{d}(u\,;\,v)$ un vecteur directeur non nul de $(D)$. On a, pour tout point $M$ du plan,
$$
M \in (D) \iff \overrightarrow{OM} = \overrightarrow{OA} + t\,\vec{d}, \quad t \in \mathbb{R},
$$
ce qui donne le **système paramétrique** :
$$
\boxed{\begin{cases} x = x_A + t\,u \\ y = y_A + t\,v \end{cases} \qquad t \in \mathbb{R}}
$$
:::

:::methode Écrire l’équation paramétrique d’une droite
1. Choisir un point $A$ de la droite (souvent l’un des deux points donnés).
2. Calculer un vecteur directeur : $\vec{d} = \overrightarrow{AB}$ si la droite passe par $A$ et $B$.
3. Écrire $x = x_A + t\,u$ et $y = y_A + t\,v$.
4. Vérifier avec le second point (une valeur de $t$ doit le donner).
:::

:::exemple Passer de deux points à la paramétrique puis à la cartésienne
$A(1\,;\,2)$, $B(4\,;\,8)$ : $\overrightarrow{AB}(3\,;\,6)$, on peut prendre $\vec{d}(1\,;\,2)$.
$$
\begin{cases} x = 1 + t \\ y = 2 + 2t \end{cases}
$$
Élimination de $t$ : $t = x - 1$, donc $y = 2 + 2(x - 1)$, soit $y = 2x$ : forme cartésienne de $(AB)$.
:::

:::erreur Erreurs qui coûtent des points
1. Oublier que $\vec{d}$ est **non nul** : $(u\,;\,v) \neq (0\,;\,0)$.
2. Utiliser un vecteur qui n’est pas directeur de la droite (par exemple $\overrightarrow{AC}$ avec $C$ hors de la droite).
3. Écrire $x = t\,u$ sans le point de départ : il faut $x_A + t\,u$, sinon la droite passe par l’origine.
4. Mélanger paramètre et coordonnées : $t$ est une inconnue auxiliaire, pas une coordonnée du point.
:::

:::remarque Usage de la paramétrique au BAC
- **Intersection** de deux droites : égaler les deux systèmes et résoudre en $t$ et $s$.
- **Appartenance** : montrer qu’il existe $t$ vérifiant les deux équations.
- **Alignement** : écrire la droite passant par deux des points et vérifier que le troisième correspond à une valeur de $t$.
:::

## Ce qu’il faut retenir

- Barycentre de $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\}$ : $G = \dfrac{\alpha A + \beta B + \gamma C}{\alpha + \beta + \gamma}$, exige $\alpha + \beta + \gamma \neq 0$.
- Propriété caractéristique : $(\alpha+\beta+\gamma)\overrightarrow{MG} = \alpha\overrightarrow{MA} + \beta\overrightarrow{MB} + \gamma\overrightarrow{MC}$ pour tout $M$.
- Homogénéité : multiplier tous les poids par $k \neq 0$ ne change rien ; barycentres partiels : additionner les poids en regroupant.
- Centre de gravité (poids égaux) : moyenne des coordonnées ; $G$ divise chaque médiane en $2\,;\,1$.
- Équation paramétrique : $x = x_A + t\,u$, $y = y_A + t\,v$ avec un point $A$ et un vecteur directeur $\vec{d}(u\,;\,v)$ ; élimination de $t$ donne la forme cartésienne.
