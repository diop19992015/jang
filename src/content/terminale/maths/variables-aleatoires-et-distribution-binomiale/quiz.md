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

## Question

Si $X \sim \mathcal{B}(20\,;\,0{,}3)$, que vaut $\mathbb{E}(X)$ ?

- [ ] $3$
- [x] $6$
- [ ] $14$
- [ ] $0{,}3$

> $\mathbb{E}(X) = np$.

## Question

Pour cette même loi, que vaut la variance ?

- [ ] $6$
- [x] $4{,}2$
- [ ] $0{,}21$
- [ ] $14$

> $np(1 - p) = 20 \times 0{,}3 \times 0{,}7$.

## Question

Si $X \sim \mathcal{B}(3\,;\,0{,}5)$, que vaut $P(X = 2)$ ?

- [ ] $\dfrac{1}{8}$
- [ ] $\dfrac{1}{4}$
- [x] $\dfrac{3}{8}$
- [ ] $\dfrac{1}{2}$

> $\binom{3}{2} \times 0{,}5^2 \times 0{,}5 = \dfrac{3}{8}$.

## Question

Que vaut $\dbinom{5}{2}$ ?

- [ ] $5$
- [x] $10$
- [ ] $20$
- [ ] $25$

> $\dfrac{5!}{2!\,3!} = \dfrac{120}{12}$.

## Question

On sait que $\mathbb{E}(X) = 3$. Que vaut $\mathbb{E}(2X + 1)$ ?

- [ ] $6$
- [x] $7$
- [ ] $3$
- [ ] $8$

> $\mathbb{E}(aX + b) = a\,\mathbb{E}(X) + b$.

## Question

On sait que $\operatorname{Var}(X) = 4$. Que vaut $\operatorname{Var}(2X + 1)$ ?

- [ ] $8$
- [ ] $9$
- [x] $16$
- [ ] $17$

> La constante ne change pas la dispersion : $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.

## Question

À un jeu, on gagne $10$ F avec la probabilité $0{,}2$ et on perd $2$ F sinon. Quelle est l'espérance du gain ?

- [ ] $8$ F
- [x] $0{,}4$ F
- [ ] $-0{,}4$ F
- [ ] $2$ F

> $10 \times 0{,}2 - 2 \times 0{,}8 = 2 - 1{,}6$.

## Question

Quand dit-on qu'un jeu est équitable ?

- [ ] Quand on gagne toujours
- [x] Quand l'espérance du gain est nulle
- [ ] Quand la variance est nulle
- [ ] Quand la probabilité de gagner vaut $1$

> En moyenne, on ne gagne ni ne perd.

## Question

Si $X \sim \mathcal{B}(4\,;\,0{,}5)$, que vaut $P(X = 0)$ ?

- [ ] $0$
- [x] $\dfrac{1}{16}$
- [ ] $\dfrac{1}{4}$
- [ ] $\dfrac{1}{2}$

> $(1 - p)^4 = 0{,}5^4$.

## Question

Si $X$ ne prend que des valeurs supérieures ou égales à $0$, que vaut $F(-1) = P(X \leq -1)$ ?

- [x] $0$
- [ ] $1$
- [ ] $0{,}5$
- [ ] On ne peut pas savoir

> Aucune valeur de $X$ n'est inférieure ou égale à $-1$.

## Question

Qu'est-ce qu'une épreuve de Bernoulli ?

- [ ] Une expérience à trois issues
- [x] Une expérience à deux issues, succès ou échec
- [ ] Une expérience sans hasard
- [ ] Une suite de tirages sans remise

> La probabilité du succès est notée $p$.

## Question

Si $X \sim \mathcal{B}(100\,;\,0{,}5)$, que vaut l'écart-type de $X$ ?

- [ ] $25$
- [x] $5$
- [ ] $50$
- [ ] $10$

> $\sqrt{100 \times 0{,}5 \times 0{,}5} = \sqrt{25}$.

## Question

Si $X \sim \mathcal{B}(3\,;\,0{,}5)$, que vaut $P(X \geq 2)$ ?

- [ ] $\dfrac{3}{8}$
- [x] $\dfrac{1}{2}$
- [ ] $\dfrac{7}{8}$
- [ ] $\dfrac{1}{8}$

> $P(X \geq 2) = P(X = 2) + P(X = 3) = \dfrac{3}{8} + \dfrac{1}{8}$.

## Question

À un jeu, on gagne $a$ F avec la probabilité $0{,}25$ et l'on perd $3$ F sinon. Pour quelle valeur de $a$ le jeu est-il équitable ?

- [ ] $a = 3$
- [x] $a = 9$
- [ ] $a = 12$
- [ ] $a = 0{,}75$

> $\mathbb{E}(X) = 0{,}25a - 3 \times 0{,}75 = 0$ donne $a = 9$.

## Question

On tire successivement, **sans remise**, $3$ boules d'une urne contenant $2$ rouges et $3$ noires. Le nombre de rouges obtenues suit-il une loi binomiale ?

- [ ] Oui, de paramètres $3$ et $0{,}4$
- [x] Non, car les tirages ne sont pas indépendants
- [ ] Oui, de paramètres $5$ et $0{,}4$
- [ ] Non, car il y a plus de deux couleurs

> Sans remise dans une petite urne, la probabilité de tirer une rouge change d'un tirage à l'autre.

## Question

Une variable de Bernoulli $X$ vaut $1$ avec la probabilité $p$ et $0$ sinon. Que vaut $\mathbb{E}(X)$ ?

- [ ] $1$
- [x] $p$
- [ ] $1 - p$
- [ ] $p(1 - p)$

> $\mathbb{E}(X) = 1 \times p + 0 \times (1 - p) = p$ ; $p(1 - p)$ est la variance.
