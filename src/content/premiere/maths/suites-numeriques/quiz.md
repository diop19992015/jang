---
titre: Quiz — Suites numériques
demo: false
---

## Question

Soit $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = u_n - 3$. Quelle est la nature de cette suite ?

- [x] Arithmétique de raison $-3$
- [ ] Géométrique de raison $-3$
- [ ] Géométrique de raison $3$
- [ ] Constante

> On a $u_{n+1} - u_n = -3$, une constante : c’est la définition d’une suite arithmétique de raison $r = -3$ (strictement décroissante). Un rapport constant donnerait une suite géométrique.

## Question

Dans une démonstration par récurrence, quelle est la première étape obligatoire ?

- [x] Démontrer le cas de base $P(n_0)$
- [ ] Démontrer $P(n+1)$
- [ ] Supposer $P(n+1)$ vraie
- [ ] Calculer $\lim u_n$

> On commence par l’**initialisation** : montrer que la propriété est vraie pour le premier entier concerné ($n_0$). Sans ce cas de base, la récurrence ne démarre pas : la chaîne de implications n’a pas de premier maillon.

## Question

Quelle est la limite de la suite géométrique $u_n = 12 \cdot \left(\dfrac{1}{3}\right)^n$ ?

- [ ] $12$
- [x] $0$
- [ ] $4$
- [ ] La suite diverge

> La raison est $q = \dfrac{1}{3}$, avec $|q| < 1$ : la suite géométrique converge vers $0$. Autrement dit, $\left(\dfrac{1}{3}\right)^n$ devient de plus en plus petit : $12 \times \dfrac{1}{3^n} \to 0$.

## Question

Quelle est la limite de $u_n = \dfrac{4n + 7}{2n - 1}$ quand $n \to +\infty$ ?

- [ ] $0$
- [ ] $+\infty$
- [ ] $\dfrac{7}{-1} = -7$
- [x] $2$

> On divise par $n$ : $u_n = \dfrac{4 + \frac{7}{n}}{2 - \frac{1}{n}}$. Comme $\dfrac{7}{n} \to 0$ et $\dfrac{1}{n} \to 0$, la limite vaut $\dfrac{4}{2} = 2$. C’est le rapport des coefficients principaux.

## Question

$u_n = 3n + 2$. Que vaut $u_5$ ?

- [ ] $15$
- [x] $17$
- [ ] $10$
- [ ] $25$

> $3 \times 5 + 2$.

## Question

$(u_n)$ est arithmétique avec $u_0 = 2$ et $r = 4$. Que vaut $u_{10}$ ?

- [ ] $40$
- [x] $42$
- [ ] $46$
- [ ] $38$

> $u_{10} = u_0 + 10r$.

## Question

$(u_n)$ est géométrique avec $u_0 = 3$ et $q = 2$. Que vaut $u_4$ ?

- [ ] $24$
- [x] $48$
- [ ] $96$
- [ ] $11$

> $u_4 = 3 \times 2^4$.

## Question

Que vaut $1 + 2 + 3 + \dots + 100$ ?

- [ ] $10\,000$
- [x] $5\,050$
- [ ] $5\,000$
- [ ] $101$

> $100 \times \dfrac{1 + 100}{2}$.

## Question

Que vaut $1 + 2 + 4 + \dots + 2^9$ ?

- [ ] $512$
- [x] $1\,023$
- [ ] $1\,024$
- [ ] $2\,047$

> $\dfrac{1 - 2^{10}}{1 - 2} = 2^{10} - 1$.

## Question

$(u_n)$ est arithmétique avec $u_3 = 10$ et $u_7 = 22$. Quelle est sa raison ?

- [ ] $4$
- [x] $3$
- [ ] $12$
- [ ] $2$

> $u_7 - u_3 = 4r = 12$.

## Question

La suite $u_n = n^2$ est-elle croissante ?

- [ ] Non
- [x] Oui, car $u_{n+1} - u_n = 2n + 1 > 0$
- [ ] Oui, car $u_0 = 0$
- [ ] Elle est constante

> On étudie le signe de $u_{n+1} - u_n$.

## Question

Quelle est la nature de la suite $u_n = 5 \times 2^n$ ?

- [ ] Arithmétique de raison $2$
- [x] Géométrique de raison $2$
- [ ] Géométrique de raison $5$
- [ ] Ni l'une ni l'autre

> $\dfrac{u_{n+1}}{u_n} = 2$.

## Question

Quelle est la limite de la suite géométrique $u_n = 3^n$ ?

- [ ] $0$
- [x] $+\infty$
- [ ] $3$
- [ ] $1$

> $q = 3 > 1$.

## Question

La suite géométrique de raison $q = -\dfrac{1}{2}$ et de premier terme $u_0 = 8$ converge-t-elle ?

- [ ] Non, elle change de signe
- [x] Oui, vers $0$
- [ ] Oui, vers $8$
- [ ] Oui, vers $-\dfrac{1}{2}$

> $|q| < 1$.

## Question

Quelle est la limite de $u_n = \dfrac{2n^2 + 1}{n^2 + 3}$ ?

- [ ] $\dfrac{1}{3}$
- [x] $2$
- [ ] $+\infty$
- [ ] $0$

> On divise numérateur et dénominateur par $n^2$.

## Question

Dans une démonstration par récurrence, en quoi consiste l'hérédité ?

- [ ] Vérifier la propriété pour $n = 0$
- [x] Supposer la propriété vraie au rang $n$ et la démontrer au rang $n + 1$
- [ ] Vérifier la propriété pour quelques valeurs
- [ ] Démontrer la propriété pour $n = 100$

> Initialisation et hérédité ensemble prouvent la propriété pour tout $n$.
