---
titre: Quiz — Exemple de deux fonctions réciproques : x² et √x
demo: false
---

## Question

Quelle est la réciproque de $f(x) = x^2$ définie sur $[0\,;+\infty[$ ?

- [ ] $f^{-1}(x) = \dfrac{1}{x^2}$
- [ ] $f^{-1}(x) = -\sqrt{x}$
- [x] $f^{-1}(x) = \sqrt{x}$
- [ ] $f^{-1}(x) = x^2$

> La réciproque n'est pas l'inverse multiplicatif : elle s'obtient en résolvant $y = x^2$ avec $x \geq 0$, ce qui donne $x = \sqrt{y}$. Donc $f^{-1}(x) = \sqrt{x}$ sur le domaine $[0\,;+\infty[$ (l'image de $f$).

## Question

Pourquoi la fonction $x \mapsto x^2$ définie sur $\mathbb{R}$ n'admet-elle pas de fonction réciproque ?

- [ ] Parce qu'elle n'est pas continue
- [x] Parce qu'elle n'est pas injective : $f(-2) = f(2) = 4$
- [ ] Parce que son image est vide
- [ ] Parce qu'elle n'est pas définie en $0$

> Pour admettre une réciproque, une fonction doit être bijective, en particulier injective : $f(x_1) = f(x_2)$ doit entraîner $x_1 = x_2$. Or sur $\mathbb{R}$, $(-2)^2 = 2^2 = 4$ : deux antécédents distincts pour la valeur $4$. En restreignant à $[0\,;+\infty[$, la fonction devient strictement croissante donc bijective.

## Question

Que vaut $\sqrt{(-3)^2}$ ?

- [ ] $-3$
- [x] $3$
- [ ] $9$
- [ ] $-9$

> $\sqrt{x^2} = |x|$ pour tout réel $x$ : la racine carrée désigne toujours la valeur positive. Ici $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$. C'est seulement pour $x \geq 0$ que $\sqrt{x^2} = x$.

## Question

Le point $A(2\,;4)$ appartient à la courbe de $f(x) = x^2$ (sur $[0\,;+\infty[$). À quel point symétrique de la courbe de $f^{-1}$ correspond-il ?

- [ ] $(-4\,;2)$
- [ ] $(2\,;-4)$
- [ ] $(4\,;-2)$
- [x] $(4\,;2)$

> Les courbes de $f$ et $f^{-1}$ sont symétriques par rapport à la droite $y = x$ : on échange abscisse et ordonnée, $(a\,;b)$ devient $(b\,;a)$. Donc $A(2\,;4)$ correspond à $B(4\,;2)$, ce qui vérifie $2 = \sqrt{4}$.
