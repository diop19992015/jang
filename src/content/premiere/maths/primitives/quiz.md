---
titre: Quiz — Primitives
demo: false
---

## Question

Quelle est une primitive de $f(x) = 3x^2$ ?

- [ ] $x^3 + 3$
- [x] $x^3 + C$
- [ ] $6x + C$
- [ ] $\dfrac{3x^3}{2} + C$

> On remonte d'un degré : la primitive de $x^n$ est $\dfrac{x^{n+1}}{n+1}$. Ici $\displaystyle\int 3x^2 dx = 3 \cdot \dfrac{x^3}{3} + C = x^3 + C$. En dérivant : $(x^3 + C)' = 3x^2$ $ \checkmark$

## Question

Que vaut $\displaystyle\int \dfrac{1}{x}\,dx$ ?

- [ ] $\dfrac{1}{x} + C$
- [ ] $0 + C$
- [x] $\ln x + C$ (pour $x > 0$)
- [ ] $\dfrac{x^0}{0} + C$

> Le cas $n = -1$ est particulier : la primitive de $\dfrac{1}{x}$ est $\ln x + C$ (sur un intervalle ne contenant pas $0$). On ne peut pas appliquer la règle des puissances ($n + 1 = 0$).

## Question

Si $F'(x) = \cos x$ et $F(0) = 2$, que vaut $F(\pi)$ ?

- [ ] $1$
- [ ] $-2$
- [x] $2$
- [ ] $2 + \pi$

> La primitive de $\cos x$ est $\sin x + C$ : $F(x) = \sin x + C$. La condition $F(0) = 2$ donne $\sin 0 + C = 2$, donc $C = 2$ et $F(x) = \sin x + 2$. Ainsi $F(\pi) = \sin \pi + 2 = 0 + 2 = 2$.

## Question

Quelle affirmation est fausse ?

- [ ] Toute primitive de $f$ s'écrit $F + C$
- [ ] $(e^{2x})' = 2e^{2x}$, donc une primitive de $e^{2x}$ est $\dfrac{e^{2x}}{2} + C$
- [x] Une primitive de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2} + C$
- [ ] $\displaystyle\int (x^2 + 1)\,dx = \dfrac{x^3}{3} + x + C$

> La primitive de $\dfrac{1}{x}$ est $\ln x + C$ : or $-\dfrac{1}{x^2}$ est la dérivée de $\dfrac{1}{x}$, pas sa primitive (on a inversé les sens). Les autres affirmations sont exactes.
