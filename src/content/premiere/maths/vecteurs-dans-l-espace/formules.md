## Vecteurs de l'espace

:::formule Opérations
$$
\vec{u}(x_1\,;\,y_1\,;\,z_1) + \vec{v}(x_2\,;\,y_2\,;\,z_2) = (x_1 + x_2\,;\,y_1 + y_2\,;\,z_1 + z_2)
$$
$$
\lambda\vec{u} = (\lambda x\,;\,\lambda y\,;\,\lambda z) \qquad \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}
$$
:::

:::formule Coordonnées d'un vecteur
$$
\boxed{\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)}
$$
:::

:::formule Points remarquables
$$
\text{Milieu de } [AB] : \left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\,;\,\frac{z_A + z_B}{2}\right)
$$
$$
\text{Centre de gravité de } ABC : \left(\frac{x_A + x_B + x_C}{3}\,;\,\frac{y_A + y_B + y_C}{3}\,;\,\frac{z_A + z_B + z_C}{3}\right)
$$
:::

## Colinéarité et alignement

:::formule Colinéarité de deux vecteurs
$$
\boxed{\vec{u} \parallel \vec{v} \iff \exists\, \lambda \in \mathbb{R} : \vec{u} = \lambda\vec{v}}
$$

Coordonnées : $x_1y_2 - x_2y_1 = 0$, $x_1z_2 - x_2z_1 = 0$, $y_1z_2 - y_2z_1 = 0$.
:::

:::formule Alignement de $A$, $B$, $C$
$$
\boxed{\overrightarrow{AB} \parallel \overrightarrow{AC} \ (\text{même origine } A)} \qquad (x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A)
$$
:::

:::remarque Règle d'or
Toujours prendre les vecteurs **partant du même point** : $\overrightarrow{AB}$ et $\overrightarrow{AC}$, jamais $\overrightarrow{AB}$ et $\overrightarrow{CD}$.
:::

## Coplanarité

:::formule Trois vecteurs coplanaires
$$
\boxed{\vec{u}, \vec{v}, \vec{w} \text{ coplanaires} \iff \text{l'un des trois est une combinaison linéaire des deux autres}}
$$
:::

:::formule Quatre points coplanaires ($A$, $B$, $C$ non alignés)
$$
\boxed{\exists\, \alpha, \beta \in \mathbb{R} : \overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}}
$$
:::

:::methode Méthode en 3 étapes
1. Vérifier que $A$, $B$, $C$ ne sont pas alignés.
2. Identifier les coordonnées de $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$ : système à 2 inconnues.
3. Contrôler la **troisième** coordonnée avec la solution trouvée.
:::

## Bases, repères, coordonnées

:::formule Base de l'espace
$$
(\vec{u}\,;\,\vec{v}\,;\,\vec{w}) \text{ base} \iff \vec{u}, \vec{v}, \vec{w} \text{ non coplanaires}
$$

$\Rightarrow$ toute famille de vecteurs admet une **décomposition unique** dans cette base.
:::

:::formule Définition des coordonnées
Dans le repère $(O\,;\,\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ :
$$
\overrightarrow{OM} = x\,\vec{u} + y\,\vec{v} + z\,\vec{w} \iff M(x\,;\,y\,;\,z)
$$
:::

:::formule Distance dans un repère orthonormé
$$
\boxed{\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}}
$$
:::

:::remarque Repère orthonormé et direct
Base de vecteurs **unitaires** et **orthogonaux** deux à deux ; « direct » = même sens que la main droite. C'est le seul repère où les distances se lisent par Pythagore sur les coordonnées.
:::

## À mémoriser absolument

- $\overrightarrow{AB} = B - A$ (coordonnées soustraites dans le bon ordre).
- Alignement : vecteurs de **même origine** proportionnels.
- Coplanarité : $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$, vérifiée sur les **trois** coordonnées.
- Base = trois vecteurs **non coplanaires** ; décomposition unique.
- Distance : racine de la somme des carrés des différences (repère orthonormé).
- Milieu : moyenne des coordonnées ; centre de gravité : division par $3$.
