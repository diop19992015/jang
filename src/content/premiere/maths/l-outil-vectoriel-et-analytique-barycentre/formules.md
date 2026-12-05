## Rappels vectoriels

:::formule Relation de Chasles
$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC} \qquad \overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}
$$
:::

:::formule Colinéarité (plan et espace)
$$
\vec{u}(x_1\,;\,y_1) \text{ et } \vec{v}(x_2\,;\,y_2) \text{ colinéaires} \iff x_1y_2 - x_2y_1 = 0 \ (\vec{u}, \vec{v} \neq \vec{0})
$$

Dans l'espace : les trois déterminants $x_1y_2 - x_2y_1$, $x_1z_2 - x_2z_1$, $y_1z_2 - y_2z_1$ sont nuls.
:::

:::formule Milieu
$$
M\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\right) \qquad \overrightarrow{MA} + \overrightarrow{MB} = 2\,\overrightarrow{MG} \ (G \text{ milieu de } [AB])
$$
:::

## Barycentre

:::formule Définition
$$
G = \lambda_1 A_1 + \dots + \lambda_n A_n \quad \text{avec} \quad \sum_{i=1}^{n} \lambda_i \neq 0, \qquad \sum_{i=1}^{n} \lambda_i \, \overrightarrow{GA_i} = \vec{0}
$$
:::

:::formule Coordonnées
$$
\boxed{G\left(\frac{\sum \lambda_i x_i}{\sum \lambda_i}\,;\,\frac{\sum \lambda_i y_i}{\sum \lambda_i}\right)} \qquad \text{espace : ajouter } \frac{\sum \lambda_i z_i}{\sum \lambda_i}
$$
:::

:::formule Barycentre de 2 points
$$
G = \frac{\lambda A + \mu B}{\lambda + \mu} \qquad \text{milieu si } \lambda = \mu
$$
:::

:::formule Barycentre de 3 points (centre de gravité)
$$
\boxed{G = \frac{A + B + C}{3}} \qquad G\left(\frac{x_A + x_B + x_C}{3}\,;\,\frac{y_A + y_B + y_C}{3}\right)
$$

$G$ appartient à chaque médiane et $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$ ($M$ milieu de $[BC]$).
:::

:::formule Barycentre de 4 points
$$
G = \frac{A + B + C + D}{4}
$$
:::

:::remarque Propriétés clés
- **Unicité** : le barycentre (de coefficients de somme non nulle) est unique — c'est ce qui sert à prouver un concours.
- **Associativité** : $A + (B + C)$ se regroupe : le barycentre de barycentres est le barycentre de l'ensemble.
- **Relation du milieu** : $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MG}$, où $G$ est le milieu de $[AB]$.
:::

## Alignement, concours, coplanarité

:::formule Alignement de $A$, $B$, $C$
$$
\boxed{(x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A)}
$$

Équivalent : $\overrightarrow{AB}$ et $\overrightarrow{BC}$ colinéaires, ou $C = \lambda A + \mu B$ avec $\lambda + \mu = 1$.
:::

:::formule Coplanarité de $A$, $B$, $C$, $D$
$$
\boxed{\exists\, \alpha, \beta \in \mathbb{R} : \ \overrightarrow{AD} = \alpha\,\overrightarrow{AC} + \beta\,\overrightarrow{AB}}
$$

Vérifier la relation sur **toutes** les coordonnées ($x$, $y$ et $z$).
:::

:::methode Démontrer un concours
1. Proposer $G$ (souvent $G = \dfrac{A + B + C}{3}$).
2. Écrire $G$ comme barycentre de deux points de la première droite.
3. Faire de même pour la seconde droite.
4. Conclure par l'**unicité** du barycentre : les droites passent par $G$.
:::

:::exemple Médianes
$M$ milieu de $[BC]$ : $G = \dfrac{A + B + C}{3} = \dfrac{A + 2M}{3}$, donc $G$ appartient à $(AM)$. De même $G = \dfrac{B + 2N}{3}$ avec $N$ milieu de $[AC]$, donc $G \in (BN)$ : les médianes sont concourantes en $G$.
:::

## À mémoriser absolument

- $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ (Chasles).
- Milieu : moyenne des coordonnées ; centre de gravité : $\dfrac{A + B + C}{3}$ ; tétraèdre : $\dfrac{A + B + C + D}{4}$.
- $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$ sur la médiane.
- Alignement : $(x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A)$.
- Coplanarité : $\overrightarrow{AD} = \alpha\overrightarrow{AC} + \beta\overrightarrow{AB}$, sur toutes les coordonnées.
- Concours : un même barycentre, puis unicité.
