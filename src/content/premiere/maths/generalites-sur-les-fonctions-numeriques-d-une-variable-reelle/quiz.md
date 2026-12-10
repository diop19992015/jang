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
