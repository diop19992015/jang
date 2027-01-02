---
titre: "Quiz — Primitives"
demo: false
---

## Question

Quelles sont les primitives de $f(x) = 6x^2$ sur $\mathbb{R}$ ?

- [ ] $12x + K$
- [x] $2x^3 + K$
- [ ] $6x^3 + K$
- [ ] $x^3 + K$

> On cherche $F$ tel que $F' = 6x^2$. Or $(x^3)' = 3x^2$, donc $(2x^3)' = 6x^2$ : les primitives sont les fonctions $x \mapsto 2x^3 + K$, $K \in \mathbb{R}$. $12x$ est la dérivée, pas une primitive.

## Question

Que vaut $\displaystyle\int \frac{1}{x}\, dx$ ?

- [ ] $\ln x + K$
- [ ] $\dfrac{1}{x^2} + K$
- [ ] $x \ln x + K$
- [x] $\ln|x| + K$

> La dérivée de $\ln|x|$ est $\dfrac{1}{x}$ pour tout $x \neq 0$ (y compris $x < 0$ : $(\ln(-x))' = \dfrac{-1}{-x} = \dfrac{1}{x}$). Écrire $\ln x$ limiterait le domaine à $x > 0$.

## Question

Comment calcule-t-on $\displaystyle\int e^{3x}\, dx$ ?

- [x] $\dfrac{1}{3} e^{3x} + K$
- [ ] $e^{3x} + K$
- [ ] $3 e^{3x} + K$
- [ ] $\dfrac{e^{3x}}{x} + K$

> $(e^{3x})' = 3e^{3x}$ : il manque un facteur $\dfrac{1}{3}$, donc $\displaystyle\int e^{3x}\, dx = \dfrac{1}{3} e^{3x} + K$. Vérification : $\left(\dfrac{1}{3} e^{3x}\right)' = \dfrac{1}{3} \cdot 3 e^{3x} = e^{3x}$ ✓.

## Question

Soit $F$ une primitive de $f(x) = 3x^2 + 2$ telle que $F(1) = 4$. Que vaut $F(2)$ ?

- [ ] $8$
- [ ] $12$
- [x] $13$
- [ ] $4$

> Générale : $F(x) = x^3 + 2x + K$. $F(1) = 1 + 2 + K = 4$ donne $K = 1$, donc $F(x) = x^3 + 2x + 1$ et $F(2) = 8 + 4 + 1 = 13$.

## Question

Quelle est une primitive de $f(x) = x^3$ sur $\mathbb{R}$ ?

- [ ] $3x^2$
- [x] $\dfrac{x^4}{4}$
- [ ] $x^4$
- [ ] $\dfrac{x^3}{3}$

> $\left(\dfrac{x^4}{4}\right)' = x^3$.

## Question

Quelle est une primitive de $f(x) = \dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ ?

- [ ] $\ln(x^2)$
- [x] $-\dfrac{1}{x}$
- [ ] $\dfrac{1}{x}$
- [ ] $-\dfrac{2}{x^3}$

> $\left(-\dfrac{1}{x}\right)' = \dfrac{1}{x^2}$.

## Question

Quelle est une primitive de $f(x) = \cos(2x)$ ?

- [ ] $\sin(2x)$
- [x] $\dfrac{1}{2}\sin(2x)$
- [ ] $-\dfrac{1}{2}\sin(2x)$
- [ ] $2\sin(2x)$

> En dérivant $\dfrac{1}{2}\sin(2x)$, on retrouve $\cos(2x)$.

## Question

Quelle est une primitive de $f(x) = \dfrac{2x}{x^2 + 1}$ ?

- [ ] $\dfrac{1}{x^2 + 1}$
- [x] $\ln(x^2 + 1)$
- [ ] $2\ln x$
- [ ] $x^2\ln(x^2 + 1)$

> C'est de la forme $\dfrac{u'}{u}$ avec $u = x^2 + 1 > 0$.

## Question

Quelle est une primitive de $f(x) = (2x + 1)(x^2 + x)^3$ ?

- [ ] $(x^2 + x)^4$
- [x] $\dfrac{(x^2 + x)^4}{4}$
- [ ] $3(x^2 + x)^2$
- [ ] $\dfrac{(2x + 1)^4}{4}$

> C'est de la forme $u'u^3$ avec $u = x^2 + x$.

