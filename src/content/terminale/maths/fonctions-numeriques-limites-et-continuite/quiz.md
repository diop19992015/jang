---
titre: "Quiz — Fonctions numériques : limites et continuité"
demo: false
---

## Question

Quelle est la valeur de $\lim\limits_{x \to 3} \dfrac{x^2-9}{x-3}$ ?

- [ ] La limite n'existe pas
- [ ] $0$
- [x] $6$
- [ ] $3$

> On factorise : $x^2-9 = (x-3)(x+3)$. Pour $x \neq 3$, on simplifie et il reste $x+3$, qui tend vers $6$ quand $x \to 3$. La forme était $\dfrac{0}{0}$ : il fallait factoriser avant de conclure.

## Question

La fonction $f(x) = \dfrac{2x^2+1}{x-1}$ admet quelle asymptote verticale ?

- [ ] $x = -1$
- [x] $x = 1$
- [ ] $y = 1$
- [ ] $y = 2x+2$

> Le dénominateur s'annule en $x = 1$ et $|f(x)| \to +\infty$ quand $x \to 1$ : l'asymptote verticale est la droite $x = 1$. La droite $y = 2x+2$ est l'asymptote **oblique**, et $y = 1$ serait une asymptote horizontale inexistante ici.

## Question

Si $\lim\limits_{x \to 0} f(x) = 1$ et $g(u) = \ln u$, que vaut $\lim\limits_{x \to 0} g\big(f(x)\big)$ ?

- [ ] $1$
- [x] $0$
- [ ] $e$
- [ ] La limite n'existe pas

> Le logarithme est continu en $1$ : par composition des limites, $\lim\limits_{x \to 0} \ln\big(f(x)\big) = \ln\big(\lim\limits_{x \to 0} f(x)\big) = \ln 1 = 0$.

## Question

Pour montrer que l'équation $x^3 + x - 1 = 0$ admet une solution dans $[0\,;\,1]$, quel argument est indispensable ?

- [ ] Calculer $f(0)$ et $f(1)$ seulement
- [ ] Montrer que $f$ est dérivable
- [ ] Calculer $f'(x)$ et résoudre $f'(x) = 0$
- [x] Utiliser le théorème des valeurs intermédiaires avec la continuité de $f$ sur $[0\,;\,1]$

