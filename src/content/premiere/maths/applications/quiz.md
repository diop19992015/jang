---
titre: Quiz — Applications
demo: false
---

## Question

Que vaut $f^{-1}(4)$ pour $f(x) = x^2$ définie sur $\mathbb{R}$ ?

- [ ] $2$
- [ ] $\{4\}$
- [x] $\{-2\,;2\}$
- [ ] $\varnothing$

> $f^{-1}(4)$ désigne l'ensemble des antécédents de $4$ : $x^2 = 4$ donne $x = -2$ ou $x = 2$. Donc $f^{-1}(4) = \{-2\,;2\}$ — c'est toujours un ensemble (et non une valeur unique, ce qui montrerait que $f$ n'est pas injective).

## Question

Que signifie « $f : E \to F$ est injective » ?

- [x] $f(x) = f(x')$ implique $x = x'$
- [ ] Tout $y \in F$ a un antécédent
- [ ] $f$ est bijective
- [ ] $f(E) = F$

> L'injection : deux éléments distincts ont des images distinctes, équivalemment chaque $y$ a **au plus** un antécédent. La surjection, c'est « au moins un » ; les deux ensemble donnent la bijection.

## Question

$f(x) = 3x + 2$ est-elle surjective de $\mathbb{R}$ vers $\mathbb{R}$ ?

- [x] Oui, car $x = \dfrac{y - 2}{3}$ existe pour tout $y \in \mathbb{R}$
- [ ] Non, car $f(0) = 2$ seulement
- [ ] Non, car elle n'est pas nulle
- [ ] Oui, car $f(1) = 5$

> Pour prouver la surjection, on prend $y$ **quelconque** et on trouve un antécédent : $3x + 2 = y \Rightarrow x = \dfrac{y-2}{3}$, toujours réel. Un seul exemple ($f(1) = 5$) ne suffit pas — il faut tout $y$.

## Question

Si $f(x) = x + 1$ et $g(x) = x^2$, que vaut $(g \circ f)(2)$ ?

- [ ] $5$ — valeur de $(f \circ g)(2)$
- [ ] $3$
- [ ] $4$
- [x] $9$

> $(g \circ f)(2) = g(f(2)) = g(3) = 3^2 = 9$ : on applique $f$ en premier, puis $g$. Attention : $(f \circ g)(2) = f(4) = 5$ est la valeur de l'autre composition — la composition n'est pas commutative.

## Question

L'application $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$, est-elle injective ?

- [ ] Oui
- [x] Non, car $f(-1) = f(1)$
- [ ] Oui, car elle est définie partout
- [ ] Non, car $f(0) = 0$

> Deux éléments différents ont la même image.

## Question

L'application $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$, est-elle surjective ?

- [ ] Oui
- [x] Non, car $-1$ n'a pas d'antécédent
- [ ] Oui, car tout réel a un carré
- [ ] Non, car $0$ n'a pas d'antécédent

> Un carré n'est jamais négatif.

## Question

L'application $f : [0\,;+\infty[ \to [0\,;+\infty[$, $f(x) = x^2$, est…

- [ ] Injective seulement
- [x] Bijective
- [ ] Surjective seulement
- [ ] Ni injective ni surjective

> Sa réciproque est la fonction racine carrée.

## Question

Quelle est la réciproque de $f(x) = 2x - 3$ ?

- [ ] $f^{-1}(x) = \dfrac{1}{2x - 3}$
- [x] $f^{-1}(x) = \dfrac{x + 3}{2}$
- [ ] $f^{-1}(x) = 2x + 3$
- [ ] $f^{-1}(x) = \dfrac{x - 3}{2}$

> $y = 2x - 3 \iff x = \dfrac{y + 3}{2}$.

## Question

Pour $f(x) = 2x + 1$, quel est l'ensemble image $f([0\,;2])$ ?

- [ ] $[0\,;2]$
- [x] $[1\,;5]$
- [ ] $[1\,;4]$
- [ ] $[0\,;5]$

> $f$ est croissante : $f(0) = 1$ et $f(2) = 5$.

## Question

$f(x) = x + 1$ et $g(x) = x^2$. Que vaut $(f \circ g)(x)$ ?

- [ ] $(x + 1)^2$
- [x] $x^2 + 1$
- [ ] $x^2 + x$
- [ ] $2x + 1$

> On applique $g$ d'abord, puis $f$.

## Question

En général, $f \circ g$ et $g \circ f$ sont-elles égales ?

- [ ] Oui, toujours
- [x] Non, pas en général
- [ ] Oui, si $f$ est injective
- [ ] Jamais

> Avec $f(x) = x + 1$ et $g(x) = x^2$ : $x^2 + 1 \neq (x+1)^2$.

## Question

$f$ est une bijection de $E$ vers $F$. Que vaut $f^{-1}(f(x))$ pour $x \in E$ ?

- [ ] $f(x)$
- [x] $x$
- [ ] $0$
- [ ] $\dfrac{1}{f(x)}$

> $f^{-1}$ « défait » ce que fait $f$.

## Question

Quelle est la réciproque de $f : \mathbb{R}^* \to \mathbb{R}^*$, $f(x) = \dfrac{1}{x}$ ?

- [ ] $f^{-1}(x) = x$
- [x] $f$ elle-même
- [ ] $f^{-1}(x) = -x$
- [ ] Elle n'en a pas

> $f(f(x)) = x$ : $f$ est sa propre réciproque.

## Question

Pour $f(x) = x^2$ définie sur $\mathbb{R}$, quelle est l'image réciproque $f^{-1}([0\,;4])$ ?

- [ ] $[0\,;2]$
- [x] $[-2\,;2]$
- [ ] $[0\,;16]$
- [ ] $\{-2\,;2\}$

> Ce sont tous les $x$ tels que $0 \leq x^2 \leq 4$.

## Question

Il existe une bijection entre deux ensembles finis $E$ et $F$. Que peut-on dire de leurs nombres d'éléments ?

- [ ] $E$ a plus d'éléments que $F$
- [x] Ils ont le même nombre d'éléments
- [ ] $F$ a plus d'éléments que $E$
- [ ] On ne peut rien dire

> Chaque élément de $F$ a exactement un antécédent.

## Question

L'application $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^3$, est-elle injective ?

- [ ] Non, car $f(-1) = f(1)$
- [x] Oui, car $x^3 = x'^3 \Rightarrow x = x'$
- [ ] Non, car $f(0) = 0$
- [ ] Seulement sur $[0\,;+\infty[$

> La fonction cube est strictement croissante sur $\mathbb{R}$.
