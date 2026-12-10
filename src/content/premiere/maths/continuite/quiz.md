---
titre: Quiz — Continuité
demo: false
---

## Question

Que faut-il vérifier pour affirmer que $f$ est continue en $a$ ?

- [x] Que $\lim\limits_{x \to a} f(x) = f(a)$
- [ ] Que $f(a)$ existe seulement
- [ ] Que la limite en $a$ existe seulement
- [ ] Que $f$ est dérivable en $a$

> La continuité en $a$ exige les trois conditions : $f(a)$ défini, $\lim\limits_{x \to a} f(x)$ existe, et cette limite vaut $f(a)$. C'est exactement l'égalité $\lim\limits_{x \to a} f(x) = f(a)$ qui résume tout.

## Question

La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ est-elle continue en $x = 2$ ?

- [ ] Oui, car $\lim\limits_{x \to 2} f(x) = 4$
- [ ] Oui, car la fonction est un quotient de polynômes
- [x] Non, car $f(2)$ n'est pas définie
- [ ] Non, car la limite n'existe pas

> La limite existe ($= 4$ après simplification), mais $f(2)$ n'est pas définie : la troisième condition échoue, donc pas de continuité en $2$. C'est un trou ; on pourrait prolonger par continuité en posant $f(2) = 4$.

## Question

Quel énoncé est correct pour le théorème des valeurs intermédiaires ?

- [x] Si $f$ est continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$, il existe $c \in [a\,;b]$ tel que $f(c) = k$
- [ ] Toute fonction continue admet un zéro
- [ ] Si $f$ est continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$, il existe $c$ tel que $f(c) = k$
- [ ] Le TVI garantit l'unicité de la racine

> Le TVI exige la continuité sur **tout** $[a\,;b]$ et donne **au moins un** $c$ **dans cet intervalle** — la mention $c \in [a\,;b]$ est indispensable. Il ne garantit ni l'existence hors de l'intervalle, ni l'unicité (il faut la monotonie pour cela).

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{\sin 3x}{x}$ et quel prolongement rendre la fonction continue en $0$ ?

- [x] $3$ ; poser $f(0) = 3$
- [ ] $0$ ; poser $f(0) = 0$
- [ ] $1$ ; poser $f(0) = 1$
- [ ] La limite n'existe pas

> En $0$, $\sin 3x \sim 3x$, donc $\dfrac{\sin 3x}{x} \sim \dfrac{3x}{x} = 3$. En définissant $f(0) = 3$, on a $\lim\limits_{x \to 0} f(x) = f(0)$ : la fonction prolongée est continue en $0$.
