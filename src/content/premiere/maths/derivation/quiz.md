---
titre: Quiz — Dérivation
demo: false
---

## Question

Quelle est la fonction dérivée de $f(x) = 3x^4 - 2x$ ?

- [ ] $f'(x) = 12x^4 - 2$
- [ ] $f'(x) = 3x^3 - 2$
- [x] $f'(x) = 12x^3 - 2$
- [ ] $f'(x) = 12x^3 - 1$

> On dérive terme à terme avec $(x^n)' = n x^{n-1}$ : $(3x^4)' = 12x^3$ et $(-2x)' = -2$. Donc $f'(x) = 12x^3 - 2$.

## Question

Quelle est l’équation de la tangente à la courbe de $f(x) = x^2$ au point d’abscisse $2$ ?

- [ ] $y = 2x + 2$
- [ ] $y = 4x + 4$
- [ ] $y = 2x - 4$
- [x] $y = 4x - 4$

> $f(2) = 4$ et $f'(x) = 2x$ donc $f'(2) = 4$. La tangente s’écrit $y = f'(2)(x - 2) + f(2) = 4(x - 2) + 4 = 4x - 4$.

## Question

Que vaut la dérivée de $f(x) = (2x^2 + 1)^5$ ?

- [ ] $f'(x) = 5(2x^2 + 1)^4$
- [ ] $f'(x) = 10x(2x^2 + 1)^4$
- [ ] $f'(x) = 5(2x^2 + 1)^4 \times 4x$
- [x] $f'(x) = 20x(2x^2 + 1)^4$

> C’est une composée : $v(t) = t^5$ et $u(x) = 2x^2 + 1$. $(v \circ u)' = u' \times v'(u) = 4x \times 5(2x^2 + 1)^4 = 20x(2x^2 + 1)^4$.

## Question

$f$ est dérivable sur $\mathbb{R}$ avec $f'(x) = (x - 1)(x - 3)$. Que peut-on affirmer ?

- [ ] $f$ est croissante sur $\mathbb{R}$
- [x] $f$ admet un maximum local en $x = 1$ et un minimum local en $x = 3$
- [ ] $f$ n’admet aucun extremum local
- [ ] $f$ admet un minimum local en $x = 1$

> Le signe de $f'$ est $+$ sur $]-\infty\,;\,1[$, $-$ sur $]1\,;\,3[$, $+$ sur $]3\,;\,+\infty[$. Donc $f'$ change de $+$ à $-$ en $1$ (maximum local) et de $-$ à $+$ en $3$ (minimum local).
