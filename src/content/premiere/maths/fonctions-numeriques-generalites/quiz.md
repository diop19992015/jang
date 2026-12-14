---
titre: "Quiz — Fonctions numériques : généralités"
demo: false
---

## Question

Soit $f(x) = x^2 - 1$. Que vaut $f([-2\,;\,3])$, l’image directe de $[-2\,;\,3]$ ?

- [ ] $[4\,;\,9]$
- [x] $[-1\,;\,8]$
- [ ] $[-2\,;\,3]$
- [ ] $[0\,;\,8]$

> $f$ décroît sur $[-2\,;\,0]$ puis croît sur $[0\,;\,3]$ : les valeurs extrêmes sont $f(-2) = 3$, $f(3) = 8$ et le minimum $f(0) = -1$ est atteint dans l’intervalle. Donc $f([-2\,;\,3]) = [-1\,;\,8]$.

## Question

Soit $f(x) = x^2 - 1$. Que vaut $f^{-1}([0\,;\,3])$, l’image réciproque de $[0\,;\,3]$ ?

- [x] $[-2\,;\,-1] \cup [1\,;\,2]$
- [ ] $[1\,;\,2]$
- [ ] $[0\,;\,2]$
- [ ] $]-\infty\,;\,-1] \cup [1\,;\,+\infty[$

> $f^{-1}([0\,;\,3]) = \{x \mid 0 \leq x^2 - 1 \leq 3\} = \{x \mid 1 \leq x^2 \leq 4\}$, soit $1 \leq |x| \leq 2$, c’est-à-dire $[-2\,;\,-1] \cup [1\,;\,2]$.

## Question

Quelle est la période fondamentale de $g(x) = \cos(2x)$ ?

- [ ] $2\pi$
- [ ] $4\pi$
- [x] $\pi$
- [ ] $\dfrac{\pi}{2}$

> $\cos(2(x + \pi)) = \cos(2x + 2\pi) = \cos(2x)$ : la période est $\pi$. En général, si $T$ est la période de $\cos x$ alors $T/2$ est celle de $\cos(2x)$.

## Question

$f(x) = x^3 + x$ est définie sur $\mathbb{R}$. Que peut-on en dire ?

- [ ] $f$ est paire
- [ ] $f$ n’est ni paire ni impaire
- [ ] On ne peut pas conclure sans étudier les variations
- [x] $f$ est impaire

> Le domaine $\mathbb{R}$ est symétrique, et $f(-x) = (-x)^3 + (-x) = -(x^3 + x) = -f(x)$ : la fonction est impaire, sa courbe est symétrique par rapport à l’origine.

## Question

La fonction $f(x) = 3 + \sin x$ est-elle bornée ?

- [ ] Non, elle tend vers $+\infty$
- [x] Oui : $2 \leq f(x) \leq 4$
- [ ] Oui : $0 \leq f(x) \leq 3$
- [ ] Elle est seulement minorée

> $-1 \leq \sin x \leq 1$, on ajoute $3$.

## Question

Par quel nombre la fonction $f(x) = x^2 + 1$ est-elle minorée sur $\mathbb{R}$ ?

- [ ] $0$ seulement, pas mieux
- [x] $1$, qui est son minimum
- [ ] $2$
- [ ] Elle n'est pas minorée

> $x^2 \geq 0$, donc $f(x) \geq 1$, avec égalité en $0$.

## Question

Sur $]0\,;\,+\infty[$, la fonction $x \mapsto \dfrac{1}{x}$ est…

- [ ] Bornée
- [x] Minorée par $0$ mais pas majorée
- [ ] Majorée par $1$
- [ ] Ni minorée ni majorée

> Elle reste positive mais devient aussi grande qu'on veut près de $0$.

## Question

Quelle est la période de $x \mapsto \sin\!\left(\dfrac{x}{2}\right)$ ?

- [ ] $\pi$
- [x] $4\pi$
- [ ] $2\pi$
- [ ] $\dfrac{\pi}{2}$

> $\sin\!\left(\dfrac{x + 4\pi}{2}\right) = \sin\!\left(\dfrac{x}{2} + 2\pi\right)$.

## Question

$f(x) = x - 1$ et $g(x) = \sqrt{x}$. Quel est l'ensemble de définition de $g \circ f$ ?

- [ ] $[0\,;\,+\infty[$
- [x] $[1\,;\,+\infty[$
- [ ] $\mathbb{R}$
- [ ] $]1\,;\,+\infty[$

> Il faut $x - 1 \geq 0$.

## Question

$f(x) = 2x$ et $g(x) = x + 3$. Que vaut $(f \circ g)(x)$ ?

- [ ] $2x + 3$
- [x] $2x + 6$
- [ ] $2x^2 + 3$
- [ ] $x + 6$

> $f(g(x)) = 2(x + 3)$.

## Question

Comment obtient-on la courbe de $|f|$ à partir de celle de $f$ ?

- [ ] Par symétrie par rapport à l'axe des ordonnées
- [x] En repliant vers le haut les parties situées sous l'axe des abscisses
- [ ] Par translation vers le haut
- [ ] Elle est identique

> Là où $f \geq 0$, rien ne change.

## Question

La fonction $f(x) = |x| + x^2$ est…

- [ ] Impaire
- [x] Paire
- [ ] Ni paire ni impaire
- [ ] Périodique

> $f(-x) = |-x| + (-x)^2 = f(x)$.

## Question

$f$ est définie sur $[-1\,;\,2]$. Peut-elle être paire ?

- [ ] Oui, si $f(0) = 0$
- [x] Non, car son ensemble de définition n'est pas symétrique par rapport à $0$
- [ ] Oui, toujours
- [ ] Seulement si elle est impaire aussi

> Par exemple, $f(-2)$ n'existe pas alors que $f(2)$ existe.

## Question

Pour $f(x) = x^2 - 1$, quel est l'ensemble image $f([1\,;\,2])$ ?

- [ ] $[1\,;\,2]$
- [x] $[0\,;\,3]$
- [ ] $[0\,;\,4]$
- [ ] $[-1\,;\,3]$

> $f$ est croissante sur $[1\,;\,2]$ : $f(1) = 0$ et $f(2) = 3$.

## Question

Quel est le maximum de $f(x) = -x^2 + 4$ sur $\mathbb{R}$ ?

- [ ] $0$
- [x] $4$, atteint en $x = 0$
- [ ] Il n'y en a pas
- [ ] $-4$

> $-x^2 \leq 0$.

## Question

Que deviennent les zéros de $f$ sur la courbe de $\dfrac{1}{f}$ ?

- [ ] Des maximums
- [x] Des asymptotes verticales
- [ ] Des zéros aussi
- [ ] Des points d'inflexion

> $\dfrac{1}{f}$ n'est pas définie là où $f$ s'annule.
