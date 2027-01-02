---
titre: Quiz — Équations différentielles
demo: false
---

## Question

Quelle est la solution générale de $y' - 3y = 0$ ?

- [ ] $y = K e^{-3x}$
- [ ] $y = 3x + K$
- [x] $y = K e^{3x}$
- [ ] $y = K \cdot 3^x$

> L'équation s'écrit $y' = 3y$, soit $\dfrac{dy}{y} = 3\,dx$ d'où $\ln|y| = 3x + c$ et $y = K e^{3x}$. On peut aussi reconnaître la forme $y' + ay = 0$ avec $a = -3$ : $y = K e^{-ax} = K e^{3x}$.

## Question

Combien de constantes contient la solution générale d'une équation différentielle du second ordre ?

- [ ] Une seule
- [ ] Trois
- [ ] Autant que l'ordre moins un
- [x] Deux

> L'ordre est $2$ : la solution générale doit contenir **deux** constantes ($\alpha$ et $\beta$), déterminées par deux conditions initiales ($y(x_0)$ et $y'(x_0)$).

## Question

Quelle est la solution générale de $y'' + 4y' + 4y = 0$ ?

- [ ] $y = \alpha e^{2x} + \beta e^{-2x}$
- [ ] $y = \alpha \cos 2x + \beta \sin 2x$
- [ ] $y = (\alpha + \beta x) e^{2x}$
- [x] $y = (\alpha + \beta x) e^{-2x}$

> L'équation caractéristique est $r^2 + 4r + 4 = (r+2)^2 = 0$ : racine **double** $r = -2$. On a alors $y = (\alpha + \beta x) e^{-2x}$ — le facteur $x$ est indispensable.

## Question

Quelle est la solution générale de $y'' + y = 6$ ?

- [ ] $y = \alpha \cos x + \beta \sin x$
- [ ] $y = \alpha \cos x + \beta \sin x + 3$
- [x] $y = \alpha \cos x + \beta \sin x + 6$
- [ ] $y = 6\big(\alpha \cos x + \beta \sin x\big)$

> Homogène : $r^2 + 1 = 0$ donc $y_h = \alpha \cos x + \beta \sin x$. Second membre $6$ : on cherche une solution **constante** $y_p = c$ ; en substituant dans $y'' + y = 6$ : $0 + c = 6$, donc $c = 6$. Solution générale : $y = \alpha \cos x + \beta \sin x + 6$.

## Question

Quelle est la solution générale de $y' + 2x\,y = 0$ ?

- [ ] $y = K\,e^{-2x}$
- [x] $y = K\,e^{-x^2}$
- [ ] $y = K\,e^{x^2}$
- [ ] $y = K\,x^2$

> $A(x) = x^2$ est une primitive de $a(x) = 2x$.

## Question

Quelle est la solution générale de $y' - y = 2$ ?

- [ ] $y = K\,e^{-x} + 2$
- [x] $y = K\,e^{x} - 2$
- [ ] $y = K\,e^{x} + 2$
- [ ] $y = 2\,e^{x}$

> La constante $-2$ est solution particulière : $0 - (-2) = 2$.

## Question

Quelle solution de $y' + 3y = 0$ vérifie $y(0) = 2$ ?

- [ ] $y = 3e^{-2x}$
- [x] $y = 2e^{-3x}$
- [ ] $y = 2e^{3x}$
- [ ] $y = e^{-3x} + 1$

> $K = y(0) = 2$.

## Question

Quelle est la solution générale de $y'' - 5y' + 6y = 0$ ?

- [ ] $y = \alpha e^{-2x} + \beta e^{-3x}$
- [x] $y = \alpha e^{2x} + \beta e^{3x}$
- [ ] $y = (\alpha + \beta x)e^{5x}$
- [ ] $y = \alpha\cos 6x + \beta\sin 6x$

> $r^2 - 5r + 6 = (r - 2)(r - 3)$.

## Question

Quelle est la solution générale de $y'' + 2y' + 2y = 0$ ?

- [ ] $y = \alpha e^{x} + \beta e^{-2x}$
- [x] $y = e^{-x}(\alpha\cos x + \beta\sin x)$
- [ ] $y = e^{x}(\alpha\cos x + \beta\sin x)$
- [ ] $y = (\alpha + \beta x)e^{-x}$

> $\Delta = 4 - 8 = -4$ : racines $-1 \pm i$.

## Question

