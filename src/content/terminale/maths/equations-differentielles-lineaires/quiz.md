---
titre: Quiz — Équations différentielles linéaires
demo: false
---

## Question

Quelle est la solution générale de l'équation $y' - 3y = 0$ ?

- [ ] $y = k\,e^{-3x}$
- [ ] $y = 3x + k$
- [x] $y = k\,e^{3x}$
- [ ] $y = k\,e^{x/3}$

> L'équation s'écrit $y' + (-3)y = 0$, donc $y = k\,e^{-(-3)x} = k\,e^{3x}$. Vérification : $y' = 3k e^{3x} = 3y$ ✓.

## Question

Quelle est une solution particulière de $y' + 2y = 6$ ?

- [x] $y = 3$
- [ ] $y = 6$
- [ ] $y = 2$
- [ ] $y = k\,e^{2x}$

> Pour une solution constante, $y' = 0$, donc $2y = 6$ d'où $y = 3$. La solution générale est alors $y = k\,e^{-2x} + 3$.

## Question

Quelle est la solution générale de $y'' - 3y' + 2y = 0$ ?

- [ ] $y = k_1 e^{-x} + k_2 e^{-2x}$
- [ ] $y = k_1 e^{3x} + k_2 e^{2x}$
- [ ] $y = (k_1 + k_2 x)\,e^{2x}$
- [x] $y = k_1 e^{x} + k_2 e^{2x}$

> L'équation caractéristique est $X^2 - 3X + 2 = 0$, soit $(X-1)(X-2) = 0$ : les racines sont $1$ et $2$ (donc $\Delta > 0$), d'où $y = k_1 e^{x} + k_2 e^{2x}$.

## Question

Quelle est la solution générale de $y'' + 4y = 0$ ?

- [ ] $y = k_1\cos x + k_2\sin x$
- [x] $y = k_1\cos(2x) + k_2\sin(2x)$
- [ ] $y = k_1 e^{2x} + k_2 e^{-2x}$
- [ ] $y = (k_1 + k_2 x)\,e^{2x}$

> L'équation caractéristique $X^2 + 4 = 0$ a pour racines $\pm 2i$ ($\Delta = -16 < 0$, $\alpha = 0$, $\beta = 2$) : la solution fait intervenir $\cos(2x)$ et $\sin(2x)$. Avec $X^2 = 4$ ($X = \pm 2$ réels) on aurait eu $e^{\pm 2x}$, mais $X^2 = -4$ n'a pas de solution réelle.

## Question

Quelle est la solution de $y' = 2y$ telle que $y(0) = 3$ ?

- [ ] $y = 2e^{3x}$
- [x] $y = 3e^{2x}$
- [ ] $y = 3e^{-2x}$
- [ ] $y = e^{2x} + 3$

> $y = y(0)\,e^{\lambda x}$ avec $\lambda = 2$.

## Question

Quelle est la solution générale de $y' + y = 0$ ?

- [ ] $y = k\,e^{x}$
- [x] $y = k\,e^{-x}$, $k \in \mathbb{R}$
- [ ] $y = k\,x$
- [ ] $y = e^{-x} + k$

> Ici $a = 1$.

## Question

Quelle est la solution générale de $y' + 2y = 6$ ?

- [ ] $y = k\,e^{2x} + 3$
- [x] $y = k\,e^{-2x} + 3$
- [ ] $y = k\,e^{-2x} + 6$
- [ ] $y = 3\,e^{-2x}$

> La constante $b / a = 3$ est une solution particulière.

## Question

Quelle solution de $y' + 2y = 6$ vérifie $y(0) = 5$ ?

- [ ] $y = 5e^{-2x} + 3$
- [x] $y = 2e^{-2x} + 3$
- [ ] $y = 3e^{-2x} + 2$
- [ ] $y = 5e^{-2x}$

> $k + 3 = 5$, donc $k = 2$.

## Question

Vers quelle valeur tendent toutes les solutions de $y' + 2y = 6$ quand $x \to +\infty$ ?

- [ ] $0$
- [x] $3$
- [ ] $6$
- [ ] $+\infty$

> Le terme $k\,e^{-2x}$ tend vers $0$.

## Question

Quelle est la solution générale de $y'' - 4y = 0$ ?

- [ ] $y = k_1\cos 2x + k_2\sin 2x$
- [x] $y = k_1 e^{2x} + k_2 e^{-2x}$
- [ ] $y = (k_1 + k_2 x)e^{2x}$
- [ ] $y = k\,e^{4x}$

> L'équation caractéristique $X^2 - 4 = 0$ a pour racines $2$ et $-2$.

