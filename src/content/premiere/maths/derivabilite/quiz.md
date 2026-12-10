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
