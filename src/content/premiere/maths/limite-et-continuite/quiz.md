---
titre: Quiz — Limites et continuité
demo: false
---

## Question

Que vaut $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ ?

- [ ] $0$, car le numérateur s’annule
- [ ] $+\infty$
- [x] $6$, car après factorisation le quotient vaut $x + 3$
- [ ] La limite n’existe pas

> $\dfrac{x^2 - 9}{x - 3} = \dfrac{(x-3)(x+3)}{x-3} = x + 3$ pour $x \neq 3$. Puisque $x \to 3$ implique $x \neq 3$, on peut simplifier : la limite vaut $3 + 3 = 6$.

## Question

$\lim_{x \to 0^+} \dfrac{1}{x}$ et $\lim_{x \to 0^-} \dfrac{1}{x}$ valent :

- [x] $+\infty$ à droite et $-\infty$ à gauche
- [ ] $-\infty$ à droite et $+\infty$ à gauche
- [ ] $+\infty$ des deux côtés
- [ ] $0$ des deux côtés

> Pour $x > 0$ petit, $\dfrac{1}{x}$ devient un très grand nombre positif : $+\infty$. Pour $x < 0$ petit, $\dfrac{1}{x}$ est un très grand nombre négatif : $-\infty$. Les limites latérales diffèrent, donc $\lim_{x \to 0} \dfrac{1}{x}$ n’existe pas.

## Question

La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ peut-elle être prolongée par continuité en $x = 2$ ?

- [ ] Non, car sa limite en $2$ n’existe pas
- [ ] Oui, en posant $f(2) = 0$
- [ ] Non, car $f$ est un polynôme
- [x] Oui, en posant $f(2) = 4$

> Pour $x \neq 2$, $f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2$, donc $\lim_{x \to 2} f(x) = 4$. En définissant $f(2) := 4$, la fonction devient continue en $2$.

## Question

$f$ est continue sur $[1\,;\,4]$, avec $f(1) = -2$ et $f(4) = 5$. Que garantit le théorème des valeurs intermédiaires ?

- [ ] Que $f$ est nulle en un point exactement
- [ ] Que $f$ est strictement croissante sur $[1\,;\,4]$
- [ ] Que $f$ ne s’annule jamais entre $1$ et $4$
- [x] Qu’il existe $c \in \,]1\,;\,4[$ tel que $f(c) = 0$

> $f(1) = -2 < 0$ et $f(4) = 5 > 0$ ont des signes contraires, et $f$ est continue : le TVI garantit l’existence d’un $c \in \,]1\,;\,4[$ tel que $f(c) = 0$. Il ne garantit ni l’unicité ni la monotonie.
