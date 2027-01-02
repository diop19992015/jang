---
titre: Quiz — Ajustement linéaire
demo: false
---

## Question

On a $s_{xy} = 6$, $\sigma_x = 2$ et $\sigma_y = 3$. Que vaut le coefficient de corrélation $r_{xy}$ ?

- [ ] $12$
- [x] $1$
- [ ] $6$
- [ ] $0{,}5$

> Par définition, $r_{xy} = \dfrac{s_{xy}}{\sigma_x \sigma_y} = \dfrac{6}{2 \times 3} = \dfrac{6}{6} = 1$. C'est la valeur maximale : les points sont parfaitement alignés avec une pente positive.

## Question

La droite de régression de $Y$ en $X$ a pour équation $y = 2x - 3$. Que prévoit-elle pour $x = 5$ ?

- [ ] $13$
- [ ] $10$
- [ ] $-3$
- [x] $7$

> La valeur prévue s'obtient en remplaçant $x$ par $5$ : $\hat{y} = 2 \times 5 - 3 = 10 - 3 = 7$. On conclut dans le contexte : « lorsque $x = 5$, on prévoit $y = 7$ ».

## Question

$r_{xy} = -0{,}92$. Quelle est l'interprétation correcte ?

- [x] Le lien linéaire est négatif et très fort : les points sont proches d'une droite décroissante.
- [ ] Il n'y a aucun lien entre $x$ et $y$.
- [ ] $y = -0{,}92\,x$ : c'est l'équation de la droite.
- [ ] Le lien est positif mais faible.

> $r_{xy}$ est proche de $-1$ : c'est une corrélation négative **forte**. $r_{xy}$ n'est pas une équation de droite, et un coefficient négatif signifie que $y$ décroît quand $x$ augmente.

## Question

On a $\overline{x} = 4$, $\overline{y} = 10$ et la pente $a = 3$. Quelle est l'ordonnée à l'origine $b$ de la droite de régression ?

- [ ] $12$
- [ ] $4$
- [x] $-2$
- [ ] $22$

> La formule est $b = \overline{y} - a\,\overline{x}$ : $b = 10 - 3 \times 4 = 10 - 12 = -2$. La droite est donc $y = 3x - 2$, et on vérifie : $3 \times 4 - 2 = 10 = \overline{y}$. ✓

## Question

Entre quelles valeurs le coefficient de corrélation linéaire $r_{xy}$ est-il toujours compris ?

- [ ] $0$ et $1$
- [x] $-1$ et $1$
- [ ] $-\infty$ et $+\infty$
- [ ] $0$ et $100$

> On a toujours $-1\leq r_{xy}\leq1$ ; les valeurs $\pm1$ correspondent à des points parfaitement alignés.

## Question

Quelle formule donne la covariance $s_{xy}$ à partir des sommes ?

- [ ] $\dfrac{1}{n}\sum x_iy_i$
- [x] $\dfrac{1}{n}\sum x_iy_i-\overline{x}\,\overline{y}$
- [ ] $\sum x_iy_i-\overline{x}\,\overline{y}$
- [ ] $\dfrac{1}{n}\sum x_i^2-\overline{x}^{\,2}$

> C’est la formule de König pour la covariance ; la dernière option donne la variance $\sigma_x^2$.

## Question

Quelle est la pente $a$ de la droite de régression de $Y$ en $X$ ?

- [ ] $a=\dfrac{s_{xy}}{\sigma_y^2}$
- [x] $a=\dfrac{s_{xy}}{\sigma_x^2}$
- [ ] $a=\dfrac{\sigma_x}{\sigma_y}$
- [ ] $a=s_{xy}\,\sigma_x$

> On divise la covariance par la variance de $x$. La formule avec $\sigma_y^2$ correspond à la droite de $X$ en $Y$.

## Question

On a $r_{xy}=0{,}8$, $\sigma_x=2$ et $\sigma_y=3$. Que vaut la pente $a$ de la droite de régression de $Y$ en $X$ ?

- [ ] $0{,}53$
- [x] $1{,}2$
- [ ] $4{,}8$
- [ ] $0{,}8$

> $a=r_{xy}\times\dfrac{\sigma_y}{\sigma_x}=0{,}8\times\dfrac{3}{2}=1{,}2$.

## Question

Quel point appartient toujours à la droite de régression de $Y$ en $X$ ?

- [ ] L’origine du repère
- [x] Le point moyen $(\overline{x}\,;\overline{y})$
- [ ] Le premier point du tableau
- [ ] Le point $(\sigma_x\,;\sigma_y)$

> Comme $b=\overline{y}-a\,\overline{x}$, on a $a\,\overline{x}+b=\overline{y}$.

## Question

Quel critère définit la droite de régression de $Y$ en $X$ (méthode des moindres carrés) ?

- [ ] Elle passe par le premier et le dernier point
- [x] Elle rend minimale la somme des carrés des écarts verticaux entre les points et la droite
- [ ] Elle rend minimale la somme des distances à l’origine
- [ ] Elle a une pente égale à $r_{xy}$

