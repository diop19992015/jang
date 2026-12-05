---
titre: Quiz — Équations différentielles linéaires
demo: false
---

## Question

Quelle est la solution générale de l'équation $y' - 3y = 0$ ?

- [x] $y = k\,e^{3x}$
- [ ] $y = k\,e^{-3x}$
- [ ] $y = 3x + k$
- [ ] $y = k\,e^{x/3}$

> L'équation s'écrit $y' + (-3)y = 0$, donc $y = k\,e^{-(-3)x} = k\,e^{3x}$. Vérification : $y' = 3k e^{3x} = 3y$ ✓.

## Question

Quelle est une solution particulière de $y' + 2y = 6$ ?

- [ ] $y = 6$
- [x] $y = 3$
- [ ] $y = 2$
- [ ] $y = k\,e^{2x}$

> Pour une solution constante, $y' = 0$, donc $2y = 6$ d'où $y = 3$. La solution générale est alors $y = k\,e^{-2x} + 3$.

## Question

Quelle est la solution générale de $y'' - 3y' + 2y = 0$ ?

- [ ] $y = k_1 e^{-x} + k_2 e^{-2x}$
- [ ] $y = k_1 e^{3x} + k_2 e^{2x}$
- [x] $y = k_1 e^{x} + k_2 e^{2x}$
- [ ] $y = (k_1 + k_2 x)\,e^{2x}$

> L'équation caractéristique est $X^2 - 3X + 2 = 0$, soit $(X-1)(X-2) = 0$ : les racines sont $1$ et $2$ (donc $\Delta > 0$), d'où $y = k_1 e^{x} + k_2 e^{2x}$.

## Question

Quelle est la solution générale de $y'' + 4y = 0$ ?

- [x] $y = k_1\cos(2x) + k_2\sin(2x)$
- [ ] $y = k_1\cos x + k_2\sin x$
- [ ] $y = k_1 e^{2x} + k_2 e^{-2x}$
- [ ] $y = (k_1 + k_2 x)\,e^{2x}$

> L'équation caractéristique $X^2 + 4 = 0$ a pour racines $\pm 2i$ ($\Delta = -16 < 0$, $\alpha = 0$, $\beta = 2$) : la solution fait intervenir $\cos(2x)$ et $\sin(2x)$. Avec $X^2 = 4$ ($X = \pm 2$ réels) on aurait eu $e^{\pm 2x}$, mais $X^2 = -4$ n'a pas de solution réelle.
