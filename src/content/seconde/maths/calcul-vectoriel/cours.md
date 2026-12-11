---
titre: Calcul vectoriel
accroche: Consolidation des acquis sur les vecteurs · Combinaisons linéaires · Barycentre de deux et de trois points
series: S1, S2, S3, S4, S5, STIDD
ordre: 9
duree: 45
demo: false
statut: publie
objectifs:
  - Consolidation des acquis sur les vecteurs
  - Combinaisons linéaires
  - Barycentre de deux et de trois points
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le calcul vectoriel est l’un des outils les plus puissants du programme de Seconde S : milieu, barycentre, colinéarité, équations de droites et de plans. Au BAC, il apparaît dans presque tous les exercices de géométrie et permet de résoudre des problèmes très rapidement, une fois la méthode maîtrisée.
:::

## Rappels sur les vecteurs

:::definition Vecteur
Un vecteur est une translation : il est défini par sa **direction**, son **sens** et sa **norme** (ou longueur). On le note $\overrightarrow{AB}$.

Deux vecteurs sont **égaux** s’ils ont la même direction, le même sens et la même norme, quel que soit le point de départ.
:::

:::formule Opérations sur les vecteurs
Pour $\vec{u}$, $\vec{v}$ vecteurs et $\lambda$ réel :
- $\vec{u}+\vec{v}=\vec{v}+\vec{u}$ (commutativité) ;
- $(\vec{u}+\vec{v})+\vec{w}=\vec{u}+(\vec{v}+\vec{w})$ (associativité) ;
- $\lambda(\vec{u}+\vec{v})=\lambda\vec{u}+\lambda\vec{v}$ ;
- $\vec{0}$ est le vecteur nul ;
- $\overrightarrow{AB}=\overrightarrow{AO}+\overrightarrow{OB}=\overrightarrow{OB}-\overrightarrow{OA}$.
:::

:::exemple Relation de Chasles
$$
\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}
$$

Si $M$ est le milieu de $[AB]$, alors $\overrightarrow{AM}=\dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$.
:::

:::erreur Attention
$\overrightarrow{AB}+\overrightarrow{BA}=\vec{0}$, mais $\overrightarrow{AB}+\overrightarrow{CD}$ ne se simplifie pas si les vecteurs ne sont pas liés. Toujours vérifier que les vecteurs sont de même nature (tous libres, ou tous portés par la même droite).
:::

## Combinaisons linéaires

:::definition Combinaison linéaire
Soient $\vec{u}$ et $\vec{v}$ deux vecteurs non colinéaires. Toute combinaison $\lambda\vec{u}+\mu\vec{v}$ avec $\lambda$, $\mu$ réels est une **combinaison linéaire** de $\vec{u}$ et $\vec{v}$.

Un vecteur est nul si et seulement si ses deux coefficients sont nuls.
:::

:::methode Montrer que trois points sont alignés
1. Exprimer deux vecteurs à partir d’un même point (par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$).
2. Vérifier qu’ils sont **proportionnels** : $\overrightarrow{AB}=\lambda\overrightarrow{AC}$.
3. S’ils le sont, les points $A$, $B$, $C$ sont alignés.
:::

:::exemple Vérifier l’alignement
$A(1\,;0)$, $B(3\,;2)$, $C(5\,;4)$ :

$$
\overrightarrow{AB}=(2\,;2), \qquad \overrightarrow{AC}=(4\,;4)=2\overrightarrow{AB}.
$$

Les vecteurs sont proportionnels : $A$, $B$, $C$ sont alignés.
:::

:::methode Résoudre une équation vectorielle
1. Tout développer en conservant les parenthèses.
2. Regrouper les vecteurs de même « nature » des deux côtés.
3. Utiliser le fait que $\vec{u}$ et $\vec{v}$ non colinéaires ont des combinaisons linéaires égales si et seulement si les coefficients sont égaux.
:::

:::exemple
$\lambda\vec{u}+2\vec{v}=3\vec{u}-\mu\vec{v}$ avec $\vec{u}$, $\vec{v}$ non colinéaires donne $\lambda=3$ et $\mu=2$.
:::

## Barycentre de deux points

:::definition Barycentre de deux points
Le barycentre $G$ des points $A$ et $B$ de masses $a$ et $b$ est l’unique point vérifiant :

$$
a\overrightarrow{GA}+b\overrightarrow{GB}=\vec{0}
$$

Le milieu de $[AB]$ est le barycentre de masses égales ($a=b=1$).
:::

:::formule Barycentre de deux points
Si $G=\frac{aA+bB}{a+b}$, alors :

$$
\overrightarrow{OG}=\frac{a\overrightarrow{OA}+b\overrightarrow{OB}}{a+b}
$$

Le barycentre des deux points $A$ et $B$ de masses $a$ et $b$ est le point $G$ tel que $\overrightarrow{AG}=\dfrac{b}{a+b}\overrightarrow{AB}$.
:::

:::exemple Le milieu
Pour $A(1\,;5)$ et $B(7\,;9)$, le milieu $M$ a pour coordonnées :

$$
M\left(\frac{1+7}{2}\,;\frac{5+9}{2}\right)=(4\,;7).
$$
:::

## Barycentre de trois points

:::formule Barycentre de trois points
Pour des points $A$, $B$, $C$ de masses $a$, $b$, $c$ :

$$
\overrightarrow{OG}=\frac{a\overrightarrow{OA}+b\overrightarrow{OB}+c\overrightarrow{OC}}{a+b+c}
$$

En coordonnées :

$$
G\left(\frac{ax_A+bx_B+cx_C}{a+b+c}\,;\frac{ay_A+by_B+cy_C}{a+b+c}\right)
$$
:::

:::methode Calculer un barycentre
1. Identifier les masses (par défaut, masses égales à 1).
2. Appliquer la formule en $x$ puis en $y$.
3. Vérifier que la somme des masses est non nulle.
:::

:::exemple Barycentre de trois points
$A(0\,;0)$, $B(6\,;0)$, $C(0\,;4)$, masses égales :

$$
G\left(\frac{0+6+0}{3}\,;\frac{0+0+4}{3}\right)=(2\,;1{,}33).
$$
:::

:::piege Propriété importante
Si $G$ est le barycentre de $A$, $B$, $C$ avec masses égales, alors $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$. Et le barycentre de $G$ et $A$ de masses 2 et 1 est le barycentre de $B$ et $C$ de masses 1 et 1 : propriété très utilisée au BAC.
:::

:::remarque Ordre indifférent
Le barycentre ne dépend pas de l’ordre des points : barycentre de $A$, $B$, $C$ = barycentre de $C$, $B$, $A$. De plus, $\overrightarrow{G_1G_2}=\overrightarrow{OG_2}-\overrightarrow{OG_1}$.
:::

## Vocabulaire du chapitre

- **Vecteur** : direction, sens, norme.
- **Combinaison linéaire** : $\lambda\vec{u}+\mu\vec{v}$.
- **Colinéarité** : vecteurs de même direction (ou opposés).
- **Barycentre** : point équilibré par des masses.
- **Relation de Chasles** : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.

## Ce qu’il faut retenir

- $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ est la relation fondamentale.
- Deux vecteurs non nuls sont colinéaires s’ils sont proportionnels.
- Milieu : coordonnées moyennes des deux points.
- Barycentre de trois points : moyenne pondérée des coordonnées.
- $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ si masses égales.
- Une égalité vectorielle entre vecteurs non colinéaires donne deux égalités scalaires (les coefficients).