> On minimise $\sum\big(y_i-(ax_i+b)\big)^2$ : ce sont les écarts mesurés parallèlement à l’axe des ordonnées.

## Question

Un coefficient $r_{xy}=0{,}02$ signifie :

- [ ] que $y$ et $x$ sont parfaitement liés
- [x] qu’il n’y a pratiquement pas de lien linéaire entre $x$ et $y$
- [ ] que $y=0{,}02\,x$
- [ ] que les deux variables sont forcément indépendantes

> Un coefficient proche de $0$ indique l’absence de lien linéaire, sans exclure un autre type de relation.

## Question

Peut-on écrire « $r_{xy}=0{,}9$, donc $y=0{,}9\,x$ » ?

- [ ] Oui, c’est la définition de $r_{xy}$
- [x] Non : $r_{xy}$ mesure la qualité de l’alignement, ce n’est pas un coefficient de l’équation
- [ ] Oui, si la droite passe par l’origine
- [ ] Oui, si $\sigma_x=\sigma_y$

> L’équation de la droite s’obtient avec $a=\dfrac{s_{xy}}{\sigma_x^2}$ et $b=\overline{y}-a\,\overline{x}$.

## Question

On a $\overline{x}=2$, $\overline{y}=10$, $\sigma_x=1$ et $s_{xy}=3{,}6$. Quelle est la droite de régression de $Y$ en $X$ ?

- [ ] $y=3{,}6x+10$
- [x] $y=3{,}6x+2{,}8$
- [ ] $y=0{,}9x+8{,}2$
- [ ] $y=2x+10$

> $a=\dfrac{3{,}6}{1^2}=3{,}6$ et $b=10-3{,}6\times2=2{,}8$.

## Question

Avec la droite $y=3{,}6x+2{,}8$, quelle note prévoit-on pour $x=3$ heures d’étude ?

- [ ] $10{,}8$
- [x] $13{,}6$
- [ ] $12$
- [ ] $6{,}4$

> $\hat{y}=3{,}6\times3+2{,}8=10{,}8+2{,}8=13{,}6$.

## Question

Les données ont des abscisses entre $30$ et $38$. Une prévision pour $x=48$ est :

- [ ] une interpolation fiable
- [x] une extrapolation, peu fiable
- [ ] impossible à calculer
- [ ] toujours exacte

> La relation n’a été observée que sur $[30\,;38]$ : loin de cet intervalle, le modèle peut donner des résultats absurdes.

## Question

La droite de régression de $X$ en $Y$ a pour coefficient directeur (dans $x=a'y+b'$) :

- [x] $a'=\dfrac{s_{xy}}{\sigma_y^2}$
- [ ] $a'=\dfrac{s_{xy}}{\sigma_x^2}$
- [ ] $a'=\dfrac{1}{a}$, toujours
- [ ] $a'=r_{xy}$

> Les rôles de $x$ et $y$ sont échangés ; les deux droites sont en général différentes.

## Question

Si $s_{xy}<0$, que peut-on dire de la pente de la droite de régression et de $r_{xy}$ ?

- [ ] Elles sont positives
- [x] Elles sont négatives
- [ ] Elles sont nulles
- [ ] On ne peut rien dire

> $\sigma_x$ et $\sigma_y$ sont positifs : $a=\dfrac{s_{xy}}{\sigma_x^2}$ et $r_{xy}=\dfrac{s_{xy}}{\sigma_x\sigma_y}$ ont le signe de $s_{xy}$.

## Question

Quelle formule donne la variance de $x$ à partir des sommes ?

- [x] $\sigma_x^2=\dfrac{1}{n}\sum x_i^2-\overline{x}^{\,2}$
- [ ] $\sigma_x^2=\sum x_i^2-\overline{x}$
- [ ] $\sigma_x^2=\dfrac{1}{n}\sum x_i-\overline{x}^{\,2}$
- [ ] $\sigma_x^2=\overline{x}^{\,2}$

> La variance est la moyenne des carrés moins le carré de la moyenne ; l’écart-type est sa racine carrée.

## Question

Avec $r_{xy}\approx-0{,}98$ entre la température et le nombre de jours de pluie, quelle conclusion est correcte ?

- [ ] Il pleut plus quand il fait chaud
- [x] Il existe un lien linéaire négatif très fort : plus la température est élevée, moins il y a de jours de pluie
- [ ] La chaleur est la cause unique de l’absence de pluie
- [ ] Il n’y a aucun lien

> Le signe donne le sens, la proximité de $-1$ l’intensité. Une corrélation ne prouve pas à elle seule une relation de cause à effet.

## Question

Pourquoi recopie-t-on les formules dans la copie même quand la calculatrice donne directement $r$, $a$ et $b$ ?

- [ ] Parce que la calculatrice se trompe toujours
- [x] Parce que le correcteur attend la démarche : formule, remplacement numérique, résultat, interprétation
- [ ] Parce que c’est plus rapide
- [ ] Ce n’est jamais demandé

> La démarche justifiée fait partie du barème : un résultat sans justification est rarement récompensé à plein.
