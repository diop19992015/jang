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
