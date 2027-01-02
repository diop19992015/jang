---
titre: Quiz — Statistiques
demo: false
---

## Question

Pour la série $x = 2\,;\,4\,;\,6$, que vaut $S_{xx} = \sum (x_i - \bar{x})^2$ ?

- [x] $8$
- [ ] $4$
- [ ] $56$
- [ ] $2$

> $\bar{x} = \dfrac{2+4+6}{3} = 4$, donc $S_{xx} = (2-4)^2 + (4-4)^2 + (6-4)^2 = 4 + 0 + 4 = 8$. La valeur $56$ correspond à $\sum x_i^2$ : ce n'est pas la bonne formule, il faut centrer par rapport à la moyenne.

## Question

Les couples $(0\,;\,2)$, $(1\,;\,4)$, $(2\,;\,6)$ sont parfaitement alignés. Quelle est leur droite d'ajustement ?

- [ ] $\hat{y} = 1 + 2x$
- [ ] $\hat{y} = 2x$
- [ ] $\hat{y} = 2 + x$
- [x] $\hat{y} = 2 + 2x$

> $\bar{x} = 1$, $\bar{y} = 4$, $S_{xx} = 1+0+1 = 2$, $S_{xy} = (-1)(-2) + 0 + (1)(2) = 4$. Donc $b = \dfrac{4}{2} = 2$ et $a = 4 - 2 \times 1 = 2$, soit $\hat{y} = 2 + 2x$ (qui vérifie bien chaque point).

## Question

Un coefficient de corrélation vaut $r_{xy} = -0{,}94$. Que faut-il en dire ?

- [ ] Corrélation linéaire positive faible.
- [ ] $X$ provoque une diminution de $Y$ dans $94\,\%$ des cas.
- [x] Corrélation linéaire négative forte : les points sont alignés le long d'une droite décroissante.
- [ ] La droite de régression a pour coefficient directeur $0{,}94$.

> $r_{xy} < 0$ : relation **négative** ($Y$ diminue quand $X$ augmente) ; $|r_{xy}| = 0{,}94$ proche de $1$ : **forte**. On ne parle jamais de causalité (« provoque ») et le coefficient directeur est $b$, qui a le signe de $r_{xy}$, pas sa valeur.

## Question

On sait que $S_{xy} = 12$, $S_{xx} = 4$, $\bar{x} = 2$ et $\bar{y} = 5$. Quelle est l'équation de la droite de régression de $Y$ en $X$ ?

- [ ] $\hat{y} = 3x + 1$
- [ ] $\hat{y} = 4x - 3$
- [ ] $\hat{y} = \dfrac{1}{3}x + 1$
- [x] $\hat{y} = 3x - 1$

> $b = \dfrac{S_{xy}}{S_{xx}} = \dfrac{12}{4} = 3$, puis $a = \bar{y} - b\bar{x} = 5 - 3 \times 2 = -1$. Donc $\hat{y} = 3x - 1$. Attention à toujours calculer $b$ avant $a$.

## Question

Quelle est la moyenne de la série $2\,;\,4\,;\,6\,;\,8$ ?

- [ ] $4$
- [x] $5$
- [ ] $6$
- [ ] $20$

> $\dfrac{2 + 4 + 6 + 8}{4}$.

## Question

Quelle est la variance de la série $2\,;\,4\,;\,6$ ?

- [ ] $8$
- [x] $\dfrac{8}{3}$
- [ ] $4$
- [ ] $2$

> $\bar{x} = 4$ et $\dfrac{(-2)^2 + 0^2 + 2^2}{3} = \dfrac{8}{3}$.

## Question

Une série a une variance de $4$. Quel est son écart-type ?

- [ ] $16$
- [x] $2$
- [ ] $4$
- [ ] $0{,}5$

> $s = \sqrt{s^2}$.

## Question

Quelle est l'étendue de la série $3\,;\,7\,;\,12$ ?

- [ ] $7$
- [x] $9$
- [ ] $12$
- [ ] $22$

> $12 - 3$.

## Question

Une valeur apparaît 5 fois dans une série de 20 données. Quelle est sa fréquence ?

- [ ] $5$
- [x] $0{,}25$
- [ ] $0{,}5$
- [ ] $4$

> $f = \dfrac{5}{20}$.

## Question

Par quel point passe toujours la droite de régression de $Y$ en $X$ ?

- [ ] L'origine
- [x] Le point moyen $G(\bar{x}\,;\,\bar{y})$
- [ ] Le premier point du nuage
- [ ] Le point le plus haut du nuage

