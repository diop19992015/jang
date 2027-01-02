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

## Question

Pour $f(x)=x^2$ sur $[0\,;+\infty[$, que vaut $f^{-1}(9)$ ?

- [ ] $81$
- [ ] $-3$
- [x] $3$
- [ ] $\dfrac{1}{81}$

> On cherche $x\geq0$ tel que $x^2=9$ : $x=3$. La solution $-3$ est exclue, car elle n’est pas dans le domaine de $f$.

## Question

Que désigne la notation $f^{-1}$ ?

- [ ] La fonction $x\mapsto\dfrac{1}{f(x)}$
- [x] La fonction réciproque de $f$
- [ ] La dérivée de $f$
- [ ] La fonction $x\mapsto-f(x)$

> Le « $-1$ » n’est pas une puissance : $f^{-1}(y)=x$ signifie $f(x)=y$.

## Question

Par rapport à quelle droite les courbes de $f$ et de $f^{-1}$ sont-elles symétriques ?

- [ ] L’axe des abscisses
- [ ] L’axe des ordonnées
- [x] La droite d’équation $y=x$
- [ ] La droite d’équation $y=-x$

> Le point $(a\,;b)$ de la courbe de $f$ correspond au point $(b\,;a)$ de celle de $f^{-1}$ : ces points sont symétriques par rapport à $y=x$.

## Question

Quel est le domaine de définition de $f^{-1}$ ?

- [ ] Le domaine de $f$
- [x] L’image de $f$
- [ ] Toujours $\mathbb{R}$
- [ ] L’ensemble des réels positifs

> Les rôles s’échangent : $\text{Dom}(f^{-1})=\text{Im}(f)$ et $\text{Im}(f^{-1})=\text{Dom}(f)$.

## Question

Si $f$ est strictement croissante et admet une réciproque, alors $f^{-1}$ est :

- [x] strictement croissante
- [ ] strictement décroissante
- [ ] constante
- [ ] on ne peut rien dire

> $f$ et $f^{-1}$ ont toujours le même sens de variation.

## Question

Que vaut $\sqrt{x^2}$ pour un réel $x$ quelconque ?

- [ ] $x$
- [ ] $-x$
- [x] $|x|$
- [ ] $x^4$

> Une racine carrée est positive ou nulle : $\sqrt{x^2}=|x|$. On n’a $\sqrt{x^2}=x$ que si $x\geq0$.

## Question

Quelle est la réciproque de $h(x)=x^2$ définie sur $]-\infty\,;0]$ ?

- [ ] $x\mapsto\sqrt{x}$
- [x] $x\mapsto-\sqrt{x}$ sur $[0\,;+\infty[$
- [ ] $x\mapsto\dfrac{1}{x^2}$
- [ ] Elle n’a pas de réciproque

> Sur $]-\infty\,;0]$, $h$ est strictement décroissante. $y=x^2$ avec $x\leq0$ donne $x=-\sqrt{y}$.

## Question

Pour quelles valeurs de $x\geq0$ a-t-on $x^2=\sqrt{x}$ ?

- [ ] Uniquement $x=1$
- [x] $x=0$ et $x=1$
- [ ] Uniquement $x=0$
- [ ] Aucune

> En élevant au carré (membres positifs) : $x^4=x$, soit $x(x^3-1)=0$, donc $x=0$ ou $x=1$.

## Question

Pour $x\in\,]0\,;1[$, quelle inégalité est vraie ?

- [ ] $\sqrt{x}<x<x^2$
- [x] $x^2<x<\sqrt{x}$
- [ ] $x<x^2<\sqrt{x}$
- [ ] $x^2=x=\sqrt{x}$

> Par exemple, pour $x=0{,}25$ : $x^2=0{,}0625$ et $\sqrt{x}=0{,}5$.

## Question

Pour $x>1$, quelle inégalité est vraie ?

- [x] $\sqrt{x}<x<x^2$
- [ ] $x^2<x<\sqrt{x}$
- [ ] $x<\sqrt{x}<x^2$
- [ ] $\sqrt{x}=x$

> Par exemple, pour $x=4$ : $\sqrt{4}=2<4<16$.

## Question

Quelle condition suffit pour qu’une fonction continue sur un intervalle admette une réciproque ?

- [ ] Être positive
- [x] Être strictement monotone sur cet intervalle
- [ ] Être paire
- [ ] Passer par l’origine

> Une fonction continue et strictement monotone sur un intervalle est une bijection de cet intervalle sur son image.

## Question

Que vaut $f\left(f^{-1}(y)\right)$ pour $y$ dans l’image de $f$ ?

- [ ] $f(y)$
- [x] $y$
- [ ] $f^{-1}(y)$
- [ ] $0$

> Appliquer $f^{-1}$ puis $f$ ramène au point de départ : $f(f^{-1}(y))=y$. De même, $f^{-1}(f(x))=x$ pour $x$ dans le domaine de $f$.

## Question

Le point $(5\,;25)$ est sur la courbe de $x\mapsto x^2$. Quel point appartient à la courbe de $x\mapsto\sqrt{x}$ ?

- [ ] $(-5\,;25)$
- [ ] $(5\,;\sqrt{5})$
- [x] $(25\,;5)$
- [ ] $(25\,;-5)$

> On échange abscisse et ordonnée : $(25\,;5)$, et en effet $\sqrt{25}=5$.

## Question

Quelle est la dérivée de $g(x)=\sqrt{x}$ sur $]0\,;+\infty[$ ?

- [ ] $2\sqrt{x}$
- [x] $\dfrac{1}{2\sqrt{x}}$
- [ ] $\dfrac{1}{\sqrt{x}}$
- [ ] $-\dfrac{1}{2\sqrt{x}}$

> $(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$ ; elle n’est pas définie en $0$, où la courbe a une tangente verticale.

## Question

Pourquoi ne peut-on pas définir la réciproque de $x\mapsto x^2$ sur $\mathbb{R}$ ?

- [ ] Parce que $x^2$ n’est pas continue
- [x] Parce que chaque réel $y>0$ a deux antécédents, $\sqrt{y}$ et $-\sqrt{y}$
- [ ] Parce que $x^2$ n’est pas dérivable en $0$
- [ ] Parce que son image est $\mathbb{R}$

> La réciproque devrait associer un seul nombre à chaque $y$ : c’est impossible si $y$ a deux antécédents.

## Question

Quelle est la fonction réciproque de $x\mapsto x^3$ sur $\mathbb{R}$ ?

- [ ] $x\mapsto\dfrac{1}{x^3}$
- [x] $x\mapsto\sqrt[3]{x}$, la racine cubique
- [ ] $x\mapsto x^{-3}$
- [ ] Elle n’en a pas

> $x\mapsto x^3$ est strictement croissante sur $\mathbb{R}$, donc bijective ; sa réciproque est la racine cubique, par exemple $\sqrt[3]{8}=2$.
