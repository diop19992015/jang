---
titre: Quiz — Série à deux variables
demo: false
---

## Question

Que calcule le point moyen $M(\bar{x}\,;\bar{y})$ d'un nuage de points ?

- [x] Le centre de gravité du nuage ; il appartient à la droite de régression
- [ ] Le point du nuage ayant la plus grande abscisse
- [ ] Le milieu de l'étendue en $y$
- [ ] Le point d'intersection avec l'axe des ordonnées

> $M$ est obtenu en prenant les moyennes des coordonnées : c'est le centre de gravité. Toute droite $y = ax + b$ d'ajustement y passe, car $a\bar{x} + b = \bar{y}$ quand $b = \bar{y} - a\bar{x}$.

## Question

Que signifie une covariance positive ?

- [ ] Les variables sont constantes
- [x] La relation est croissante : $x$ et $y$ évoluent dans le même sens en moyenne
- [ ] La relation est décroissante
- [ ] Il n'y a aucune relation

> La covariance est la moyenne des produits d'écarts $\Delta x_i \Delta y_i$ : si elle est positive, les écarts ont majoritairement le même signe — les points montent de gauche à droite. Négative = relation décroissante.

## Question

Quelle est la formule de la pente de la droite de régression ?

- [ ] $a = \dfrac{S_{xx}}{S_{xy}}$
- [x] $a = \dfrac{S_{xy}}{S_{xx}}$ avec $b = \bar{y} - a\bar{x}$
- [ ] $a = \dfrac{S_{yy}}{S_{xy}}$
- [ ] $a = \bar{y} - \bar{x}$

> La pente est $a = \dfrac{\sum \Delta x_i \Delta y_i}{\sum \Delta x_i^2} = \dfrac{S_{xy}}{S_{xx}}$, puis $b = \bar{y} - a\bar{x}$ garantit le passage par $M$.

## Question

Un coefficient de corrélation vaut $r = -0{,}95$. Que peut-on dire ?

- [ ] La relation est nulle
- [ ] La relation est croissante et faible
- [x] La relation linéaire est forte et décroissante
- [ ] $a = -0{,}95$

> $|r| = 0{,}95$ est proche de 1 : corrélation linéaire **forte** ; $r < 0$ : **décroissante**. Et $r$ n'est pas $a$ : le coefficient directeur de la droite a des unités et se calcule séparément.
