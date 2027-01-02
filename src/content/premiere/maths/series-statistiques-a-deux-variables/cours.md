---
titre: Séries statistiques à deux variables
accroche: Nuage de points · Ajustement à main levée · Méthode de Mayer
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 12
duree: 45
demo: false
objectifs:
  - Nuage de points
  - Ajustement à main levée
  - Méthode de Mayer
---

:::remarque À quoi ça sert au BAC ?
L'étude d'une série statistique à deux variables permet de modéliser des situations concrètes (prix et surface d'un logement, durée d'étude et note, température et consommation…) : on représente les données par un **nuage de points**, puis on cherche une **droite d'ajustement** qui traduit la tendance. Au BAC, l'exercice de statistiques demande presque toujours : construire le nuage de points, tracer une droite à main levée, calculer l'équation de cette droite (méthode de Mayer ou calcul des coefficients), puis **utiliser le modèle pour faire une prédiction** — souvent avec une question de corrélation. C'est un exercice de points accessibles si la méthode est respectée.

:::

## Deux variables et nuage de points

:::definition Série statistique à deux variables
On considère $n$ individus portant deux variables chiffrées $X$ et $Y$. Chaque individu est repéré par un couple $(x_i\,;\,y_i)$ : c'est un **point du plan**. L'ensemble des $n$ points est le **nuage de points**.
:::

