---
titre: Quiz — Généralités sur les fonctions
demo: false
---

## Question

La fonction $f(x) = x^2 + 3$ est-elle paire ou impaire ?

- [ ] Impaire, car $f(-x) = -x^2 - 3$
- [ ] Ni paire ni impaire
- [x] Paire, car $f(-x) = (-x)^2 + 3 = x^2 + 3 = f(x)$
- [ ] Paire seulement si $x \geq 0$

> Le domaine $\mathbb{R}$ est symétrique, et $f(-x) = (-x)^2 + 3 = x^2 + 3 = f(x)$ : c'est la définition d'une fonction **paire** (symétrie par rapport à l'axe des ordonnées).

## Question

Quelle est la période de $f(x) = \cos(2x)$ ?

- [x] $\pi$
- [ ] $2\pi$
- [ ] $4$
- [ ] $1$

> Il faut $f(x + T) = f(x)$ : $\cos(2(x + T)) = \cos(2x + 2T) = \cos(2x)$ dès que $2T = 2\pi$, donc $T = \pi$. En général, la période de $\cos(ax)$ vaut $\dfrac{2\pi}{|a|}$.

## Question

Si $g$ est croissante et $f$ est décroissante sur l'image de $g$, quelle est la nature de $f \circ g$ ?

- [ ] Croissante
- [ ] Constante
- [x] Décroissante
- [ ] Ni l'un ni l'autre

> Règle des signes : $+$ (pour $g$) $\times$ $-$ (pour $f$) $= -$ : $f \circ g$ est **décroissante**. C'est la case « croissante / décroissante → décroissante » du tableau.

## Question

Pourquoi $\sqrt{x}$ n'a-t-elle pas de parité ?

- [ ] Parce qu'elle est toujours positive
- [ ] Parce que $\sqrt{-x}$ n'existe pas pour $x > 0$… les deux réponses se recoupent
- [x] Parce que son domaine $[0\,;+\infty[$ n'est pas symétrique par rapport à $0$
- [ ] Parce que $\sqrt{x}$ est impaire

> La parité suppose que le domaine soit **symétrique** : or $[0\,;+\infty[$ ne contient pas $-x$ quand $x > 0$. On ne peut même pas comparer $f(-x)$ et $f(x)$ en tout point — la notion n'a pas de sens ici.

## Question

Que vaut $\sqrt{(-5)^2}$ ?

- [ ] $-5$
- [x] $5$
- [ ] $25$
- [ ] Ce n'est pas défini

> $\sqrt{x^2} = |x|$.

## Question

Quel est l'ensemble de définition de $f(x) = \dfrac{1}{x - 2}$ ?

- [ ] $\mathbb{R}$
- [x] $\mathbb{R} \setminus \{2\}$
- [ ] $]2\,;\,+\infty[$
- [ ] $\mathbb{R} \setminus \{0\}$

> Le dénominateur ne doit pas s'annuler.

## Question

Quel est l'ensemble de définition de $f(x) = \sqrt{x - 1}$ ?

- [ ] $]1\,;\,+\infty[$
- [x] $[1\,;\,+\infty[$
- [ ] $[0\,;\,+\infty[$
- [ ] $\mathbb{R}$

> Il faut $x - 1 \geq 0$.

## Question

La fonction $f(x) = \dfrac{1}{x}$ est…

- [ ] Paire
- [x] Impaire
- [ ] Ni paire ni impaire
- [ ] Périodique

> $\mathbb{R}^*$ est symétrique et $f(-x) = -f(x)$.

## Question

La fonction $f(x) = x^2 + x$ est…

- [ ] Paire
- [x] Ni paire ni impaire
- [ ] Impaire
- [ ] Paire et impaire

> $f(1) = 2$ et $f(-1) = 0$ : ni égaux ni opposés.

## Question

$g$ est décroissante sur $I$ et $f$ est décroissante sur $g(I)$. Comment est $f \circ g$ sur $I$ ?

- [ ] Décroissante
- [x] Croissante
- [ ] Constante
- [ ] On ne peut rien dire

> Deux décroissances se compensent.

## Question

Quelle est la période de $f(x) = \sin(3x)$ ?

- [ ] $3\pi$
- [x] $\dfrac{2\pi}{3}$
- [ ] $6\pi$
- [ ] $\dfrac{\pi}{3}$

> La période de $\sin(ax)$ est $\dfrac{2\pi}{|a|}$.

## Question

$f$ a pour période $T$. Le nombre $2T$ est-il aussi une période ?

- [ ] Non
- [x] Oui
- [ ] Seulement si $f$ est paire
- [ ] Seulement si $T = \pi$

> $f(x + 2T) = f((x + T) + T) = f(x + T) = f(x)$.

## Question

Que signifie « $f$ est croissante sur $I$ » ?

- [ ] Pour tous $a < b$ de $I$, $f(a) \geq f(b)$
- [x] Pour tous $a < b$ de $I$, $f(a) \leq f(b)$
- [ ] $f(x) \geq 0$ sur $I$
- [ ] $f$ est positive en un point

> Les images sont rangées dans le même ordre que les antécédents.

## Question

Pour $x < 2$, à quoi est égal $|x - 2|$ ?

- [ ] $x - 2$
- [x] $2 - x$
- [ ] $x + 2$
- [ ] $-x - 2$

> $x - 2 < 0$, donc $|x - 2| = -(x - 2)$.

## Question

Quelles sont les solutions de $|x - 1| = 3$ ?

- [ ] $x = 4$ seulement
- [x] $x = 4$ ou $x = -2$
- [ ] $x = -4$ ou $x = 2$
- [ ] Aucune

> $x - 1 = 3$ ou $x - 1 = -3$.

## Question

Quel est l'ensemble des solutions de $|x| < 2$ ?

- [ ] $]-\infty\,;\,2[$
- [x] $]-2\,;\,2[$
- [ ] $[-2\,;\,2]$
- [ ] $]2\,;\,+\infty[$

> La distance de $x$ à $0$ est inférieure à $2$.
