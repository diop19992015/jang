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

:::remarque À quoi ça sert au BAC ?
Le barycentre est l'outil « tout-en-un » de la géométrie vectorielle : centre de gravité, milieu, point d'intersection de médianes et critères d'alignement ou de concours s'y traitent d'un seul trait. Au BAC, une question de barycentre ou de concours tombe régulièrement pour 2 à 4 points, et la méthode (écrire le barycentre, utiliser l'associativité, conclure par unicité) est toujours la même.
:::

## Rappels sur les vecteurs du plan

:::formule Rappels essentiels
- **Égalité** : $\vec{u} = \vec{v}$ ⟺ mêmes coordonnées.
- **Somme** : $\vec{u}(x_1\,;\,y_1) + \vec{v}(x_2\,;\,y_2) = (x_1 + x_2\,;\,y_1 + y_2)$.
- **Relation de Chasles** : pour trois points $A$, $B$, $C$ : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
- **Colinéarité** : $\vec{u}$ et $\vec{v}$ sont colinéaires si et seulement si $\vec{u} = \lambda\vec{v}$ pour un réel $\lambda$.
- **Milieu** : si $M$ est le milieu de $[AB]$, alors $M\left(\dfrac{x_A + x_B}{2}\,;\,\dfrac{y_A + y_B}{2}\right)$.
:::

:::formule Relation du milieu
Si $G$ est le milieu du segment $[AB]$, alors pour tout point $M$ du plan :
$$
\overrightarrow{MA} + \overrightarrow{MB} = 2\,\overrightarrow{MG}
$$
:::

:::exemple Contrôle de colinéarité
$\vec{u}(2\,;\,4)$ et $\vec{v}(-1\,;\,-2)$ : on a $\vec{u} = -2\vec{v}$, donc les vecteurs sont colinéaires. En revanche $\vec{u}(2\,;\,4)$ et $\vec{w}(4\,;\,5)$ ne sont pas colinéaires, car $\dfrac{4}{2} = 2 \neq \dfrac{5}{4}$ : les rapports de coordonnées diffèrent.
:::

## Extension à l'espace

:::formule Vecteurs de l'espace
Un vecteur de l'espace se note $\vec{u}(x\,;\,y\,;\,z)$. Toutes les opérations du plan se transposent :
- **somme** : $(x_1 + x_2\,;\,y_1 + y_2\,;\,z_1 + z_2)$ ;
- **Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ ;
- **colinéarité** : $\vec{u} = \lambda\vec{v}$, c'est-à-dire coordonnées proportionnelles.
:::

:::formule Milieu et longueur dans l'espace
$$
M\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\,;\,\frac{z_A + z_B}{2}\right) \qquad \overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}
$$
:::

:::exemple Un vecteur de l'espace
$A(1\,;\,2\,;\,3)$ et $B(4\,;\,0\,;\,5)$ :
$$
\overrightarrow{AB} = (4 - 1\,;\,0 - 2\,;\,5 - 3) = (3\,;\,-2\,;\,2), \qquad M\left(\frac{5}{2}\,;\,1\,;\,4\right),
$$
et $\overline{AB} = \sqrt{9 + 4 + 4} = \sqrt{17}$.
:::

## Barycentre

:::definition Barycentre
Soient $A_1, \dots, A_n$ des points et $\lambda_1, \dots, \lambda_n$ des réels de somme **non nulle**. Le **barycentre** $G$ des points $A_i$ affectés des coefficients $\lambda_i$ est l'unique point tel que, pour tout point $O$ du plan (ou de l'espace) :
$$
\sum_{i=1}^{n} \lambda_i \, \overrightarrow{OA_i} = \left(\sum_{i=1}^{n} \lambda_i\right) \overrightarrow{OG}
$$

