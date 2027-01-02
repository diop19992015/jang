---
titre: Quiz — Calcul intégral
demo: false
---

## Question

Quelle est une primitive de $f(x) = 3x^2$ ?

- [ ] $6x$
- [x] $x^3$
- [ ] $\dfrac{3x^3}{2}$
- [ ] $x^2$

> On applique $\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n+1}$ : $\int 3x^2\,dx = 3 \times \dfrac{x^3}{3} = x^3 + k$, et $x^3$ est donc une primitive (car $(x^3)' = 3x^2$). $6x$ est la dérivée de $3x^2$ (donc l'inverse de ce qu'on cherche), $\dfrac{3x^3}{2}$ est la primitive de $\dfrac{3}{2}x^2$, et $(x^2)' = 2x \neq 3x^2$.

## Question

Que vaut $\displaystyle\int_1^e \frac{1}{x}\,dx$ ?

- [ ] $\dfrac{1}{e}$
- [ ] $\ln(1) = 0$
- [ ] $e$
- [x] $1$

> La primitive de $\dfrac{1}{x}$ est $\ln\vert x\vert$. Sur $[1\,;\,e]$ : $\ln(e) - \ln(1) = 1 - 0 = 1$.

## Question

$f(x) = x^2 - 4$ et $g(x) = 0$ (axe des abscisses). Quelle expression donne l'aire $S$ comprise entre la courbe de $f$ et l'axe des abscisses sur $[0\,;\,3]$ ?

- [x] $\displaystyle\int_0^2 (4 - x^2)\,dx + \int_2^3 (x^2 - 4)\,dx$
- [ ] $\displaystyle\int_0^3 (4 - x^2)\,dx$
- [ ] $0$
- [ ] $\displaystyle\int_0^3 (x^2 - 4)\,dx$

> Sur $[0\,;\,2]$, $f(x) \leq 0$ (l'aire vaut $\int_0^2 (4-x^2)\,dx$) ; sur $[2\,;\,3]$, $f(x) \geq 0$ (aire $= \int_2^3 (x^2-4)\,dx$). On additionne les deux aires positives. Intégrer directement $x^2-4$ donnerait la **somme signée**, pas l'aire.

## Question

$F(x) = \displaystyle\int_0^x (t^2 + 1)\,dt$. Que vaut $F'(2)$ ?

- [ ] $0$
- [ ] $\dfrac{8}{3} + 2$
- [x] $5$
- [ ] $3$

> $F$ est la primitive de $t \mapsto t^2+1$ qui s'annule en $0$, donc $F'(x) = x^2 + 1$ (on remplace la borne variable $x$ dans l'intégrande). Donc $F'(2) = 2^2 + 1 = 5$. La valeur $\dfrac{8}{3} + 2$ serait $F(2)$ (l'intégrale évaluée), pas $F'(2)$.

## Question

Deux primitives d'une même fonction $f$ sur un intervalle $I$ :

- [ ] sont toujours égales
- [x] diffèrent d'une constante
- [ ] ont pour différence une fonction affine
- [ ] sont opposées

> Si $F'=G'=f$ sur $I$, alors $(G-F)'=0$ sur l'intervalle $I$, donc $G-F$ est constante.

## Question

Quelle est une primitive de $f(x)=e^{3x}$ ?

- [ ] $3e^{3x}$
- [x] $\dfrac{1}{3}e^{3x}$
- [ ] $e^{3x}$
- [ ] $\dfrac{e^{3x+1}}{3x+1}$

> $\left(\dfrac{1}{3}e^{3x}\right)'=\dfrac{1}{3}\times3e^{3x}=e^{3x}$.

## Question

Quelle est une primitive de $\sin x$ ?

- [ ] $\cos x$
- [x] $-\cos x$
- [ ] $-\sin x$
- [ ] $\sin^2 x$

> $(-\cos x)'=\sin x$. Attention au signe : une primitive de $\cos x$ est $\sin x$, une primitive de $\sin x$ est $-\cos x$.

## Question

Quelle est une primitive de $f(x)=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$ ?

- [ ] $\dfrac{1}{x^2+1}$
- [x] $\ln(x^2+1)$
- [ ] $2\ln x$
- [ ] $x^2\ln(x^2+1)$

> Forme $\dfrac{u'}{u}$ avec $u(x)=x^2+1>0$ : une primitive est $\ln(x^2+1)$.

## Question

Quelle est une primitive de $f(x)=\dfrac{1}{x^2}$ sur $]0\,;+\infty[$ ?

- [ ] $\ln(x^2)$
- [x] $-\dfrac{1}{x}$
- [ ] $\dfrac{1}{x}$
- [ ] $-\dfrac{2}{x^3}$

> $x^{-2}$ a pour primitive $\dfrac{x^{-1}}{-1}=-\dfrac{1}{x}$ ; $-\dfrac{2}{x^3}$ est la dérivée de $\dfrac{1}{x^2}$, pas une primitive.

## Question

Que vaut $\displaystyle\int_0^2(3x^2+1)\,dx$ ?

- [ ] $8$
- [x] $10$
- [ ] $12$
- [ ] $14$

> $\Big[x^3+x\Big]_0^2=(8+2)-0=10$.

## Question

Que vaut $\displaystyle\int_0^1 e^x\,dx$ ?

- [ ] $e$
- [x] $e-1$
- [ ] $1$
- [ ] $1-e$

> $\Big[e^x\Big]_0^1=e^1-e^0=e-1$.

## Question

Si $\displaystyle\int_1^3 f(x)\,dx=5$, que vaut $\displaystyle\int_3^1 f(x)\,dx$ ?

- [ ] $5$
- [x] $-5$
- [ ] $0$
- [ ] $\dfrac{1}{5}$

> Échanger les bornes change le signe : $\int_3^1 f=-\int_1^3 f$.

## Question

On sait que $\displaystyle\int_0^2 f=3$ et $\displaystyle\int_2^5 f=4$. Que vaut $\displaystyle\int_0^5 f$ ?

- [ ] $1$
- [x] $7$
- [ ] $12$
- [ ] On ne peut pas savoir

> Relation de Chasles : $\int_0^5 f=\int_0^2 f+\int_2^5 f=3+4=7$.

## Question

Que vaut $\displaystyle\int_{-1}^{1}x\,dx$ ?

- [ ] $1$
- [x] $0$
- [ ] $2$
- [ ] $\dfrac{1}{2}$

> $\Big[\dfrac{x^2}{2}\Big]_{-1}^1=\dfrac12-\dfrac12=0$ : les deux parties, de part et d'autre de l'axe, se compensent. L'aire géométrique vaut pourtant $1$.

## Question

Sur $[a\,;b]$, on a $f\geq g$. Quelle intégrale donne l'aire entre les deux courbes ?

- [ ] $\displaystyle\int_a^b\big(g(x)-f(x)\big)\,dx$
- [x] $\displaystyle\int_a^b\big(f(x)-g(x)\big)\,dx$
- [ ] $\displaystyle\int_a^b f(x)\,g(x)\,dx$
- [ ] $\displaystyle\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$

> On intègre la fonction du haut moins la fonction du bas, ce qui donne un résultat positif.

## Question

Sur $[0\,;2]$, on a $1\leq f(x)\leq 3$. Quel encadrement de $\displaystyle\int_0^2 f(x)\,dx$ est correct ?

- [ ] $1\leq\int_0^2 f\leq3$
- [x] $2\leq\int_0^2 f\leq6$
- [ ] $0\leq\int_0^2 f\leq2$
- [ ] $3\leq\int_0^2 f\leq6$

> Inégalité de la moyenne : $m(b-a)\leq\int_a^b f\leq M(b-a)$, soit $1\times2\leq\int_0^2 f\leq3\times2$.

## Question

Quelle est la valeur moyenne de $f(x)=x^2$ sur $[0\,;3]$ ?

- [ ] $9$
- [x] $3$
- [ ] $\dfrac{9}{2}$
- [ ] $1$

> $\mu=\dfrac{1}{3-0}\displaystyle\int_0^3x^2\,dx=\dfrac13\times9=3$.

## Question

(Séries S) Quelle est la formule d'intégration par parties ?

- [ ] $\displaystyle\int_a^b uv'=\int_a^b u'v$
- [x] $\displaystyle\int_a^b uv'=\Big[uv\Big]_a^b-\int_a^b u'v$
- [ ] $\displaystyle\int_a^b uv'=\Big[uv\Big]_a^b+\int_a^b u'v$
- [ ] $\displaystyle\int_a^b uv'=u(b)v(a)$

> Elle vient de la dérivée d'un produit : $(uv)'=u'v+uv'$.

## Question

(Séries S) Que vaut $\displaystyle\int_0^1 x\,e^x\,dx$ ?

- [ ] $e$
- [x] $1$
- [ ] $e-1$
- [ ] $0$

> Par parties avec $u=x$ et $v'=e^x$ : $\Big[xe^x\Big]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$.

## Question

Pour quelle valeur de $a$ a-t-on $\displaystyle\int_0^1(ax+1)\,dx=3$ ?

- [ ] $a=2$
- [x] $a=4$
- [ ] $a=3$
- [ ] $a=6$

> $\displaystyle\int_0^1(ax+1)\,dx=\dfrac a2+1$, et $\dfrac a2+1=3\iff a=4$.
