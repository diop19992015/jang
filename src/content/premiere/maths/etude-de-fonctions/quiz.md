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

## Question

La fonction $f(x) = x^2 + \cos x$ est…

- [ ] Impaire
- [x] Paire
- [ ] Ni paire ni impaire
- [ ] Périodique de période $\pi$

> $f(-x) = (-x)^2 + \cos(-x) = f(x)$.

## Question

La fonction $f(x) = x^3 - x$ est…

- [ ] Paire
- [x] Impaire
- [ ] Ni paire ni impaire
- [ ] Constante

> $f(-x) = -x^3 + x = -f(x)$.

## Question

Quelle symétrie possède la courbe de $f(x) = \dfrac{x}{x^2 + 1}$ ?

- [ ] Symétrie par rapport à l'axe des ordonnées
- [x] Symétrie par rapport à l'origine
- [ ] Symétrie par rapport à la droite $y = x$
- [ ] Aucune

> $f$ est impaire sur $\mathbb{R}$, ensemble symétrique.

## Question

Quelle est l'asymptote verticale de $f(x) = \dfrac{x + 2}{x - 3}$ ?

- [ ] $x = -2$
- [x] $x = 3$
- [ ] $y = 1$
- [ ] $y = 3$

> Le dénominateur s'annule en $3$, pas le numérateur.

## Question

Quelle est l'asymptote horizontale de $f(x) = \dfrac{4x^2 + 1}{2x^2 - 3}$ ?

- [ ] $y = 4$
- [x] $y = 2$
- [ ] $y = 0$
- [ ] $y = -\dfrac{1}{3}$

> Degrés égaux : rapport des coefficients dominants $\dfrac{4}{2}$.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{x + 1}{x^2 + 1}$ ?

- [ ] $1$
- [x] $0$
- [ ] $+\infty$
- [ ] $\dfrac{1}{2}$

> Le degré du numérateur est inférieur à celui du dénominateur.

## Question

Que vaut $\lim\limits_{x \to -\infty} (-2x^3 + x)$ ?

- [ ] $-\infty$
- [x] $+\infty$
- [ ] $0$
- [ ] $-2$

> Le terme dominant $-2x^3$ tend vers $+\infty$ quand $x \to -\infty$.

## Question

Comment montrer que la droite $x = 1$ est un axe de symétrie de la courbe de $f(x) = x^2 - 2x + 3$ ?

- [ ] En montrant que $f(1) = 0$
- [x] En montrant que $f(2 - x) = f(x)$ pour tout $x$
- [ ] En montrant que $f(-x) = f(x)$
- [ ] En montrant que $f(2 - x) = -f(x)$

> Formule avec $a = 1$ : $f(2a - x) = f(x)$.

## Question

Quel est le centre de symétrie de la courbe de $f(x) = 2 + \dfrac{1}{x - 1}$ ?

- [ ] $(0\,;\,0)$
- [x] $(1\,;\,2)$
- [ ] $(2\,;\,1)$
- [ ] $(-1\,;\,2)$

> C'est l'intersection des deux asymptotes $x = 1$ et $y = 2$.

## Question

Quel est l'ensemble de définition de $f(x) = \sqrt{4 - x^2}$ ?

- [ ] $]-2\,;\,2[$
- [x] $[-2\,;\,2]$
- [ ] $[0\,;\,2]$
- [ ] $\mathbb{R}$

> Il faut $4 - x^2 \geq 0$ ; les bornes sont incluses.

## Question

$f(x) = 2x + 1 + \dfrac{1}{x}$. Pour $x > 0$, où se trouve la courbe par rapport à l'asymptote $y = 2x + 1$ ?

- [ ] En dessous
- [x] Au-dessus
- [ ] Elle la coupe
- [ ] Elles sont confondues

> $f(x) - (2x + 1) = \dfrac{1}{x} > 0$ pour $x > 0$.

## Question

Quelle est la période de la fonction $x \mapsto \cos(2x)$ ?

- [ ] $2\pi$
- [x] $\pi$
- [ ] $\dfrac{\pi}{2}$
- [ ] $4\pi$

> $\cos(2(x + \pi)) = \cos(2x + 2\pi) = \cos(2x)$.