## Question

Quelle est la solution générale de $y'' - 2y' + y = 0$ ?

- [ ] $y = k_1 e^{x} + k_2 e^{-x}$
- [x] $y = (k_1 + k_2 x)\,e^{x}$
- [ ] $y = k_1\cos x + k_2\sin x$
- [ ] $y = k\,e^{2x}$

> $X^2 - 2X + 1 = (X - 1)^2$ : racine double $1$.

## Question

Quelle est la solution générale de $y'' + 2y' + 5y = 0$ ?

- [ ] $y = k_1 e^{-x} + k_2 e^{2x}$
- [x] $y = e^{-x}(k_1\cos 2x + k_2\sin 2x)$
- [ ] $y = e^{2x}(k_1\cos x + k_2\sin x)$
- [ ] $y = (k_1 + k_2 x)e^{-x}$

> $\Delta = 4 - 20 = -16$, racines $-1 \pm 2i$.

## Question

Quelle solution de $y'' + 9y = 0$ vérifie $y(0) = 1$ et $y'(0) = 0$ ?

- [ ] $y = \sin 3x$
- [x] $y = \cos 3x$
- [ ] $y = e^{3x}$
- [ ] $y = \cos 9x$

> $y = k_1\cos 3x + k_2\sin 3x$ avec $k_1 = 1$ et $3k_2 = 0$.

## Question

Quelle est la solution générale de $y'' + y = 2$ ?

- [ ] $y = k_1\cos x + k_2\sin x$
- [x] $y = 2 + k_1\cos x + k_2\sin x$
- [ ] $y = 2x + k$
- [ ] $y = k_1 e^{x} + k_2 e^{-x} + 2$

> La constante $B / q = 2$ est une solution particulière.

## Question

Une population vérifie $P' = 0{,}02\,P$ ($t$ en années). Au bout de combien de temps double-t-elle ?

- [ ] $20$ ans
- [x] Environ $35$ ans
- [ ] $50$ ans
- [ ] $2$ ans

> $e^{0{,}02t} = 2$ donne $t = \ln 2 / 0{,}02 \approx 34{,}7$.

## Question

La fonction $y = e^{3x}$ est-elle solution de $y' = 3y$ ?

- [ ] Non
- [x] Oui, car $y' = 3e^{3x} = 3y$
- [ ] Seulement pour $x = 0$
- [ ] Seulement pour $x > 0$

> Vérifier une solution consiste à la remplacer dans l'équation.

## Question

Une substance radioactive vérifie $N' = -\lambda N$ avec $\lambda > 0$. Quelle est sa demi-vie $T$ ?

- [ ] $T = \lambda \ln 2$
- [x] $T = \dfrac{\ln 2}{\lambda}$
- [ ] $T = \dfrac{\lambda}{2}$
- [ ] $T = \dfrac{1}{\lambda}$

> $N_0 e^{-\lambda T} = \dfrac{N_0}{2}$ donne $e^{-\lambda T} = \dfrac12$, soit $\lambda T = \ln 2$.

## Question

Pour la charge d'un condensateur, $q' + \dfrac{1}{RC}\,q = \dfrac{E}{R}$ et $q(0) = 0$. Quelle est l'expression de $q(t)$ ?

- [ ] $q(t) = CE\,e^{-t/RC}$
- [x] $q(t) = CE\left(1 - e^{-t/RC}\right)$
- [ ] $q(t) = \dfrac{E}{R}\,t$
- [ ] $q(t) = CE\left(1 + e^{-t/RC}\right)$

> Solution particulière constante $\dfrac{b}{a} = CE$, homogène $k e^{-t/RC}$, et $q(0) = 0$ donne $k = -CE$.

## Question

Quelle est la période des solutions de $y'' + 4y = 0$ ?

- [ ] $4\pi$
- [ ] $2\pi$
- [x] $\pi$
- [ ] $\dfrac{\pi}{4}$

> $\omega = 2$ et $T = \dfrac{2\pi}{\omega} = \pi$.

## Question

Quelle solution de $y'' - y' - 2y = 0$ vérifie $y(0) = 0$ et $y'(0) = 3$ ?

- [ ] $y = e^{2x} + e^{-x}$
- [x] $y = e^{2x} - e^{-x}$
- [ ] $y = 3e^{2x}$
- [ ] $y = e^{-2x} - e^{x}$

> Racines $2$ et $-1$ : $y = k_1e^{2x} + k_2e^{-x}$ avec $k_1 + k_2 = 0$ et $2k_1 - k_2 = 3$, d'où $k_1 = 1$, $k_2 = -1$.