:::methode Construire un nuage de points
1. Lire les données dans le tableau (une ligne = un individu, une colonne = une variable).
2. Choisir un repère adapté aux **plages de valeurs** (les axes ne commencent pas forcément à $0$ : préciser l'unité).
3. Tracer chaque point $(x_i\,;y_i)$ avec soin et numéroter si nécessaire.
4. Vérifier que les points sont bien alignés ou non : c'est la **corrélation**.
:::

:::remarque Corrélation
- Les points sont **groupés autour d'une droite** : corrélation (la droite représente bien la tendance) ;
- les points sont **éparpillés** : pas de corrélation, la droite d'ajustement n'a que peu de sens ;
- la droite monte : corrélation **positive** ; elle descend : corrélation **négative**.
:::

:::erreur Erreurs classiques
1. Oublier les **unités** sur les axes ou indiquer un axe commençant à $0$ alors que les données vont de $40$ à $60$ (le nuage devient illisible).
2. Tracer une droite qui ne passe par aucun point « moyen » : elle doit suivre la tendance générale, pas un point isolé.
3. Interpréter la corrélation comme une **causalité** : « corrélation ne signifie pas causalité ».
:::

## Ajustement à main levée

:::definition Droite d'ajustement
La **droite d'ajustement** (ou droite de régression « à main levée ») est une droite $D$ d'équation $y = ax + b$ tracée à la règle, à partir du nuage de points, de façon à passer **au milieu** du nuage : autant de points au-dessus qu'en dessous, et aussi près que possible de tous.
:::

:::methode Tracer la droite à main levée
1. Repérer la **direction** générale du nuage (montant ou descendant → signe de $a$).
2. Placer la règle « à l'œil » au milieu du nuage.
3. Vérifier : à peu près autant de points au-dessus qu'en dessous, et la droite ne doit pas être loin de la majorité des points.
4. Repérer deux points **pratiques** de la droite (intersection avec des lignes de la grille) pour calculer ensuite $a$ et $b$.
:::

:::remarque Ce qu'on ne fait pas
La méthode des moindres carrés n’est pas au programme de Première : l'ajustement « à main levée » est **subjectif**. Deux élèves peuvent obtenir deux droites légèrement différentes : cela reste accepté, à condition que la droite soit justifiée par le nuage.
:::

:::methode Équation d’une droite tracée à main levée
On lit deux points $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ **sur la droite tracée** (de préférence aux croisements de la grille), puis :
$$
a = \frac{y_B - y_A}{x_B - x_A} \qquad \text{et} \qquad b = y_A - a \, x_A.
$$
:::

## Point moyen et méthode de Mayer

:::definition Point moyen
Le **point moyen** du nuage est le point $G(\overline{x}\,;\,\overline{y})$, avec
$$
\overline{x} = \frac{x_1 + x_2 + \dots + x_n}{n} \qquad \text{et} \qquad \overline{y} = \frac{y_1 + y_2 + \dots + y_n}{n}.
$$
Une bonne droite d’ajustement passe par $G$ ou tout près.
:::

:::definition Méthode de Mayer
1. Ranger les points dans l’ordre croissant des $x_i$, puis les partager en **deux groupes** de même effectif (à une unité près si $n$ est impair).
2. Calculer le point moyen de chaque groupe : $G_1(\overline{x}_1\,;\,\overline{y}_1)$ et $G_2(\overline{x}_2\,;\,\overline{y}_2)$.
3. La **droite de Mayer** est la droite $(G_1G_2)$, d’équation $y = ax + b$ avec
$$
a = \frac{\overline{y}_2 - \overline{y}_1}{\overline{x}_2 - \overline{x}_1} \qquad \text{et} \qquad b = \overline{y}_1 - a \, \overline{x}_1.
$$
:::

:::remarque La droite de Mayer passe par $G$
Quand les deux groupes ont le même effectif, le point moyen $G$ du nuage est le milieu de $[G_1G_2]$ : il appartient donc à la droite de Mayer. C’est une vérification très utile.
:::

:::exemple Application
| $x_i$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $y_i$ | 3 | 5 | 7 | 10 | 11 | 12 |

Premier groupe : $G_1\left(\dfrac{1 + 2 + 3}{3}\,;\,\dfrac{3 + 5 + 7}{3}\right) = G_1(2\,;\,5)$. Second groupe : $G_2\left(\dfrac{4 + 5 + 6}{3}\,;\,\dfrac{10 + 11 + 12}{3}\right) = G_2(5\,;\,11)$.
$$
a = \frac{11 - 5}{5 - 2} = \frac{6}{3} = 2, \qquad b = 5 - 2 \times 2 = 1.
$$
Équation : $\boxed{y = 2x + 1}$.

*Vérification avec $G(3{,}5\,;\,8)$ :* $2 \times 3{,}5 + 1 = 8$ $\checkmark$
:::

:::erreur Erreurs classiques
1. Former les groupes de Mayer sans avoir rangé les $x_i$ dans l’ordre croissant, ou avec des effectifs inégaux.
2. Inverser $a$ : c'est $\dfrac{\Delta y}{\Delta x}$ (variation de $y$ sur variation de $x$), jamais l'inverse.
3. Se tromper dans le calcul de $b$ : vérifier en réinjectant le second point.
4. Écrire $y = ax$ en oubliant $b$ (la droite passe rarement par l'origine).
:::

## Utilisation du modèle

:::methode Prédiction et interpolation
Une fois $y = ax + b$ déterminée :
- **Interpolation** : donner $y$ pour une valeur de $x$ comprise entre les données (fiable) ;
- **Extrapolation** : donner $y$ pour une valeur de $x$ **en dehors** des données (moins fiable : à signaler) ;
- **Rétro-prédiction** : donner $x$ connaissant $y$ : $x = \dfrac{y - b}{a}$.
:::

:::exemple Prédiction
Ajustement : $y = 2x + 1$ ($x$ : durée d'étude en heures ; $y$ : note). Pour $x = 5$ h : $y = 2 \times 5 + 1 = 11$. La note prévue est $11/20$.

Pour $y = 15$ : $15 = 2x + 1$ donc $x = 7$ h : il faut $7$ heures d'étude pour viser $15$.
:::

:::remarque Interpréter $a$ et $b$
- $a$ : la variable $Y$ varie de $a$ quand $X$ augmente de $1$ (ici : $+2$ points par heure d'étude) ;
- $b$ : valeur théorique de $Y$ quand $X = 0$ (ici : $1$ point sans révision — souvent une valeur purement mathématique, sans réalité physique : ne pas forcer l'interprétation).
:::

## Ce qu'il faut retenir

- Nuage de points : un couple $(x_i\,;y_i)$ par individu ; **toujours les unités sur les axes**.
- Corrélation : points alignés autour d'une droite (positive si la droite monte, négative si elle descend) ; sinon « pas de corrélation ».
- Ajustement à main levée : droite $y = ax + b$ passant **au milieu** du nuage, tracée à la règle.
- Point moyen : $G(\overline{x}\,;\,\overline{y})$.
- Méthode de Mayer : deux groupes de même effectif, points moyens $G_1$ et $G_2$, droite $(G_1G_2)$ qui passe par $G$.
- Utiliser le modèle : interpolation (prédire $y$), extrapolation (à signaler), rétro-prédiction ($x = \dfrac{y-b}{a}$).
- Interpréter $a$ (variation de $Y$ pour $X + 1$) dans le **contexte**, avec les unités.
