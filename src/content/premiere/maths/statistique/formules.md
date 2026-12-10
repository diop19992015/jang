## Série à une variable

:::formule Tableau d'une série
| $x_i$ | $n_i$ (effectif) | $f_i = n_i/N$ | $n_i x_i$ |
| --- | --- | --- | --- |

$$
\sum n_i = N \qquad \sum f_i = 1 \qquad \bar{x} = \frac{\sum n_i x_i}{N}
$$
:::

:::formule Indicateurs
| Indicateur | Calcul | Remarque |
| --- | --- | --- |
| Moyenne | $\dfrac{\sum n_i x_i}{N}$ | pondérée par les effectifs |
| Mode | valeur de max $n_i$ | peut être plusieurs |
| Médiane | valeur à la position $N/2$ | série **ordonnée** |
| Étendue | $x_{\max} - x_{\min}$ | dispersion brute |
:::

:::remarque Position de la médiane
- $N$ **impair** : position $\dfrac{N+1}{2}$ (valeur exacte) ;
- $N$ **pair** : position $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$ : médiane = **moyenne des deux** valeurs.

Ex. : $N = 7$ → 4ᵉ valeur ; $N = 8$ → moyenne des 4ᵉ et 5ᵉ.
:::

:::formule Fréquences cumulées
$$
F_i = f_1 + f_2 + \dots + f_i \qquad (\text{croissantes, finissant à } 1)
$$

La médiane est la première valeur dont $F_i \geq \dfrac{1}{2}$.
:::

## Série à deux variables

:::formule Point moyen
$$
\bar{x} = \frac{\sum n_i x_i}{N} \qquad \bar{y} = \frac{\sum n_i y_i}{N} \qquad M(\bar{x}\,;\bar{y})
$$
:::

:::remarque Propriétés du point moyen
- $M$ est le **centre de gravité** du nuage ;
- $M$ appartient à **toute** droite d'ajustement $y = ax + b$ (car $\bar{y} = a\bar{x} + b$) ;
- $M$ se situe dans la zone « dense » du nuage.
:::

## Ajustement à main levée

:::formule Méthode
1. Tracer le nuage et le point moyen $M$ ;
2. tracer à main levée une droite passant par $M$, répartissant les points de part et d'autre ;
3. lire deux points $P_1(x_1\,;y_1)$ et $P_2(x_2\,;y_2)$ **sur la droite** ;
4. $$
   a = \frac{y_2 - y_1}{x_2 - x_1} \qquad b = y_1 - a x_1 \ (\text{ou } b = \bar{y} - a\bar{x})
   $$
:::

## Méthode de Mayer

:::formule Étapes
1. Ranger les individus (ordre croissant de $x$) et les couper en **deux moitiés** d'effectifs égaux ;
2. calculer le point moyen de chaque moitié : $A(\bar{x}_1\,;\bar{y}_1)$, $B(\bar{x}_2\,;\bar{y}_2)$ ;
3. droite passant par $A$ et $B$ :
$$
\boxed{a = \frac{\bar{y}_2 - \bar{y}_1}{\bar{x}_2 - \bar{x}_1} \qquad b = \bar{y}_1 - a\bar{x}_1}
$$
4. écrire $y = ax + b$ ; contrôle : la droite passe près de $M(\bar{x}\,;\bar{y})$.
:::

:::formule Exemple
$A(2\,;5)$ et $B(6\,;13)$ :
$$
a = \frac{13 - 5}{6 - 2} = 2, \qquad b = 5 - 2 \times 2 = 1 \quad \Rightarrow \quad y = 2x + 1
$$

*Interprétation :* quand $x$ augmente de 1, $y$ augmente en moyenne de 2 unités ; en $x = 0$, $y = 1$.
:::

:::piege Pièges de l'ajustement
- Deux droites « à main levée » valables peuvent coexister : le correcteur accepte une plage, **à condition** qu'elle passe par $M$.
- Toujours **lire les points sur la droite tracée**, pas les coordonnées d'un point du nuage.
- Donner l'**unité** de $a$ (unité de $y$ par unité de $x$).
:::
