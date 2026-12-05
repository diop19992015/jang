## Nuage et point moyen

:::formule Point moyen
$$
\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i \qquad \bar{y} = \frac{1}{n} \sum_{i=1}^n y_i \qquad M(\bar{x}\,;\bar{y})
$$

Propriétés : $\sum \Delta x_i = 0$ ; $M$ appartient à toute droite $y = ax + b$ d'ajustement.
:::

:::remarque Écarts
$$
\Delta x_i = x_i - \bar{x} \qquad \Delta y_i = y_i - \bar{y}
$$

Nuage croissant : $\Delta x_i$ et $\Delta y_i$ de **même signe** la plupart du temps → produits positifs.
:::

## Covariance

:::formule Définitions
$$
\boxed{\text{Cov}(x\,;y) = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}) = \frac{S_{xy}}{n}}
$$

$$
S_{xy} = \sum \Delta x_i \Delta y_i \qquad S_{xx} = \sum \Delta x_i^2 \qquad S_{yy} = \sum \Delta y_i^2
$$
:::

:::formule Interprétation
| Cov | Sens |
| --- | --- |
| $\text{Cov} > 0$ | relation **croissante** |
| $\text{Cov} < 0$ | relation **décroissante** |
| $\text{Cov} = 0$ | pas de corrélation **linéaire** (relation possible non linéaire) |
:::

:::remarque Unités
La covariance dépend des unités de $x$ et $y$ (ex. $h \cdot$note). Pour comparer, on utilise le coefficient de corrélation, **sans unité**.
:::

## Droites de régression

:::formule Droite des moindres carrés
$$
\boxed{a = \frac{S_{xy}}{S_{xx}} \qquad b = \bar{y} - a\bar{x}}
$$

$y = ax + b$ passe par $M(\bar{x}\,;\bar{y})$ (vérification : $a\bar{x} + b = \bar{y}$).
:::

:::formule Calcul pas à pas
1. Tableau : $x_i$, $y_i$, $\Delta x_i$, $\Delta y_i$, $\Delta x_i\Delta y_i$, $\Delta x_i^2$ ;
2. sommes : $S_{xy}$, $S_{xx}$ ;
3. $a = S_{xy}/S_{xx}$, $b = \bar{y} - a\bar{x}$ ;
4. vérifier $M$ sur la droite.
:::

:::formule Exemple
$\bar{x} = 3$, $\bar{y} = 5$, $S_{xy} = 8$, $S_{xx} = 4$ :
$$
a = \frac{8}{4} = 2, \qquad b = 5 - 2 \times 3 = -1 \qquad \Rightarrow \qquad y = 2x - 1
$$
En $x = 4$ : $y = 7$ ; en $x = 0$ : $y = -1$.
:::

## Corrélation

:::formule Coefficient de Pearson
$$
\boxed{r = \frac{S_{xy}}{\sqrt{S_{xx} \, S_{yy}}}} \qquad -1 \leq r \leq 1
$$
:::

:::formule Lecture de $r$
| Valeur de $r$ | Interprétation |
| --- | --- |
| $r \approx +1$ | corrélation positive **très forte** (nuage serré croissant) |
| $r \approx -1$ | corrélation négative **très forte** |
| $r \approx 0$ | corrélation linéaire **faible ou nulle** |

$|r| \geq 0{,}7$ souvent jugé « fort » ; $r$ et $a$ ont toujours le **même signe**.
:::

:::piege Pièges
- $r$ proche de 0 ne dit rien sur les relations non linéaires ($y = x^2$ centrée peut avoir $r = 0$).
- $a$ et $r$ : ne pas confondre **pente** (avec unités) et **corrélation** (sans unité, bornée).
- Extrapoler $y = ax + b$ loin des données observées : conclusions fragiles.
:::
