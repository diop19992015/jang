---
titre: Quiz — Primitives
demo: false
---

## Question

Quelle est une primitive de $f(x) = 3x^2$ ?

- [ ] $x^3 + 3$
- [ ] $6x + C$
- [x] $x^3 + C$
- [ ] $\dfrac{3x^3}{2} + C$

> On remonte d'un degré : la primitive de $x^n$ est $\dfrac{x^{n+1}}{n+1}$. Ici $\displaystyle\int 3x^2 dx = 3 \cdot \dfrac{x^3}{3} + C = x^3 + C$. En dérivant : $(x^3 + C)' = 3x^2$ $ \checkmark$

## Question

Que vaut $\displaystyle\int \dfrac{1}{x}\,dx$ ?

- [ ] $\dfrac{1}{x} + C$
- [x] $\ln x + C$ (pour $x > 0$)
- [ ] $0 + C$
- [ ] $\dfrac{x^0}{0} + C$

> Le cas $n = -1$ est particulier : la primitive de $\dfrac{1}{x}$ est $\ln x + C$ (sur un intervalle ne contenant pas $0$). On ne peut pas appliquer la règle des puissances ($n + 1 = 0$).

## Question

Si $F'(x) = \cos x$ et $F(0) = 2$, que vaut $F(\pi)$ ?

- [ ] $1$
- [ ] $-2$
- [ ] $2 + \pi$
- [x] $2$

> La primitive de $\cos x$ est $\sin x + C$ : $F(x) = \sin x + C$. La condition $F(0) = 2$ donne $\sin 0 + C = 2$, donc $C = 2$ et $F(x) = \sin x + 2$. Ainsi $F(\pi) = \sin \pi + 2 = 0 + 2 = 2$.

## Question

Quelle affirmation est fausse ?

- [ ] Toute primitive de $f$ s'écrit $F + C$
- [ ] $(e^{2x})' = 2e^{2x}$, donc une primitive de $e^{2x}$ est $\dfrac{e^{2x}}{2} + C$
- [x] Une primitive de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2} + C$
- [ ] $\displaystyle\int (x^2 + 1)\,dx = \dfrac{x^3}{3} + x + C$

> La primitive de $\dfrac{1}{x}$ est $\ln x + C$ : or $-\dfrac{1}{x^2}$ est la dérivée de $\dfrac{1}{x}$, pas sa primitive (on a inversé les sens). Les autres affirmations sont exactes.

## Question

Quelle est une primitive de $f(x) = x^4$ ?

- [ ] $4x^3$
- [x] $\dfrac{x^5}{5}$
- [ ] $x^5$
- [ ] $\dfrac{x^4}{4}$

> $\dfrac{x^{n+1}}{n+1}$ avec $n = 4$.

## Question

Quelle est une primitive de $f(x) = \dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ ?

- [ ] $\dfrac{1}{x}$
- [x] $-\dfrac{1}{x}$
- [ ] $\ln x^2$
- [ ] $-\dfrac{2}{x^3}$

> La dérivée de $-\dfrac{1}{x}$ est $\dfrac{1}{x^2}$.

## Question

Quelle est une primitive de $f(x) = \cos x$ ?

- [ ] $-\sin x$
- [x] $\sin x$
- [ ] $\cos x$
- [ ] $-\cos x$

> $(\sin x)' = \cos x$.

## Question

Quelle est une primitive de $f(x) = \sin x$ ?

- [ ] $\cos x$
- [x] $-\cos x$
- [ ] $\sin x$
- [ ] $-\sin x$

> $(-\cos x)' = \sin x$.

## Question

Quelle est une primitive de $f(x) = \dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ ?

- [ ] $\sqrt{x}$
- [x] $2\sqrt{x}$
- [ ] $\dfrac{1}{2\sqrt{x}}$
- [ ] $\ln\sqrt{x}$

> $(2\sqrt{x})' = 2 \times \dfrac{1}{2\sqrt{x}}$.

## Question

Quelle est une primitive de $f(x) = e^{2x}$ ?

- [ ] $2e^{2x}$
- [x] $\dfrac{e^{2x}}{2}$
- [ ] $e^{2x}$
- [ ] $e^{x^2}$

> $\dfrac{e^{ax}}{a}$ avec $a = 2$.

## Question

Quelle est une primitive de $f(x) = 2x + 3$ ?

- [ ] $2$
- [x] $x^2 + 3x$
- [ ] $2x^2 + 3x$
- [ ] $x^2 + 3$

> On prend une primitive de chaque terme.

## Question

Quelle est une primitive de $f(x) = 6x^2 - 4x + 1$ ?

- [ ] $12x - 4$
- [x] $2x^3 - 2x^2 + x$
- [ ] $6x^3 - 4x^2 + x$
- [ ] $3x^3 - 2x^2 + 1$

> $6 \cdot \dfrac{x^3}{3} - 4 \cdot \dfrac{x^2}{2} + x$.

## Question

Quelle est la primitive $F$ de $f(x) = 2x$ qui vérifie $F(1) = 3$ ?

- [ ] $F(x) = x^2$
- [x] $F(x) = x^2 + 2$
- [ ] $F(x) = x^2 + 3$
- [ ] $F(x) = 2x + 1$

> $F(x) = x^2 + C$ et $1 + C = 3$.

## Question

Quelle est une primitive de $f(x) = 2(2x + 1)^3$ ?

- [ ] $(2x + 1)^4$
- [x] $\dfrac{(2x + 1)^4}{4}$
- [ ] $6(2x + 1)^2$
- [ ] $\dfrac{(2x + 1)^4}{2}$

> Forme $u' u^n$, de primitive $\dfrac{u^{n+1}}{n+1}$, avec $u = 2x + 1$.

## Question

Quelle est une primitive de $f(x) = \cos(2x)$ ?

- [ ] $\sin(2x)$
- [x] $\dfrac{1}{2}\sin(2x)$
- [ ] $2\sin(2x)$
- [ ] $-\dfrac{1}{2}\sin(2x)$

> La dérivée de $\sin(2x)$ est $2\cos(2x)$.

## Question

$F(x) = x^2 + 1$ et $G(x) = x^2 - 5$. Que peut-on dire ?

- [ ] Seule $F$ est une primitive de $2x$
- [x] Ce sont deux primitives de $2x$, qui diffèrent d'une constante
- [ ] Ce ne sont pas des primitives de la même fonction
- [ ] $F - G$ dépend de $x$

> $F - G = 6$.