Quelle est une solution particulière de $y'' - y = e^{2x}$ ?

- [ ] $y_p = e^{2x}$
- [x] $y_p = \dfrac{1}{3}e^{2x}$
- [ ] $y_p = \dfrac{1}{2}e^{2x}$
- [ ] $y_p = x\,e^{2x}$

> $c = \dfrac{1}{2^2 - 1} = \dfrac{1}{3}$, car $2$ n'est pas racine de $r^2 - 1 = 0$.

## Question

Quelle solution de $y'' + 4y = 0$ vérifie $y(0) = 0$ et $y'(0) = 2$ ?

- [ ] $y = \cos 2x$
- [x] $y = \sin 2x$
- [ ] $y = 2\sin 2x$
- [ ] $y = 2x$

> $y = \alpha\cos 2x + \beta\sin 2x$ avec $\alpha = 0$ et $2\beta = 2$.

## Question

Quelles sont les racines de l'équation caractéristique de $y'' + 3y' - 4y = 0$ ?

- [ ] $-1$ et $4$
- [x] $1$ et $-4$
- [ ] $3$ et $-4$
- [ ] $2$ et $-2$

> $r^2 + 3r - 4 = (r - 1)(r + 4)$.

## Question

Quelles sont les solutions de $y'' = 0$ ?

- [ ] Les constantes seulement
- [x] Les fonctions affines $y = \alpha x + \beta$
- [ ] Les exponentielles
- [ ] Les fonctions sinusoïdales

> L'équation caractéristique $r^2 = 0$ a une racine double nulle.

## Question

La fonction $y = x\,e^{x}$ est-elle solution de $y'' - 2y' + y = 0$ ?

- [ ] Non
- [x] Oui, car $1$ est racine double de l'équation caractéristique
- [ ] Seulement si $x > 0$
- [ ] Seulement pour $x = 1$

> Avec $\Delta = 0$, les solutions sont $(\alpha + \beta x)e^{x}$.

## Question

Quelle est la période des solutions de $y'' + 9y = 0$ ?

- [ ] $\dfrac{2\pi}{9}$
- [x] $\dfrac{2\pi}{3}$
- [ ] $3\pi$
- [ ] $9$

> $\omega = 3$ et $T = 2\pi / \omega$.

## Question

Que donne la solution générale d'une équation avec second membre ?

- [ ] Seulement une solution particulière
- [x] La somme de la solution générale de l'équation homogène et d'une solution particulière
- [ ] Le produit des deux
- [ ] La dérivée de la solution homogène

> $y = y_h + y_p$.

## Question

Quelle est la solution de $y' + 2y = 6$ qui vérifie $y(0) = 1$ ?

- [ ] $y = e^{-2x} + 3$
- [x] $y = 3 - 2e^{-2x}$
- [ ] $y = 3 + 2e^{-2x}$
- [ ] $y = e^{-2x}$

> Solution générale $y = Ke^{-2x} + 3$ ; $y(0) = K + 3 = 1$ donne $K = -2$.

## Question

Quel est l'ordre de l'équation $y'' - 4y' + 4y = e^x$ et est-elle homogène ?

- [ ] Ordre $1$, homogène
- [ ] Ordre $2$, homogène
- [x] Ordre $2$, non homogène
- [ ] Ordre $3$, non homogène

> La dérivée de plus haut rang est $y''$, et le second membre $e^x$ n'est pas nul.

## Question

Quelle est une solution particulière de $y' + y = 5e^{2x}$ ?

- [ ] $y_p = 5e^{2x}$
- [x] $y_p = \dfrac53 e^{2x}$
- [ ] $y_p = \dfrac52 e^{2x}$
- [ ] $y_p = 5e^{-x}$

> Avec $y_p = ce^{2x}$ : $2ce^{2x} + ce^{2x} = 5e^{2x}$, donc $3c = 5$.

## Question

Quelle est la solution générale de $y'' - 2y' + 5y = 0$ ?

- [ ] $y = \alpha e^{x} + \beta e^{5x}$
- [x] $y = e^{x}(\alpha\cos 2x + \beta\sin 2x)$
- [ ] $y = e^{2x}(\alpha\cos x + \beta\sin x)$
- [ ] $y = (\alpha + \beta x)e^{x}$

> $\Delta = 4 - 20 = -16$ : racines $1 \pm 2i$, donc $\mu = 1$ et $\omega = 2$.
