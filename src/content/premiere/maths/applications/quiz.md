---
titre: Quiz — Applications
demo: false
---

## Question

Que vaut $f^{-1}(4)$ pour $f(x) = x^2$ définie sur $\mathbb{R}$ ?

- [ ] $2$
- [x] $\{-2\,;2\}$
- [ ] $\{4\}$
- [ ] $\varnothing$

> $f^{-1}(4)$ désigne l'ensemble des antécédents de $4$ : $x^2 = 4$ donne $x = -2$ ou $x = 2$. Donc $f^{-1}(4) = \{-2\,;2\}$ — c'est toujours un ensemble (et non une valeur unique, ce qui montrerait que $f$ n'est pas injective).

## Question

Que signifie « $f : E \to F$ est injective » ?

- [ ] Tout $y \in F$ a un antécédent
- [x] $f(x) = f(x')$ implique $x = x'$
- [ ] $f$ est bijective
- [ ] $f(E) = F$

> L'injection : deux éléments distincts ont des images distinctes, équivalemment chaque $y$ a **au plus** un antécédent. La surjection, c'est « au moins un » ; les deux ensemble donnent la bijection.

## Question

$f(x) = 3x + 2$ est-elle surjective de $\mathbb{R}$ vers $\mathbb{R}$ ?

- [ ] Non, car $f(0) = 2$ seulement
- [x] Oui, car $x = \dfrac{y - 2}{3}$ existe pour tout $y \in \mathbb{R}$
- [ ] Non, car elle n'est pas nulle
- [ ] Oui, car $f(1) = 5$

> Pour prouver la surjection, on prend $y$ **quelconque** et on trouve un antécédent : $3x + 2 = y \Rightarrow x = \dfrac{y-2}{3}$, toujours réel. Un seul exemple ($f(1) = 5$) ne suffit pas — il faut tout $y$.

## Question

Si $f(x) = x + 1$ et $g(x) = x^2$, que vaut $(g \circ f)(2)$ ?

- [ ] $5$ — valeur de $(f \circ g)(2)$
- [x] $9$
- [ ] $3$
- [ ] $4$

> $(g \circ f)(2) = g(f(2)) = g(3) = 3^2 = 9$ : on applique $f$ en premier, puis $g$. Attention : $(f \circ g)(2) = f(4) = 5$ est la valeur de l'autre composition — la composition n'est pas commutative.
