---
titre: Quiz — Variables aléatoires et loi binomiale
demo: false
---

## Question

La variable aléatoire $X$ a la loi :

| $X$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $0{,}2$ | $0{,}5$ | $0{,}3$ |

Quelle est la variance de $X$ ?

- [ ] $1{,}1$
- [x] $0{,}49$
- [ ] $0{,}7$
- [ ] $1{,}7$

> $\mathbb{E}(X) = 1 \times 0{,}5 + 2 \times 0{,}3 = 1{,}1$ et $\mathbb{E}(X^2) = 1 \times 0{,}5 + 4 \times 0{,}3 = 1{,}7$. Donc $\operatorname{Var}(X) = 1{,}7 - 1{,}1^2 = 1{,}7 - 1{,}21 = 0{,}49$. L'écart-type serait $\sqrt{0{,}49} = 0{,}7$ : la variance n'est pas l'écart-type.

## Question

Si $X \sim \mathcal{B}(8\,;\,0{,}5)$, que vaut la probabilité d'obtenir **au moins** un succès ?

- [ ] $0{,}00390625$
- [x] $0{,}99609375$
- [ ] $0{,}5$
- [ ] $0{,}25$

> $P(X \geq 1) = 1 - P(X = 0) = 1 - (0{,}5)^8 = 1 - 0{,}00390625 = 0{,}99609375$. La valeur $0{,}00390625$ est exactement $P(X = 0)$ : c'est le complémentaire qu'on oublie.

## Question

Parmi ces expériences, laquelle engendre une variable de loi binomiale ?

- [ ] Le résultat obtenu en lançant un dé équilibré.
- [ ] La somme des points obtenus en lançant deux fois un dé.
- [ ] Le nombre de cœurs obtenus en tirant $3$ cartes **sans remise** d'un paquet de $32$.
- [x] Le nombre de fois où « pile » apparaît en $10$ lancers d'une pièce équilibrée.

> La loi binomiale exige $n$ répétitions, **deux** issues, $p$ constant et **indépendance** : les lancers d'une pièce remplissent toutes les conditions. Le dé a 6 issues, la somme de deux dés n'est pas un nombre de succès, et le tirage sans remise crée des tirages dépendants (les probabilités changent d'un tirage à l'autre).

## Question

Si $X \sim \mathcal{B}(1\,;\,0{,}3)$, que vaut la fonction de répartition en $0$ ?

- [ ] $0{,}3$
- [ ] $1$
- [x] $0{,}7$
- [ ] $0$

> $F(0) = P(X \leq 0) = P(X = 0) = 1 - 0{,}3 = 0{,}7$. Attention : $F(0)$ contient toutes les valeurs $\leq 0$, et ici $0$ est la plus petite valeur prise par $X$.

## Question

Si $X \sim \mathcal{B}(10\,;\,0{,}4)$, que vaut $\mathbb{E}(X)$ ?

- [ ] $0{,}4$
- [x] $4$
- [ ] $6$
- [ ] $2{,}4$

> $\mathbb{E}(X) = np$.

## Question

Pour cette même loi, que vaut la variance ?

- [ ] $4$
- [x] $2{,}4$
- [ ] $0{,}24$
- [ ] $6$

> $np(1 - p) = 10 \times 0{,}4 \times 0{,}6$.

## Question

Que vaut $\dbinom{4}{2}$ ?

- [ ] $4$
- [x] $6$
- [ ] $8$
- [ ] $12$

> $\dfrac{4!}{2!\,2!} = \dfrac{24}{4}$.

## Question

Si $X \sim \mathcal{B}(3\,;\,0{,}1)$, que vaut $P(X \geq 1)$ ?

- [ ] $0{,}1$
- [ ] $0{,}3$
- [x] $0{,}271$
- [ ] $0{,}729$

> $1 - 0{,}9^3 = 1 - 0{,}729$.

## Question

On sait que $\mathbb{E}(X) = 5$. Que vaut $\mathbb{E}(3X - 2)$ ?

- [ ] $15$
- [x] $13$
- [ ] $17$
- [ ] $3$

> $3 \times 5 - 2$.

## Question

Une variable a une variance de $9$. Quel est son écart-type ?

- [ ] $81$
- [x] $3$
- [ ] $4{,}5$
- [ ] $9$

