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

- [x] $0{,}49$
- [ ] $1{,}1$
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
- [x] Le nombre de fois où « pile » apparaît en $10$ lancers d'une pièce équilibrée.
- [ ] La somme des points obtenus en lançant deux fois un dé.
- [ ] Le nombre de cœurs obtenus en tirant $3$ cartes **sans remise** d'un paquet de $32$.

> La loi binomiale exige $n$ répétitions, **deux** issues, $p$ constant et **indépendance** : les lancers d'une pièce remplissent toutes les conditions. Le dé a 6 issues, la somme de deux dés n'est pas un nombre de succès, et le tirage sans remise crée des tirages dépendants (les probabilités changent d'un tirage à l'autre).

## Question

Si $X \sim \mathcal{B}(1\,;\,0{,}3)$, que vaut la fonction de répartition en $0$ ?

- [ ] $0{,}3$
- [x] $0{,}7$
- [ ] $1$
- [ ] $0$

> $F(0) = P(X \leq 0) = P(X = 0) = 1 - 0{,}3 = 0{,}7$. Attention : $F(0)$ contient toutes les valeurs $\leq 0$, et ici $0$ est la plus petite valeur prise par $X$.