> C'est la conséquence de $a = \bar{y} - b\,\bar{x}$.

## Question

On sait que $\bar{x} = 3$, $\bar{y} = 7$ et $b = 2$. Quelle est l'équation de la droite de régression ?

- [ ] $y = 2x + 7$
- [x] $y = 2x + 1$
- [ ] $y = 3x + 7$
- [ ] $y = 7x + 3$

> $a = 7 - 2 \times 3 = 1$.

## Question

Avec cette droite, quelle valeur de $y$ prévoit-on pour $x = 10$ ?

- [ ] $17$
- [x] $21$
- [ ] $27$
- [ ] $10$

> $y = 2 \times 10 + 1$, en restant prudent si $10$ est loin des données.

## Question

Que signifie un coefficient de corrélation $r = 0{,}98$ ?

- [ ] Il n'y a aucun lien entre les variables
- [x] Il existe une forte corrélation linéaire positive
- [ ] $X$ cause $Y$ à $98\,\%$
- [ ] La corrélation est négative

> Une corrélation ne prouve pas une causalité.

## Question

Que signifie $r = 1$ ?

- [ ] Les points sont très dispersés
- [x] Les points sont exactement alignés sur une droite croissante
- [ ] Les points sont alignés sur une droite décroissante
- [ ] La covariance est nulle

> Pour $r = -1$, la droite serait décroissante.

## Question

Que minimise la méthode des moindres carrés ?

- [ ] La somme des écarts verticaux
- [x] La somme des carrés des écarts verticaux entre les points et la droite
- [ ] La distance entre les deux points extrêmes
- [ ] L'étendue de la série

> Élever au carré évite que les écarts positifs et négatifs se compensent.

## Question

Quel est le lien entre la covariance $\operatorname{cov}(x, y)$ et $S_{xy}$ pour $n$ données ?

- [ ] $\operatorname{cov}(x, y) = n\,S_{xy}$
- [x] $\operatorname{cov}(x, y) = \dfrac{1}{n}\,S_{xy}$
- [ ] $\operatorname{cov}(x, y) = S_{xy}^2$
- [ ] $\operatorname{cov}(x, y) = \sqrt{S_{xy}}$

> $\operatorname{cov}(x, y) = \dfrac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y}) = \dfrac{S_{xy}}{n}$ ; son signe est celui de $r$.

## Question

Pour les couples $(1\,;\,2)$, $(2\,;\,3)$, $(3\,;\,5)$, $(4\,;\,6)$, on a $\sum x_i y_i = 47$, $\bar{x} = 2{,}5$ et $\bar{y} = 4$. Que vaut $\operatorname{cov}(x, y)$ ?

- [ ] $11{,}75$
- [x] $1{,}75$
- [ ] $37$
- [ ] $10$

> $\operatorname{cov}(x, y) = \dfrac{47}{4} - 2{,}5 \times 4 = 11{,}75 - 10 = 1{,}75$, soit bien $\dfrac{S_{xy}}{n} = \dfrac{7}{4}$.

## Question

On sait que $\operatorname{cov}(x, y) = 3$ et $V(x) = 2$. Que vaut le coefficient directeur de la droite de régression de $Y$ en $X$ ?

- [ ] $\dfrac{2}{3}$
- [x] $1{,}5$
- [ ] $6$
- [ ] $5$

> $b = \dfrac{\operatorname{cov}(x, y)}{V(x)} = \dfrac{3}{2}$.

## Question

Les coefficients directeurs des droites de $Y$ en $X$ et de $X$ en $Y$ valent $b = 2$ et $b' = 0{,}45$. Que vaut $r_{xy}^2$ ?

- [ ] $2{,}45$
- [x] $0{,}9$
- [ ] $4{,}44$
- [ ] $0{,}45$

> $r_{xy}^2 = b \times b' = 2 \times 0{,}45 = 0{,}9$.

## Question

On sait que $\operatorname{cov}(x, y) = -4$, $\sigma_x = 2$ et $\sigma_y = 2{,}5$. Que vaut $r_{xy}$ ?

- [ ] $0{,}8$
- [x] $-0{,}8$
- [ ] $-1{,}25$
- [ ] $-20$

> $r_{xy} = \dfrac{\operatorname{cov}(x, y)}{\sigma_x\,\sigma_y} = \dfrac{-4}{5} = -0{,}8$ : corrélation négative.
