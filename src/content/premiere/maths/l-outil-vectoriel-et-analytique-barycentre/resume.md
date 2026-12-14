---
titre: "L’outil vectoriel et analytique : barycentre"
accroche: Rappels sur les vecteurs, extension à l’espace · Barycentre de 2, 3 ou 4 points · Alignement, concours, coplanarité
series: S2, S4, S5
ordre: 45
duree: 45
demo: false
statut: publie
objectifs:
  - Rappels sur les vecteurs, extension à l’espace
  - Barycentre de 2, 3 ou 4 points
  - Alignement, concours, coplanarité
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Rappels de géométrie vectorielle
$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC} \qquad \vec{u} \text{ et } \vec{v} \text{ colinéaires} \iff \vec{u} = \lambda\vec{v}
$$

Milieu $I$ de $[AB]$ : $I\left(\dfrac{x_A + x_B}{2}\,;\,\dfrac{y_A + y_B}{2}\right)$ et, pour tout point $M$, $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$.
:::

:::formule Barycentre : définition
$G = \lambda_1 A_1 + \dots + \lambda_n A_n$ avec $\sum \lambda_i \neq 0$, c'est-à-dire
$$
\sum_{i=1}^{n} \lambda_i \, \overrightarrow{GA_i} = \vec{0}.
$$

Propriétés : **unicité** et **associativité**.
:::

:::formule Coordonnées du barycentre
$$
G\left(\frac{\sum \lambda_i x_i}{\sum \lambda_i}\,;\,\frac{\sum \lambda_i y_i}{\sum \lambda_i}\right)
$$
:::

:::formule Cas remarquables
- Deux points : $G = \dfrac{\lambda A + \mu B}{\lambda + \mu}$ ; milieu si $\lambda = \mu$.
- Trois points (centre de gravité) : $G = \dfrac{A + B + C}{3}$, avec $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$ ($M$ milieu de $[BC]$).
- Quatre points : $G = \dfrac{A + B + C + D}{4}$.
:::

:::formule Alignement et coplanarité
- $A$, $B$, $C$ alignés $\iff \overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires $\iff (x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A)$.
- $A$, $B$, $C$, $D$ coplanaires $\iff \exists\, \alpha, \beta : \overrightarrow{AD} = \alpha\,\overrightarrow{AC} + \beta\,\overrightarrow{AB}$.
:::

## Méthode express

1. **Rappels** : écrire Chasles avant tout calcul vectoriel.
2. **Barycentre** : lister points et coefficients → somme non nulle → moyenne pondérée des coordonnées.
3. **Milieu ou centre de gravité** : reconnaître le cas (2 points égaux / 3 points égaux) puis appliquer la formule courte.
4. **Concours** : proposer $G$, montrer qu'il appartient à chaque droite par associativité, conclure par unicité.
5. **Alignement / coplanarité** : colinéarité de vecteurs (produits croisés) ou combinaison linéaire, en vérifiant **toutes** les coordonnées.
6. **Vérifier** : les coordonnées obtenues satisfont-elles bien l'équation ou la relation annoncée ?

:::erreur Les erreurs qui coûtent des points
1. Oublier de diviser par la somme des coefficients du barycentre.
2. Utiliser le barycentre alors que la somme des coefficients est nulle (barycentre inexistant).
3. Écrire $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{MA}$ : l'ordre des points inverserait le sens.
4. Conclure un alignement sans montrer la colinéarité de vecteurs de même origine.
5. Dans un système de coplanarité, accepter une solution qui ne vérifie pas **toutes** les équations.
:::

## Vocabulaire

- **Barycentre** : point unique équivalent à une moyenne pondérée de points.
- **Coefficient (poids)** : réel affecté à chaque point dans le barycentre.
- **Associativité** : regrouper ou séparer les points ne change pas le barycentre final.
- **Centre de gravité** : barycentre à poids égaux de trois points (ou quatre).
- **Médiane** : droite reliant un sommet au milieu du côté opposé.
- **Concours** : trois droites ou plus passant par un même point.
- **Alignement** : points situés sur une même droite (vecteurs colinéaires).
- **Coplanarité** : points situés dans un même plan (vecteurs coplanaires).
