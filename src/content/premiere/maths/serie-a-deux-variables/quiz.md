---
titre: Quiz — Série à deux variables
demo: false
---

## Question

Que calcule le point moyen $M(\bar{x}\,;\bar{y})$ d'un nuage de points ?

- [ ] Le point du nuage ayant la plus grande abscisse
- [x] Le centre de gravité du nuage ; il appartient à la droite de régression
- [ ] Le milieu de l'étendue en $y$
- [ ] Le point d'intersection avec l'axe des ordonnées

> $M$ est obtenu en prenant les moyennes des coordonnées : c'est le centre de gravité. Toute droite $y = ax + b$ d'ajustement y passe, car $a\bar{x} + b = \bar{y}$ quand $b = \bar{y} - a\bar{x}$.

## Question

Que signifie une covariance positive ?

- [ ] Les variables sont constantes
- [ ] La relation est décroissante
- [ ] Il n'y a aucune relation
- [x] La relation est croissante : $x$ et $y$ évoluent dans le même sens en moyenne

> La covariance est la moyenne des produits d'écarts $\Delta x_i \Delta y_i$ : si elle est positive, les écarts ont majoritairement le même signe — les points montent de gauche à droite. Négative = relation décroissante.

## Question

Quelle est la formule de la pente de la droite de régression ?

- [x] $a = \dfrac{S_{xy}}{S_{xx}}$ avec $b = \bar{y} - a\bar{x}$
- [ ] $a = \dfrac{S_{xx}}{S_{xy}}$
- [ ] $a = \dfrac{S_{yy}}{S_{xy}}$
- [ ] $a = \bar{y} - \bar{x}$

> La pente est $a = \dfrac{\sum \Delta x_i \Delta y_i}{\sum \Delta x_i^2} = \dfrac{S_{xy}}{S_{xx}}$, puis $b = \bar{y} - a\bar{x}$ garantit le passage par $M$.

## Question

Un coefficient de corrélation vaut $r = -0{,}95$. Que peut-on dire ?

- [x] La relation linéaire est forte et décroissante
- [ ] La relation est nulle
- [ ] La relation est croissante et faible
- [ ] $a = -0{,}95$

> $|r| = 0{,}95$ est proche de 1 : corrélation linéaire **forte** ; $r < 0$ : **décroissante**. Et $r$ n'est pas $a$ : le coefficient directeur de la droite a des unités et se calcule séparément.

## Question

On étudie la série : $x$ : 1, 2, 3, 4, 5 et $y$ : 2, 4, 5, 4, 5. Que vaut $\bar{x}$ ?

- [ ] $2{,}5$
- [x] $3$
- [ ] $15$
- [ ] $4$

> $\dfrac{1 + 2 + 3 + 4 + 5}{5}$.

## Question

Pour la même série, que vaut $\bar{y}$ ?

- [ ] $5$
- [x] $4$
- [ ] $3{,}5$
- [ ] $20$

> $\dfrac{2 + 4 + 5 + 4 + 5}{5} = \dfrac{20}{5}$.

## Question

Quel est le point moyen $G$ du nuage ?

- [ ] $(4\,;\,3)$
- [x] $(3\,;\,4)$
- [ ] $(3\,;\,5)$
- [ ] $(15\,;\,20)$

> $G(\bar{x}\,;\,\bar{y})$.

## Question

Avec les écarts $\Delta x$ : −2, −1, 0, 1, 2 et $\Delta y$ : −2, 0, 1, 0, 1, que vaut $S_{xy}$ ?

- [ ] $4$
- [x] $6$
- [ ] $0$
- [ ] $10$

> $4 + 0 + 0 + 0 + 2$.

## Question

Que vaut la covariance $\mathrm{Cov}(x\,;\,y)$ ?

- [ ] $6$
- [x] $1{,}2$
- [ ] $0{,}6$
- [ ] $2$

> $\dfrac{S_{xy}}{n} = \dfrac{6}{5}$.

## Question

Sachant que $S_{xx} = 10$, que vaut la pente $a$ de la droite de régression de $y$ en $x$ ?

- [ ] $1{,}67$
- [x] $0{,}6$
- [ ] $6$
- [ ] $0{,}12$

> $a = \dfrac{S_{xy}}{S_{xx}} = \dfrac{6}{10}$.

## Question

Que vaut l'ordonnée à l'origine $b$ de cette droite ?

- [ ] $4$
- [x] $2{,}2$
- [ ] $1{,}8$
- [ ] $3{,}4$

> $b = \bar{y} - a\bar{x} = 4 - 0{,}6 \times 3$.

## Question

Avec la droite $y = 0{,}6x + 2{,}2$, quelle valeur de $y$ prévoit-on pour $x = 6$ ?

- [ ] $6{,}2$
- [x] $5{,}8$
- [ ] $3{,}6$
- [ ] $5$

> $0{,}6 \times 6 + 2{,}2$.

## Question

Sachant que $S_{yy} = 6$, quelle est la valeur approchée du coefficient de corrélation $r$ ?

- [ ] $0{,}6$
- [x] $0{,}77$
- [ ] $1$
- [ ] $-0{,}77$

> $r = \dfrac{6}{\sqrt{10 \times 6}} = \dfrac{6}{\sqrt{60}}$.

## Question

Par quel point passe toujours la droite de régression de $y$ en $x$ ?

- [ ] Par l'origine
- [x] Par le point moyen $G(\bar{x}\,;\,\bar{y})$
- [ ] Par le premier point du nuage
- [ ] Par aucun point particulier

> C'est une conséquence de $b = \bar{y} - a\bar{x}$.

## Question

Un coefficient de corrélation vaut $r = 1$. Que peut-on dire ?

- [ ] Il n'y a aucun lien entre $x$ et $y$
- [x] Les points sont alignés sur une droite de pente positive
- [ ] Les points sont alignés sur une droite de pente négative
- [ ] Les points forment un cercle

> $|r| = 1$ : alignement parfait ; le signe donne le sens.

## Question

Quelle est la variance $V(x)$ de la série $x$ : 1, 2, 3, 4, 5 ?

- [ ] $10$
- [x] $2$
- [ ] $\sqrt{2}$
- [ ] $3$

> $V(x) = \dfrac{S_{xx}}{n} = \dfrac{10}{5}$.