On note $G = \lambda_1 A_1 + \dots + \lambda_n A_n$ (raccourci d'écriture).
:::

:::formule Propriétés du barycentre
- **Existence et unicité** : si $\sum \lambda_i \neq 0$, le barycentre existe et est **unique**.
- **Associativité** : le barycentre d'un barycentre est le barycentre de l'ensemble.
- **Coordonnées** :
$$
G\left(\frac{\sum \lambda_i x_i}{\sum \lambda_i}\,;\,\frac{\sum \lambda_i y_i}{\sum \lambda_i}\right) \qquad \left(\text{espace : } +\, \frac{\sum \lambda_i z_i}{\sum \lambda_i}\right)
$$
:::

:::formule Barycentre de 2 points
$$
G = \frac{\lambda A + \mu B}{\lambda + \mu} \qquad (\lambda + \mu \neq 0)
$$

- $\lambda = \mu$ : $G$ est le **milieu** de $[AB]$ ; pour tout $M$ : $\overrightarrow{MA} + \overrightarrow{MB} = 2\,\overrightarrow{MG}$.
- Si $G$ est le milieu de $[AB]$ : $\overrightarrow{GA} + \overrightarrow{GB} = \vec{0}$.
:::

:::formule Barycentre de 3 points : centre de gravité
Le **centre de gravité** $G$ du triangle $ABC$ est le barycentre des trois points affectés du coefficient $1$ :
$$
G = \frac{A + B + C}{3} \qquad G\left(\frac{x_A + x_B + x_C}{3}\,;\,\frac{y_A + y_B + y_C}{3}\right)
$$

Propriétés : $G$ appartient à chaque **médiane** et $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$ où $M$ est le milieu de $[BC]$.
:::

:::formule Barycentre de 4 points
Dans un tétraèdre $ABCD$, le barycentre des quatre points affectés du coefficient $1$ est
$$
G = \frac{A + B + C + D}{4}.
$$

Il appartient au segment reliant un sommet au centre de gravité de la face opposée.
:::

:::methode Calculer un barycentre
1. Lister les points et leurs coefficients, vérifier que la somme des coefficients est **non nulle**.
2. Appliquer la formule des coordonnées (moyenne pondérée).
3. Vérifier le résultat sur un point remarquable (milieu, centre de gravité…).
:::

:::exemple Centre de gravité
$A(0\,;\,0)$, $B(6\,;\,0)$, $C(0\,;\,6)$ :
$$
G\left(\frac{0 + 6 + 0}{3}\,;\,\frac{0 + 0 + 6}{3}\right) = \boxed{(2\,;\,2)}.
$$

$M$ milieu de $[BC]$ : $M(3\,;\,3)$, donc $\overrightarrow{AM} = (3\,;\,3)$ et $\overrightarrow{AG} = (2\,;\,2) = \dfrac{2}{3}\overrightarrow{AM}$ : la propriété est vérifiée.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser le barycentre **sans vérifier** que la somme des coefficients est non nulle.
2. Oublier de **diviser** par la somme des coefficients : $G = \dfrac{A + B + C}{3}$, pas $A + B + C$.
3. Confondre le milieu (2 points, coefficients égaux) et le centre de gravité (3 points).
4. Écrire $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{MA}$ au lieu de $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$ : l'ordre des points change le sens du vecteur.
:::

## Alignement, concours, coplanarité

:::formule Critères d'alignement
Trois points $A$, $B$, $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{BC}$ sont colinéaires (vecteurs de même ou de sens opposé, mais **parallèles**), c'est-à-dire
$$
(x_B - x_A)(y_C - y_A) = (x_C - x_A)(y_B - y_A).
$$

Autrement dit : $C$ est le barycentre de $A$ et $B$ affectés de coefficients $\lambda$, $\mu$ avec $\lambda + \mu = 1$.
:::

:::formule Concours par barycentre
Si un point $G$ peut s'écrire, de deux manières différentes, comme barycentre de points d'une première droite et comme barycentre de points d'une seconde droite, alors $G$ appartient aux deux droites : elles sont **concourantes**.

Cas classique : les **médianes** d'un triangle sont concourantes en $G = \dfrac{A + B + C}{3}$, car $G$ est aussi barycentre de $A$ et du milieu $M$ de $[BC]$ affectés des coefficients $1$ et $2$.
:::

:::methode Démontrer un concours
1. Proposer un point $G$ (souvent $G = \dfrac{A + B + C}{3}$ ou un barycentre de coefficients différents).
2. Montrer que $G$ appartient à la première droite : l'écrire comme barycentre de **deux points de cette droite** (associativité).
3. Faire de même pour la seconde droite.
4. Conclure : les deux droites passent par $G$, donc elles sont concourantes (et toute troisième droite passant par $G$ aussi).
:::

:::formule Critère de coplanarité
Quatre points $A$, $B$, $C$, $D$ sont **coplanaires** si et seulement si les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ sont coplanaires, c'est-à-dire s'il existe deux réels $\alpha$ et $\beta$ tels que
$$
\overrightarrow{AD} = \alpha\,\overrightarrow{AC} + \beta\,\overrightarrow{AB}.
$$

Concrètement : on cherche $\alpha$ et $\beta$ en identifiant les coordonnées, ce qui donne un système à résoudre.
:::

:::exemple Alignement
$A(1\,;\,2)$, $B(3\,;\,6)$, $C(5\,;\,10)$ :
$$
(x_B - x_A)(y_C - y_A) = 2 \times 8 = 16, \qquad (x_C - x_A)(y_B - y_A) = 4 \times 4 = 16.
$$

Les deux produits sont égaux, donc $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires avec un point commun $A$ : $\boxed{A, B, C \text{ sont alignés}}$ (car $\overrightarrow{AC} = 2\,\overrightarrow{AB}$).
:::

:::exemple Coplanarité
$A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,1\,;\,0)$, $D(1\,;\,1\,;\,1)$.

