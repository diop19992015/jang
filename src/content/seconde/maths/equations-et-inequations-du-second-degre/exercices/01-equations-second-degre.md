---
titre: Résoudre une équation et étudier le signe d'un trinôme
difficulte: 1
type: entrainement
indices:
  - Calcule le discriminant avant toute chose.
  - Essaie la factorisation quand les nombres sont simples.
  - Pour l'inéquation, utilise le tableau de signes du trinôme.
---

## Énoncé

**1.** Résoudre sur $\mathbb{R}$ les équations suivantes :

a) $x^2-7x+12=0$

b) $2x^2-4x-6=0$

c) $x^2-6x+9=0$

**2.** Donner le sommet de la parabole d’équation $y=x^2-4x-5$ et dire si c’est un maximum ou un minimum.

**3.** Si $x_1$ et $x_2$ sont les racines de $3x^2-12x+5=0$, calculer sans résoudre l’équation :

a) $x_1+x_2$ ; b) $x_1x_2$ ; c) $x_1^2+x_2^2$.

**4.** Résoudre sur $\mathbb{R}$ l’inéquation $x^2-2x-8\leq0$.

## Solution

**1.** a) $\Delta=49-48=1>0$ :

$$
x_1=\frac{7-1}{2}=3, \qquad x_2=\frac{7+1}{2}=4.
$$

Autre méthode : $x^2-7x+12=(x-3)(x-4)$, donc $x=3$ ou $x=4$.

b) $\Delta=16+4\times2\times6=16+48=64$ :

$$
x=\frac{4\pm8}{4} \quad\text{soit}\quad x_1=\frac{4-8}{4}=-1, \quad x_2=\frac{4+8}{4}=3.
$$

c) $\Delta=36-36=0$ : une seule solution double :

$$
x_0=\frac{6}{2}=3.
$$

En effet $x^2-6x+9=(x-3)^2$.

**2.** $a=1$, $b=-4$, $c=-5$ :

$$
\Delta=16+20=36.
$$

Sommet : abscisse $-\dfrac{b}{2a}=\dfrac{4}{2}=2$, ordonnée $-\dfrac{\Delta}{4a}=-\dfrac{36}{4}=-9$.

Le sommet est $S(2\,;-9)$. Comme $a=1>0$, la parabole est tournée vers le haut : $S$ est un **minimum** (et $-9$ est la plus petite valeur de la fonction).

**3.** Pour $3x^2-12x+5=0$, on a $a=3$, $b=-12$, $c=5$ :

a) $x_1+x_2=-\dfrac{b}{a}=\dfrac{12}{3}=4$

b) $x_1x_2=\dfrac{c}{a}=\dfrac{5}{3}$

c) $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=16-\dfrac{10}{3}=\dfrac{48-10}{3}=\dfrac{38}{3}$

**4.** $x^2-2x-8=0$ : $\Delta=4+32=36$, racines :

$$
x_1=\frac{2-6}{2}=-2, \qquad x_2=\frac{2+6}{2}=4.
$$

Le trinôme se factorise $(x+2)(x-4)$. Comme $a=1>0$, il est négatif ou nul **entre** les racines :

Tableau de signes :

| $x$ | $-\infty$ |  | $-2$ |  | $4$ |  | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x+2$ |  | $-$ | $0$ | $+$ |  | $+$ |  |
| $x-4$ |  | $-$ |  | $-$ | $0$ | $+$ |  |
| $x^2-2x-8$ |  | $+$ | $0$ | $-$ | $0$ | $+$ |  |

La solution de $x^2-2x-8\leq0$ est l’intervalle **fermé** $[-2\,;4]$ (le signe $\leq$ inclut les racines).
