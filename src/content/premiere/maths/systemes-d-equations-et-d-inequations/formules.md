## Systèmes linéaires

:::formule Système de deux équations et deux inconnues
$$
\begin{cases}
a_1 x + b_1 y = c_1 \\
a_2 x + b_2 y = c_2
\end{cases}
$$

- $a_1 b_2 - a_2 b_1 \neq 0$ : solution unique.
- $a_1 b_2 - a_2 b_1 = 0$ et équations proportionnelles : infinité de solutions.
- $a_1 b_2 - a_2 b_1 = 0$ et équations non proportionnelles : aucune solution.
:::

:::formule Résolution par élimination
Multiplier les équations pour aligner les coefficients d’une inconnue, puis soustraire les lignes afin d’éliminer cette inconnue.
:::

:::formule Pivot de Gauss
Opérations autorisées sur le tableau augmenté :
$$
\text{permuter} \quad \Big| \quad \lambda L_i \ (\lambda \neq 0) \quad \Big| \quad L_i + \lambda L_j
$$

On élimine vers le bas, on obtient une matrice triangulaire, puis on **remonte** en partant de la dernière ligne.
:::

:::formule Forme échelonnée
$$
\left(
\begin{array}{ccc|c}
1 & * & * & * \\
0 & 1 & * & * \\
0 & 0 & 1 & *
\end{array}
\right)
$$

Chaque ligne commence par un $1$ (pivot), tous les coefficients sous les pivots sont nuls.
:::

## Signes de la compatibilité

| Dernière ligne du tableau | Interprétation | Solutions |
| --- | --- | --- |
| $0 \quad 0 \quad 0 \mid c$ avec $c \neq 0$ | $0 = c$, absurde | aucune (incompatible) |
| $0 \quad 0 \quad 0 \mid 0$ | ligne inutile | infinité (1 variable libre) |
| Forme triangulaire, tous les pivots non nuls | système déterminé | solution unique |

## Systèmes d’inéquations à deux inconnues

:::formule Écriture générale
$$
\begin{cases}
a_1 x + b_1 y \leq c_1 \\
a_2 x + b_2 y \geq c_2 \\
x \geq 0,\ y \geq 0
\end{cases}
$$

Solution = **intersection** des demi-plans correspondants.
:::

:::formule Droite frontière
La droite $ax + by = c$ sépare le plan en deux demi-plans. Pour l’inéquation $ax + by \leq c$, on teste $O(0\,;\,0)$ (si $O$ n’est pas sur la droite, c’est-à-dire si $c \neq 0$) :
- si $0 \leq c$, le demi-plan solution contient $O$ ;
- sinon, c’est l’autre demi-plan.

Si la droite passe par $O$, on teste un autre point, par exemple $(1\,;\,0)$.
:::

:::remarque Trait plein ou pointillé
$\leq$ ou $\geq$ → trait **plein** (frontière incluse). $<$ ou $>$ → trait **pointillé** (frontière exclue).
:::

## Optimisation

:::formule Fonction objectif
$$
S(x\,;\,y) = ax + by
$$

à maximiser ou minimiser sur la zone admissible.
:::

:::formule Théorème des sommets
Si la zone admissible est un polygone convexe **non vide**, l’extremum de $S$ est atteint à **un sommet** du polygone.
:::

:::methode Calcul du point d’intersection de deux contraintes
Résoudre le système formé des deux équations frontières, puis vérifier que le point obtenu appartient bien à la zone admissible.
:::

:::remarque Conclusion attendue au BAC
Toujours terminer par une phrase complète : « Le (maximum/minimum) vaut … , obtenu pour … », avec les **unités** de l’énoncé.
:::
