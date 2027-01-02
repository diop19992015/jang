---
titre: Quiz — Dérivabilité
demo: false
---

## Question

Que vaut la limite $\lim_{h \to 0} \dfrac{(2 + h)^2 - 4}{h}$ ?

- [x] $4$
- [ ] $0$
- [ ] $2$
- [ ] La limite n’existe pas

> $(2 + h)^2 - 4 = 4 + 4h + h^2 - 4 = 4h + h^2$. En divisant par $h$ : $4 + h$, qui tend vers $4$ quand $h \to 0$. C’est exactement $f'(2)$ pour $f(x) = x^2$.

## Question

Si $f(x) = x^3 - 2x$, quelle est $f'(x)$ ?

- [ ] $f'(x) = 3x - 2$
- [x] $f'(x) = 3x^2 - 2$
- [ ] $f'(x) = x^2 - 2$
- [ ] $f'(x) = 3x^2 - 2x$

> On dérive terme à terme : $(x^3)' = 3x^2$ et $(-2x)' = -2$. Donc $f'(x) = 3x^2 - 2$. Le terme $-2x$ se dérive en $-2$, pas en $-2x$.

## Question

Que vaut la dérivée de $f(x) = (x + 1)(x - 3)$ calculée avec la formule du produit ?

- [x] $f'(x) = (x - 3) + (x + 1) = 2x - 2$
- [ ] $f'(x) = (x + 1)(x - 3)$
- [ ] $f'(x) = 1 \times 1 = 1$
- [ ] $f'(x) = 2x - 3$

> Avec $u = x + 1$ et $v = x - 3$ : $u' = 1$, $v' = 1$, donc $(uv)' = u'v + uv' = (x - 3) + (x + 1) = 2x - 2$. (Développer d’abord donne $x^2 - 2x - 3$ et $(x^2 - 2x - 3)' = 2x - 2$ : même résultat.)

## Question

$f(x) = \dfrac{1}{x}$. Que peut-on dire de $f$ en $x = 0$ ?

- [ ] $f'(0) = 0$
- [ ] $f'(0) = -1$
- [x] $f$ n’est pas définie en $0$ : elle n’est pas dérivable en $0$
- [ ] $f$ est dérivable en $0$ avec $f'(0) = +\infty$

> Le domaine de $f$ est $\mathbb{R}^*$ : $0$ n’en fait pas partie. Une fonction n’est dérivable en un point que si elle y est d’abord définie : ici, $f$ n’est tout simplement pas définie en $0$.

## Question

Quelle est la définition du nombre dérivé de $f$ en $a$ ?

- [ ] $f'(a)=\dfrac{f(a+h)-f(a)}{h}$ pour $h=1$
- [x] $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$, si cette limite existe et est finie
- [ ] $f'(a)=\lim\limits_{h\to a}\dfrac{f(a+h)-f(a)}{h}$
- [ ] $f'(a)=f(a+1)-f(a)$

> On fait tendre $h$ vers $0$, et non vers $a$ : le point $a+h$ se rapproche alors de $a$.

## Question

Quelle est l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$ ?

- [ ] $y=f'(a)x+f(a)$
- [x] $y=f'(a)(x-a)+f(a)$
- [ ] $y=f(a)(x-a)+f'(a)$
- [ ] $y=f'(x)(x-a)$

> La tangente passe par $A(a\,;f(a))$ et a pour coefficient directeur $f'(a)$.

## Question

Quelle est l’équation de la tangente à la courbe de $f(x)=x^2$ au point d’abscisse $1$ ?

- [ ] $y=2x+1$
- [x] $y=2x-1$
- [ ] $y=x+1$
- [ ] $y=2x$

> $f(1)=1$ et $f'(1)=2$, donc $y=2(x-1)+1=2x-1$.

## Question

Quelle est la dérivée de $f(x)=4x^5-3x^2+7x-9$ ?

- [ ] $20x^4-6x+7-9$
- [x] $20x^4-6x+7$
- [ ] $4x^4-3x+7$
- [ ] $20x^5-6x^2+7x$

> On dérive terme à terme avec $(x^n)'=nx^{n-1}$ ; la constante $-9$ a pour dérivée $0$.

## Question

Quelle est la dérivée de $f(x)=\dfrac{1}{x}$ sur $\mathbb{R}^*$ ?

- [ ] $\dfrac{1}{x^2}$
- [x] $-\dfrac{1}{x^2}$
- [ ] $-\dfrac{1}{x}$
- [ ] $\ln x$