## Question

Quelle est une primitive de $f(x) = \dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ ?

- [ ] $\dfrac{1}{2\sqrt{x}}$
- [x] $2\sqrt{x}$
- [ ] $\sqrt{x}$
- [ ] $\ln\sqrt{x}$

> $(2\sqrt{x})' = \dfrac{2}{2\sqrt{x}}$.

## Question

Quelle est une primitive de $f(x) = e^{-x}$ ?

- [ ] $e^{-x}$
- [x] $-e^{-x}$
- [ ] $-x\,e^{-x}$
- [ ] $e^{x}$

> $(-e^{-x})' = e^{-x}$.

## Question

Quelle est la primitive $F$ de $f(x) = 2x$ telle que $F(0) = 3$ ?

- [ ] $F(x) = x^2$
- [x] $F(x) = x^2 + 3$
- [ ] $F(x) = 2x + 3$
- [ ] $F(x) = x^2 - 3$

> $F(x) = x^2 + K$ avec $K = 3$.

## Question

Que vaut $\displaystyle\int_0^1 x\,dx$ ?

- [ ] $1$
- [x] $\dfrac{1}{2}$
- [ ] $0$
- [ ] $2$

> $\left[\dfrac{x^2}{2}\right]_0^1 = \dfrac{1}{2}$.

## Question

Que vaut $\displaystyle\int_0^{\pi} \sin x\,dx$ ?

- [ ] $0$
- [ ] $1$
- [x] $2$
- [ ] $\pi$

> $[-\cos x]_0^{\pi} = 1 - (-1)$.

## Question

Que vaut $\displaystyle\int_1^{e} \dfrac{1}{x}\,dx$ ?

- [ ] $0$
- [x] $1$
- [ ] $e$
- [ ] $e - 1$

> $[\ln x]_1^{e} = 1 - 0$.

## Question

Sur $[0\,;\,2]$, on a $1 \leq f(x) \leq 3$. Quel encadrement de $\displaystyle\int_0^2 f(x)\,dx$ en déduit-on ?

- [ ] $1 \leq I \leq 3$
- [x] $2 \leq I \leq 6$
- [ ] $0 \leq I \leq 2$
- [ ] $3 \leq I \leq 9$

> $m(b - a) \leq I \leq M(b - a)$ avec $b - a = 2$.

## Question

Quelle est une primitive de $f(x) = \dfrac{2x}{(x^2 + 1)^2}$ sur $\mathbb{R}$ ?

- [ ] $\ln(x^2 + 1)$
- [x] $-\dfrac{1}{x^2 + 1}$
- [ ] $\dfrac{1}{x^2 + 1}$
- [ ] $\dfrac{1}{(x^2 + 1)^3}$

> C'est de la forme $\dfrac{u'}{u^2}$ avec $u = x^2 + 1$, dont une primitive est $-\dfrac{1}{u}$.

## Question

Quelle est une primitive de $f(x) = \sin(3x)$ ?

- [ ] $\cos(3x)$
- [ ] $-3\cos(3x)$
- [x] $-\dfrac{1}{3}\cos(3x)$
- [ ] $\dfrac{1}{3}\cos(3x)$

> $\left(-\dfrac{1}{3}\cos(3x)\right)' = -\dfrac{1}{3} \times (-3\sin(3x)) = \sin(3x)$.

## Question

$F$ et $G$ sont deux primitives d'une même fonction $f$ sur un intervalle $I$. Que peut-on affirmer ?

- [ ] $F = G$
- [x] $F - G$ est constante sur $I$
- [ ] $F + G = 0$
- [ ] $F = 2G$

> $(F - G)' = f - f = 0$ sur un intervalle, donc $F - G$ est constante.

## Question

Quelle est une primitive de $f(x) = \dfrac{x}{\sqrt{x^2 + 4}}$ sur $\mathbb{R}$ ?

- [ ] $2\sqrt{x^2 + 4}$
- [x] $\sqrt{x^2 + 4}$
- [ ] $\ln(x^2 + 4)$
- [ ] $\dfrac{1}{2}\sqrt{x^2 + 4}$

> Avec $u = x^2 + 4$ : $\dfrac{x}{\sqrt{u}} = \dfrac{u'}{2\sqrt{u}}$, dont une primitive est $\sqrt{u}$.
