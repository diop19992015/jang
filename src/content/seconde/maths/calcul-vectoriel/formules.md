## Opérations sur les vecteurs

:::formule Propriétés
- $\vec{u}+\vec{v}=\vec{v}+\vec{u}$
- $(\vec{u}+\vec{v})+\vec{w}=\vec{u}+(\vec{v}+\vec{w})$
- $\lambda(\vec{u}+\vec{v})=\lambda\vec{u}+\lambda\vec{v}$
- $\vec{u}+\vec{0}=\vec{u}$
- $\overrightarrow{AB}+\overrightarrow{BA}=\vec{0}$
:::

:::formule Relations utiles
$$
\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}, \qquad
\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}, \qquad
\overrightarrow{AB}=-\overrightarrow{BA}
$$
:::

| Situation | Relation |
| --- | --- |
| $M$ milieu de $[AB]$ | $\overrightarrow{AM}=\dfrac{1}{2}\overrightarrow{AB}$, $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$ |
| $M$ tel que $\overrightarrow{AM}=\lambda\overrightarrow{AB}$ | $\overrightarrow{OM}=(1-\lambda)\overrightarrow{OA}+\lambda\overrightarrow{OB}$ |
| $G$ barycentre de $A$, $B$ (masses $a$, $b$) | $(a+b)\overrightarrow{OG}=a\overrightarrow{OA}+b\overrightarrow{OB}$ |

## Colinéarité

:::formule Critères
Pour $\overrightarrow{AB}=(x_1\,;y_1)$ et $\overrightarrow{AC}=(x_2\,;y_2)$ :
$$
\overrightarrow{AB} \text{ et } \overrightarrow{AC} \text{ colinéaires} \iff x_1y_2-x_2y_1=0
$$
:::

:::remarque Test de proportionnalité
Il existe $\lambda$ tel que $\overrightarrow{AB}=\lambda\overrightarrow{AC}$ si et seulement si les coordonnées sont proportionnelles. Si l’un des vecteurs est nul, l’alignement est immédiat (points confondus ou $A=B$).
:::

## Barycentres

:::formule Barycentre de deux points
$$
G=\frac{aA+bB}{a+b} \iff (a+b)\overrightarrow{OG}=a\overrightarrow{OA}+b\overrightarrow{OB}
$$

En coordonnées : $G\left(\dfrac{ax_A+bx_B}{a+b}\,;\dfrac{ay_A+by_B}{a+b}\right)$
:::

:::formule Barycentre de trois points
$$
G=\frac{aA+bB+cC}{a+b+c} \iff (a+b+c)\overrightarrow{OG}=a\overrightarrow{OA}+b\overrightarrow{OB}+c\overrightarrow{OC}
$$
:::

| Cas particulier | Résultat |
| --- | --- |
| Milieu de $[AB]$ | masses $1$ et $1$ |
| Centre du triangle $ABC$ (masses égales) | $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ |
| $G$ barycentre de $A$, $B$, $C$ | barycentre de $G$ et $A$ (masses 3 et 1) = barycentre de $B$ et $C$ (masses 1 et 1) |

:::remarque Propriétés
- L’ordre des points est indifférent.
- Le barycentre est défini si la somme des masses est non nulle.
- $\overrightarrow{G_1G_2}=\overrightarrow{OG_2}-\overrightarrow{OG_1}$, indépendant de l’origine $O$.
:::

## Combinaisons linéaires

:::formule Théorème de la base
Si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires, tout vecteur $\vec{w}$ s’écrit de façon **unique** $\vec{w}=\lambda\vec{u}+\mu\vec{v}$.

Deux combinaisons linéaires de $\vec{u}$, $\vec{v}$ non colinéaires sont égales si et seulement si les coefficients sont deux à deux égaux.
:::

:::remarque Conséquence
L’équation vectorielle $\lambda\vec{u}+2\vec{v}=3\vec{u}-\mu\vec{v}$ donne immédiatement le système $\lambda=3$, $\mu=2$.
:::