> En calculant la limite du taux d’accroissement, on trouve $f'(a)=-\dfrac{1}{a^2}$.

## Question

Quelle est la formule de la dérivée d’un produit ?

- [ ] $(uv)'=u'v'$
- [x] $(uv)'=u'v+uv'$
- [ ] $(uv)'=u'v-uv'$
- [ ] $(uv)'=\dfrac{u'}{v'}$

> La dérivée d’un produit n’est pas le produit des dérivées : il y a deux termes.

## Question

Quelle est la formule de la dérivée d’un quotient $\dfrac{u}{v}$ (avec $v\neq0$) ?

- [ ] $\dfrac{u'}{v'}$
- [ ] $\dfrac{uv'-u'v}{v^2}$
- [x] $\dfrac{u'v-uv'}{v^2}$
- [ ] $\dfrac{u'v-uv'}{v}$

> Attention à l’ordre au numérateur ($u'v$ en premier) et au carré du dénominateur.

## Question

Quelle est la dérivée de $f(x)=\dfrac{x+1}{x-2}$ sur $]2\,;+\infty[$ ?

- [ ] $\dfrac{3}{(x-2)^2}$
- [x] $\dfrac{-3}{(x-2)^2}$
- [ ] $\dfrac{2x-1}{(x-2)^2}$
- [ ] $1$

> $f'(x)=\dfrac{1\times(x-2)-(x+1)\times1}{(x-2)^2}=\dfrac{-3}{(x-2)^2}$.

## Question

Quelle affirmation est vraie ?

- [x] Si $f$ est dérivable en $a$, alors $f$ est continue en $a$
- [ ] Si $f$ est continue en $a$, alors $f$ est dérivable en $a$
- [ ] La fonction $x\mapsto|x|$ est dérivable en $0$
- [ ] Une fonction continue est toujours dérivable

> La dérivabilité entraîne la continuité, mais pas l’inverse : $|x|$ est continue en $0$ sans y être dérivable.

## Question

Pourquoi la fonction $x\mapsto|x|$ n’est-elle pas dérivable en $0$ ?

- [ ] Parce qu’elle n’est pas définie en $0$
- [x] Parce que le taux d’accroissement tend vers $-1$ à gauche et vers $1$ à droite
- [ ] Parce que $|0|=0$
- [ ] Parce qu’elle est paire

> $\dfrac{|h|}{h}$ vaut $1$ si $h>0$ et $-1$ si $h<0$ : il n’y a pas de limite unique quand $h\to0$.

## Question

Que signifie $f'(a)=0$ pour la courbe de $f$ ?

- [ ] La courbe passe par l’origine
- [x] La tangente au point d’abscisse $a$ est horizontale
- [ ] La fonction est nulle en $a$
- [ ] La tangente est verticale

> Le coefficient directeur de la tangente est nul : la tangente est parallèle à l’axe des abscisses.

## Question

Pour $f(x)=x^2$, que vaut le taux d’accroissement $\dfrac{f(3+h)-f(3)}{h}$ pour $h\neq0$ ?

- [ ] $6h$
- [x] $6+h$
- [ ] $9+h$
- [ ] $h^2$

> $(3+h)^2-9=6h+h^2=h(6+h)$, donc le quotient vaut $6+h$, qui tend vers $f'(3)=6$.

## Question

Pour $f(x)=2x^2+3x-1$, que vaut $f'(2)$ ?

- [ ] $13$
- [x] $11$
- [ ] $7$
- [ ] $4$

> $f'(x)=4x+3$, donc $f'(2)=8+3=11$.

## Question

Quelle est la dérivée de $f(x)=x^2(3x+1)$ ?

- [ ] $6x$
- [x] $9x^2+2x$
- [ ] $3x^2+2x$
- [ ] $2x\times3$

> Avec la formule du produit : $2x(3x+1)+x^2\times3=6x^2+2x+3x^2=9x^2+2x$.

## Question

Quelle est la dérivée de $f(x)=5$ ?

- [x] $0$
- [ ] $5$
- [ ] $5x$
- [ ] $1$

> La dérivée d’une fonction constante est nulle : sa courbe est une droite horizontale.

## Question

Pour $g(x)=\dfrac{2x+1}{x+1}$ sur $]-1\,;+\infty[$, que vaut $g'(0)$ ?

- [ ] $2$
- [ ] $0$
- [x] $1$
- [ ] $-1$

> $g'(x)=\dfrac{2(x+1)-(2x+1)}{(x+1)^2}=\dfrac{1}{(x+1)^2}$, donc $g'(0)=1$.
