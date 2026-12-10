---
titre: Quiz — Variables aléatoires et distribution binomiale
demo: false
---

## Question

La variable aléatoire $X$ a la loi :

| $X$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $0{,}2$ | $0{,}5$ | $0{,}3$ |

Quelle est son espérance $\mathbb{E}(X)$ ?

- [x] $1{,}1$
- [ ] $0{,}5$
- [ ] $1$
- [ ] $2$

> $\mathbb{E}(X) = 0 \times 0{,}2 + 1 \times 0{,}5 + 2 \times 0{,}3 = 0 + 0{,}5 + 0{,}6 = 1{,}1$. Les autres réponses oublient de pondérer chaque valeur par sa probabilité.

## Question

Si $X \sim \mathcal{B}(10\,;\,0{,}5)$, que vaut la variance de $X$ ?

- [ ] $0{,}5$
- [x] $2{,}5$
- [ ] $5$
- [ ] $10$

> $\operatorname{Var}(X) = n\,p\,(1-p) = 10 \times 0{,}5 \times 0{,}5 = 2{,}5$. Attention, l'écart-type serait $\sqrt{2{,}5} \approx 1{,}58$ : la variance et l'écart-type ne sont pas égaux.

## Question

On lance une pièce équilibrée 5 fois. Quelle est la probabilité d'obtenir **au moins** un « pile » ?

- [ ] $0{,}5$
- [x] $0{,}96875$
- [ ] $0{,}03125$
- [ ] $0{,}8$

> Avec $X \sim \mathcal{B}(5\,;\,0{,}5)$, on utilise le complémentaire : $P(X \geq 1) = 1 - P(X = 0) = 1 - (0{,}5)^5 = 1 - 0{,}03125 = 0{,}96875$. La valeur $0{,}03125$ est $P(X = 0)$, la probabilité de n'obtenir **aucun** pile : c'est l'erreur de qui oublie de prendre le complémentaire.

## Question

Pour la variable aléatoire $X$ de loi $(0\,;\,0{,}2)$, $(1\,;\,0{,}5)$, $(2\,;\,0{,}3)$, que vaut la fonction de répartition en $1$ ?

- [ ] $F(1) = 0{,}5$
- [x] $F(1) = 0{,}7$
- [ ] $F(1) = 0{,}3$
- [ ] $F(1) = 1$

> $F(1) = P(X \leq 1) = P(X = 0) + P(X = 1) = 0{,}2 + 0{,}5 = 0{,}7$. $F$ somme toutes les probabilités des valeurs inférieures ou égales à $1$.