> $\sigma = \sqrt{\operatorname{Var}}$.

## Question

$X$ prend les valeurs $0$, $1$ et $2$ avec $P(X = 0) = 0{,}3$ et $P(X = 1) = 0{,}5$. Que vaut $P(X = 2)$ ?

- [ ] $0{,}8$
- [x] $0{,}2$
- [ ] $0{,}5$
- [ ] $0$

> La somme des probabilités vaut $1$.

## Question

Pour la loi $(0\,;\,0{,}2)$, $(1\,;\,0{,}5)$, $(2\,;\,0{,}3)$, que vaut $\mathbb{E}(X^2)$ ?

- [ ] $1{,}1$
- [x] $1{,}7$
- [ ] $1{,}21$
- [ ] $0{,}8$

> $0 \times 0{,}2 + 1 \times 0{,}5 + 4 \times 0{,}3$.

## Question

Un QCM compte 10 questions à 4 réponses dont une seule juste. Un élève répond au hasard. Quelle est l'espérance du nombre de bonnes réponses ?

- [ ] $4$
- [x] $2{,}5$
- [ ] $5$
- [ ] $1$

> $X \sim \mathcal{B}(10\,;\,0{,}25)$ et $\mathbb{E}(X) = 10 \times 0{,}25$.

## Question

Si $X \sim \mathcal{B}(n\,;\,p)$, que vaut $P(X = n)$ ?

- [ ] $n\,p$
- [x] $p^n$
- [ ] $(1 - p)^n$
- [ ] $1$

> Il faut $n$ succès en $n$ essais : $\binom{n}{n}p^n(1-p)^0 = p^n$.

## Question

Si $X \sim \mathcal{B}(n\,;\,0{,}5)$, quelle égalité est vraie ?

- [ ] $P(X = k) = P(X = k + 1)$
- [x] $P(X = k) = P(X = n - k)$
- [ ] $P(X = k) = 0{,}5$
- [ ] $P(X = 0) = 0{,}5$

> La loi est symétrique, car $\binom{n}{k} = \binom{n}{n - k}$.

## Question

Que vaut la somme $\dbinom{n}{0} + \dbinom{n}{1} + \dots + \dbinom{n}{n}$ ?

- [ ] $n$
- [x] $2^n$
- [ ] $n!$
- [ ] $n^2$

> C'est la formule du binôme avec $(1 + 1)^n$.

## Question

À un jeu, on gagne $18$ F avec la probabilité $0{,}1$ et l'on perd $2$ F sinon. Ce jeu est-il équitable ?

- [ ] Non, il est favorable au joueur
- [x] Oui, l'espérance du gain est nulle
- [ ] Non, il est défavorable au joueur
- [ ] On ne peut pas savoir

> $\mathbb{E}(X) = 18 \times 0{,}1 - 2 \times 0{,}9 = 1{,}8 - 1{,}8 = 0$ : le jeu est équitable.

## Question

Si $X \sim \mathcal{B}(2\,;\,0{,}5)$, que vaut $P(X \leq 1)$ ?

- [ ] $0{,}25$
- [ ] $0{,}5$
- [x] $0{,}75$
- [ ] $1$

> $P(X \leq 1) = P(X = 0) + P(X = 1) = 0{,}25 + 0{,}5$, ou $1 - P(X = 2) = 1 - 0{,}25$.

## Question

Pour $X \sim \mathcal{B}(n\,;\,p)$, quelle égalité permet de calculer $P(X \geq 2)$ ?

- [ ] $P(X \geq 2) = 1 - P(X = 2)$
- [x] $P(X \geq 2) = 1 - P(X = 0) - P(X = 1)$
- [ ] $P(X \geq 2) = P(X = 2)$
- [ ] $P(X \geq 2) = 1 - P(X \leq 2)$

> L'événement contraire de « au moins $2$ » est « au plus $1$ », c'est-à-dire $X = 0$ ou $X = 1$.

## Question

Une variable de Bernoulli de paramètre $p = 0{,}2$ a pour variance :

- [ ] $0{,}2$
- [x] $0{,}16$
- [ ] $0{,}8$
- [ ] $0{,}04$

> $\operatorname{Var}(X) = p(1 - p) = 0{,}2 \times 0{,}8$.
