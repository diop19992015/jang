---
titre: Point moyen, covariance et droite de régression
difficulte: 1
type: entrainement
indices:
  - Calcule d'abord $\bar{x}$ puis $\bar{y}$ avec la somme divisée par $n = 4$.
  - Construis un tableau des écarts $\Delta x_i = x_i - \bar{x}$ et $\Delta y_i = y_i - \bar{y}$.
  - La pente est $a = S_{xy}/S_{xx}$, puis $b = \bar{y} - a\bar{x}$.
---

## Énoncé

On considère la série à deux variables suivante ($n = 4$ individus) :

| Individu | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $x$ | 1 | 2 | 3 | 4 |
| $y$ | 2 | 3 | 5 | 6 |

1. Calculer $\bar{x}$ et $\bar{y}$, puis donner le point moyen $M$.
2. Compléter le tableau des écarts $\Delta x_i$ et $\Delta y_i$.
3. Calculer $S_{xy} = \sum \Delta x_i \Delta y_i$ et $S_{xx} = \sum \Delta x_i^2$.
4. Calculer la covariance de la série.
5. Calculer le coefficient directeur $a$ puis $b$ de la droite de régression, et vérifier qu'elle passe par $M$.
6. Estimer la valeur de $y$ pour $x = 5$.

## Solution

**1. Point moyen.**
$$
\bar{x} = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2{,}5, \qquad \bar{y} = \frac{2 + 3 + 5 + 6}{4} = \frac{16}{4} = 4.
$$
$$
\boxed{M(2{,}5\,;4)}
$$

**2. Tableau des écarts.**

| $i$ | $x_i$ | $y_i$ | $\Delta x_i = x_i - 2{,}5$ | $\Delta y_i = y_i - 4$ |
| --- | --- | --- | --- | --- |
| 1 | 1 | 2 | $-1{,}5$ | $-2$ |
| 2 | 2 | 3 | $-0{,}5$ | $-1$ |
| 3 | 3 | 5 | $+0{,}5$ | $+1$ |
| 4 | 4 | 6 | $+1{,}5$ | $+2$ |

*Contrôle :* $\sum \Delta x_i = 0$ $ \checkmark$ et $\sum \Delta y_i = 0$ $ \checkmark$

**3. Sommes.**

Produits $\Delta x_i \Delta y_i$ : $(-1{,}5)(-2) = 3$, $(-0{,}5)(-1) = 0{,}5$, $(0{,}5)(1) = 0{,}5$, $(1{,}5)(2) = 3$.
$$
S_{xy} = 3 + 0{,}5 + 0{,}5 + 3 = \boxed{7}
$$

Carrés $\Delta x_i^2$ : $2{,}25$, $0{,}25$, $0{,}25$, $2{,}25$ :
$$
S_{xx} = 2{,}25 + 0{,}25 + 0{,}25 + 2{,}25 = \boxed{5}
$$

**4. Covariance.**
$$
\boxed{\text{Cov}(x\,;y) = \frac{S_{xy}}{n} = \frac{7}{4} = 1{,}75 > 0}
$$
La covariance est positive : la relation est **croissante** $ \checkmark$ (cohérent avec le nuage).

**5. Droite de régression.**
$$
a = \frac{S_{xy}}{S_{xx}} = \frac{7}{5} = 1{,}4, \qquad b = \bar{y} - a\bar{x} = 4 - 1{,}4 \times 2{,}5 = 4 - 3{,}5 = 0{,}5.
$$
$$
\boxed{y = 1{,}4x + 0{,}5}
$$

*Vérification en $M$ :* en $x = 2{,}5$ : $y = 1{,}4 \times 2{,}5 + 0{,}5 = 3{,}5 + 0{,}5 = 4 = \bar{y}$ $ \checkmark$ la droite passe bien par $M(2{,}5\,;4)$.

**6. Prédiction en $x = 5$.**
$$
y = 1{,}4 \times 5 + 0{,}5 = 7 + 0{,}5 = \boxed{7{,}5}
$$

*Prudence :* $x = 5$ est hors de l'intervalle observé $[1\,;4]$ (extrapolation) : la valeur $7{,}5$ est une **estimation**, moins fiable que dans le domaine des données.

:::remarque Le tableau des écarts
Le tableau est le garant des calculs : $\sum \Delta x_i = 0$ et $\sum \Delta y_i = 0$ servent de contrôle immédiat avant de passer à $S_{xy}$ et $S_{xx}$.
:::
