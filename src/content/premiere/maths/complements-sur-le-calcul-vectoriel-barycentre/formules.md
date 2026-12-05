## Barycentre de deux points

:::formule Formule générale
$$
G = \frac{\alpha A + \beta B}{\alpha + \beta} \qquad \text{avec } \alpha + \beta \neq 0
$$
:::

| Poids $(\alpha\,;\,\beta)$ | Point $G$ | Position |
| --- | --- | --- |
| $(1\,;\,1)$ | milieu de $[AB]$ | $\overrightarrow{AG} = \frac{1}{2}\overrightarrow{AB}$ |
| $(1\,;\,2)$ | $\dfrac{A + 2B}{3}$ | $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AB}$ |
| $(1\,;\,-1)$ | — | somme nulle : **interdit** |
| $\alpha + \beta = 1$ | $G = \alpha A + \beta B$ | forme convexe |

:::formule Repérage sur $(AB)$
$$
\overrightarrow{AG} = \frac{\beta}{\alpha+\beta}\,\overrightarrow{AB} \qquad \overrightarrow{GB} = \frac{\alpha}{\alpha+\beta}\,\overrightarrow{AB}
$$
:::

## Barycentre de trois points et plus

:::formule Trois points
$$
G = \frac{\alpha A + \beta B + \gamma C}{\alpha + \beta + \gamma} \qquad (\alpha + \beta + \gamma \neq 0)
$$
:::

:::formule Propriété caractéristique
Pour tout point $M$ du plan :
$$
(\alpha+\beta+\gamma)\,\overrightarrow{MG} = \alpha\,\overrightarrow{MA} + \beta\,\overrightarrow{MB} + \gamma\,\overrightarrow{MC}
$$
:::

:::formule $n$ points
$$
G = \frac{\alpha_1 M_1 + \alpha_2 M_2 + \dots + \alpha_n M_n}{\alpha_1 + \alpha_2 + \dots + \alpha_n}
$$
:::

| Système | Résultat |
| --- | --- |
| $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ | centre de gravité de $ABC$ |
| $\{(M\,;\,2)\,;\,(A\,;\,1)\}$ avec $M$ milieu de $[BC]$ | même centre de gravité $G$, et $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AM}$ |
| Poids égaux pour $n$ points | $G = \dfrac{M_1 + \dots + M_n}{n}$ |

:::formule Coordonnées du centre de gravité
$$
G\left(\frac{x_A + x_B + x_C}{3}\,;\,\frac{y_A + y_B + y_C}{3}\right)
$$
:::

## Homogénéité et barycentres partiels

:::formule Homogénéité
$$
\text{bary}\{(A\,;\,k\alpha)\,;\,(B\,;\,k\beta)\,;\,(C\,;\,k\gamma)\} = \text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\}, \quad k \neq 0
$$

Exemple : $(1\,;\,2\,;\,3)$ et $(2\,;\,4\,;\,6)$ donnent le même point.
:::

:::formule Regroupement (associativité)
$$
\text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\,;\,(C\,;\,\gamma)\} = \text{bary}\{\big(G_{AB}\,;\,\alpha+\beta\big)\,;\,(C\,;\,\gamma)\}
$$

avec $G_{AB} = \text{bary}\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$ : **les poids s’additionnent**.
:::

:::remarque Alignement
$A$, $B$, $C$ alignés $\iff$ $\overrightarrow{AB} \wedge \overrightarrow{AC} = 0$, soit
$x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B) = 0$.

Autrement : montrer que $C$ est barycentre de $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$ avec $\alpha + \beta \neq 0$.
:::

## Équations paramétriques de droites

:::formule Système paramétrique
Avec $A(x_A\,;\,y_A) \in (D)$ et $\vec{d}(u\,;\,v)$ vecteur directeur non nul :
$$
\begin{cases} x = x_A + t\,u \\ y = y_A + t\,v \end{cases} \qquad t \in \mathbb{R}
$$
:::

:::formule Passer de la paramétrique à la cartésienne
Isoler $t$ dans une équation, substituer dans l’autre.

Exemple : $x = 1 + t$, $y = 2 + 2t$ $\Rightarrow$ $t = x - 1$ $\Rightarrow$ $y = 2x$.
:::

:::remarque Droite passant par deux points
Avec $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ :
$$
\vec{d} = \overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A), \qquad
\begin{cases} x = x_A + t(x_B - x_A) \\ y = y_A + t(y_B - y_A) \end{cases}
$$

$t = 0$ donne $A$, $t = 1$ donne $B$ : vérification immédiate.
:::

:::piege Pièges classiques
- $\alpha + \beta + \gamma = 0$ : le barycentre n’existe pas.
- Oublier de diviser par la somme des poids.
- Vecteur directeur nul ou non directeur de la droite.
- Intersection de deux droites : il faut égaliser **les deux** équations (en $t$ et en $s$), pas une seule.
:::
