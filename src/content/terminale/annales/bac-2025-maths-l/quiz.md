---
titre: Quiz — BAC 2025 Mathématiques (série L)
demo: false
---

## Question

$f(x) = e^x - x$. Quelle est la valeur de $\displaystyle\lim_{x \to -\infty} f(x)$ ?

- [ ] $0$
- [x] $+\infty$
- [ ] $-\infty$
- [ ] $1$

> Quand $x \to -\infty$, $e^x \to 0$ mais $-x \to +\infty$ : la somme tend donc vers $+\infty$. La réponse $0$ correspond à la seule limite de $e^x$, et $-\infty$ inverserait le sens de $-x$.

## Question

$f(x) = x^2 \ln x$ sur $]0\,;+\infty[$. Quelle est sa dérivée ?

- [ ] $f'(x) = 2x\ln x$
- [x] $f'(x) = 2x\ln x + x$, soit $x(\ln x^2 + 1)$
- [ ] $f'(x) = 2\ln x - x$
- [ ] $f'(x) = \dfrac{2x}{x} + \ln x$

> Par la règle du produit : $(x^2\ln x)' = 2x\ln x + x^2 \cdot \dfrac{1}{x} = 2x\ln x + x$. Comme $\ln x^2 = 2\ln x$ pour $x > 0$, cela s'écrit aussi $x(\ln x^2 + 1)$. L'option $2x\ln x$ oublie le second terme.

## Question

$(u_n)$ est géométrique de premier terme $u_0 = 4$ et de raison $q = \dfrac{1}{2}$. Que vaut $u_{10}$ ?

- [ ] $\dfrac{1}{2}$
- [ ] $\dfrac{4}{2^9}$
- [x] $\dfrac{1}{256}$
- [ ] $\dfrac{1}{1024}$

> $u_n = u_0 q^n = \dfrac{4}{2^n}$, donc $u_{10} = \dfrac{4}{1024} = \dfrac{1}{256}$. Les propositions $u_n = \dfrac{4}{2^{n-1}}$ et $u_n = \dfrac{1}{2^{n-1}}$ donnent respectivement $u_0 = 8$ et $u_0 = 2$, donc sont fausses.

## Question

$f(x) = x e^x - 1$. Que peut-on affirmer au sujet de la courbe $(C_f)$ ?

- [ ] L'axe des ordonnées est une asymptote verticale
- [x] $y = -1$ est une asymptote horizontale à $-\infty$ et il n'y a pas d'asymptote oblique à $+\infty$
- [ ] $(C_f)$ a une asymptote oblique d'équation $y = x - 1$
- [ ] $(C_f)$ est entièrement située au-dessus de l'axe des abscisses

> $\lim_{x \to -\infty} f(x) = -1$ (car $x e^x \to 0$) : d'où l'asymptote $y = -1$ ; et $\lim_{x \to +\infty} f(x)/x = +\infty$ : aucune asymptote oblique à $+\infty$. $y = x - 1$ est la **tangente en $x = 0$**, pas une asymptote, et $f$ s'annule en $x_0 \approx 0{,}57$ donc la courbe n'est pas toujours au-dessus de l'axe.