> $f(0) = -1$ et $f(1) = 1$ ont des signes contraires, mais cela ne suffit pas : il faut la **continuité** de $f$ (polynôme, donc continue) et le TVI pour conclure à l'existence. La dérivée sert ensuite à l'unicité ($f' > 0$).

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{2x^2 + 1}{x^2 - 3}$ ?

- [ ] $0$
- [x] $2$
- [ ] $+\infty$
- [ ] $-\dfrac{1}{3}$

> En $+\infty$, on garde les termes de plus haut degré : $\dfrac{2x^2}{x^2}$.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{x + 1}{x^2}$ ?

- [x] $0$
- [ ] $1$
- [ ] $+\infty$
- [ ] Elle n'existe pas

> Le degré du dénominateur est plus grand.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{\sqrt{x + 1} - 1}{x}$ ?

- [ ] $0$
- [x] $\dfrac{1}{2}$
- [ ] $1$
- [ ] $+\infty$

> On multiplie par le conjugué : $\dfrac{x}{x(\sqrt{x + 1} + 1)} = \dfrac{1}{\sqrt{x + 1} + 1}$.

## Question

Quelle asymptote horizontale admet la courbe de $f(x) = \dfrac{3x - 1}{x + 2}$ ?

- [ ] $y = -\dfrac{1}{2}$
- [x] $y = 3$
- [ ] $y = 0$
- [ ] $x = -2$

> $x = -2$ est, elle, une asymptote verticale.

## Question

Quelle asymptote oblique admet la courbe de $f(x) = \dfrac{x^2 + 1}{x}$ ?

- [ ] $y = 1$
- [x] $y = x$
- [ ] $y = x + 1$
- [ ] $y = 2x$

> $f(x) - x = \dfrac{1}{x} \to 0$.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{\sin x}{x}$ ?

- [x] $0$
- [ ] $1$
- [ ] $+\infty$
- [ ] Elle n'existe pas

> $-\dfrac{1}{x} \leq \dfrac{\sin x}{x} \leq \dfrac{1}{x}$ : on applique le théorème des gendarmes.

## Question

Pourquoi l'équation $x^3 + x - 1 = 0$ a-t-elle une seule solution dans $[0\,;\,1]$ ?

- [ ] Parce que $f(0) = f(1)$
- [x] Parce que $f$ est continue, strictement croissante, et que $f(0) < 0 < f(1)$
- [ ] Parce que c'est un polynôme de degré 3
- [ ] Parce que $f(1) = 1$

> La stricte monotonie garantit l'unicité.

## Question

Quelle valeur de $a$ rend continue en $1$ la fonction définie par $f(x) = x^2$ si $x \leq 1$ et $f(x) = ax + 1$ si $x > 1$ ?

- [ ] $a = 1$
- [x] $a = 0$
- [ ] $a = 2$
- [ ] $a = -1$

> Il faut $a \times 1 + 1 = 1^2$.

## Question

Lequel de ces cas est une forme indéterminée ?

- [ ] $+\infty + (+\infty)$
- [x] $+\infty - (+\infty)$
- [ ] $2 \times (+\infty)$
- [ ] $\dfrac{1}{+\infty}$

> Les autres formes indéterminées sont $0 \times \infty$, $\dfrac{\infty}{\infty}$ et $\dfrac{0}{0}$.

## Question

Que vaut $\lim\limits_{x \to +\infty} (x^2 - x)$ ?

- [ ] $0$
- [x] $+\infty$
- [ ] $-\infty$
- [ ] $1$

> On factorise : $x^2\left(1 - \dfrac{1}{x}\right)$.

## Question

Que vaut $\lim\limits_{x \to 0^{-}} \dfrac{1}{x}$ ?

- [ ] $+\infty$
- [x] $-\infty$
- [ ] $0$
- [ ] $1$

> $\dfrac{1}{x}$ est négatif pour $x < 0$.

## Question

La fonction partie entière $x \mapsto E(x)$ est-elle continue en $1$ ?

- [ ] Oui
- [x] Non : sa limite à gauche en $1$ vaut $0$ alors que $E(1) = 1$
- [ ] Oui, car elle est croissante
- [ ] Elle n'est pas définie en $1$

> Elle est discontinue en chaque entier.

## Question

Que vaut $\lim\limits_{x \to -\infty} (-2x^3 + x + 5)$ ?

- [ ] $-\infty$
- [x] $+\infty$
- [ ] $5$
- [ ] $0$

> En $-\infty$, un polynôme a la limite de son terme de plus haut degré : $-2x^3 \to +\infty$ car $x^3 \to -\infty$.

## Question

Que vaut $\lim\limits_{x \to +\infty} e^{-x^2}$ ?

- [ ] $1$
- [x] $0$
- [ ] $+\infty$
- [ ] Elle n'existe pas

> On pose $X = -x^2$, qui tend vers $-\infty$, et $\lim\limits_{X \to -\infty} e^X = 0$ : par composition, la limite vaut $0$.

## Question

Soit $f$ continue et strictement croissante sur $[0\,;\,4]$ avec $f(0) = -3$ et $f(4) = 5$. Combien de solutions l'équation $f(x) = 2$ a-t-elle dans $[0\,;\,4]$ ?

- [ ] Aucune
- [x] Exactement une
- [ ] Au moins deux
- [ ] On ne peut pas savoir

> Théorème de la bijection : $f$ est une bijection de $[0\,;\,4]$ sur $[-3\,;\,5]$, et $2 \in [-3\,;\,5]$.

## Question

La fonction $f(x) = \dfrac{x^2 - 1}{x - 1}$ n'est pas définie en $1$. Par quelle valeur la prolonger par continuité en $1$ ?

- [ ] $0$
- [ ] $1$
- [x] $2$
- [ ] On ne peut pas la prolonger

> Pour $x \neq 1$, $f(x) = x + 1$, qui tend vers $2$ : on pose $f(1) = 2$.