On a $\overrightarrow{AB} = (1\,;\,0\,;\,0)$, $\overrightarrow{AC} = (0\,;\,1\,;\,0)$, $\overrightarrow{AD} = (1\,;\,1\,;\,1)$. Si $\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$, alors en coordonnées $z$ : $1 = \alpha \times 0 + \beta \times 0 = 0$, ce qui est **impossible**.

Donc $\boxed{A, B, C, D \text{ ne sont pas coplanaires}}$ : le point $D$ est hors du plan $(ABC)$.
:::

:::piege Pièges de fin d'énoncé
- Un critère d'alignement vérifié **sans** montrer la colinéarité de vecteurs de même origine est incomplet.
- Dans un système de coplanarité, il faut que **toutes** les coordonnées soient compatibles : une seule incohérence suffit à conclure « non coplanaires ».
- Toujours préciser le sens du vecteur ($\overrightarrow{AD}$ en fonction de $\overrightarrow{AC}$ et $\overrightarrow{AB}$, jamais l'inverse sans le dire).
:::

## Ce qu'il faut retenir

- Chasles : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, en plan comme dans l'espace.
- Barycentre : $\sum \lambda_i \overrightarrow{OA_i} = \left(\sum\lambda_i\right)\overrightarrow{OG}$ avec $\sum\lambda_i \neq 0$ ; coordonnées = moyennes **pondérées**.
- Deux points : milieu si coefficients égaux, $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MG}$.
- Trois points : centre de gravité $G = \dfrac{A + B + C}{3}$, sur les médianes, $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$.
- Quatre points : $G = \dfrac{A + B + C + D}{4}$.
- Alignement : vecteurs colinéaires de même origine (produits croisés égaux).
- Concours : exprimer un même point comme barycentre sur chaque droite, puis conclure par unicité.
- Coplanarité : $\overrightarrow{AD} = \alpha\,\overrightarrow{AC} + \beta\,\overrightarrow{AB}$, vérifié sur **toutes** les coordonnées.
