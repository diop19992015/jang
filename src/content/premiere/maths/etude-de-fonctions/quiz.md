---
titre: Quiz — Étude de fonctions
demo: false
---

## Question

Quelles sont les asymptotes verticales de $f(x) = \dfrac{2x}{x^2 - 4}$ ?

- [x] $x = -2$ et $x = 2$
- [ ] $x = 0$ seulement
- [ ] Aucune, la fonction est un polynôme
- [ ] $x = 4$

> Le dénominateur $x^2 - 4 = (x - 2)(x + 2)$ s’annule en $2$ et $-2$, sans annuler le numérateur $2x$ en ces points (qui vaut $4$ et $-4$). Donc les deux racines simples sont des asymptotes verticales.

## Question

Quelle est l’asymptote oblique de $f(x) = \dfrac{x^2 + 3}{x + 1}$ ?

- [ ] $y = x + 1$
- [x] $y = x - 1$
- [ ] $y = 3$
- [ ] $y = x + 3$

> Division euclidienne : $x^2 + 3 = (x + 1)(x - 1) + 4$, donc $f(x) = x - 1 + \dfrac{4}{x + 1}$. Le quotient $x - 1$ est l’asymptote oblique, le reste tend vers $0$ aux infinis.

## Question

Que peut-on dire de $f(x) = \dfrac{x^3}{x^2 + 1}$ ?

- [ ] $f$ est paire
- [x] $f$ est impaire
- [ ] $f$ n’est ni paire ni impaire car son domaine n’est pas symétrique
- [ ] On ne peut pas conclure sans étudier les variations

> $D_f = \mathbb{R}$ est symétrique, et $f(-x) = \dfrac{(-x)^3}{(-x)^2 + 1} = -\dfrac{x^3}{x^2 + 1} = -f(x)$ : la fonction est impaire, sa courbe est symétrique par rapport à l’origine.

## Question

Quelle est l’asymptote horizontale de $f(x) = \dfrac{3x - 2}{5x + 4}$ ?

- [ ] $y = 5$
- [ ] $y = 0$
- [ ] Aucune : la fonction admet une asymptote oblique
- [x] $y = \dfrac{3}{5}$

> Les degrés du numérateur et du dénominateur sont égaux ($1$) : la limite aux infinis est le rapport des coefficients dominants, $\dfrac{3}{5}$. Donc $y = \dfrac{3}{5}$ est l’asymptote horizontale (il n’y a pas d’asymptote oblique).
