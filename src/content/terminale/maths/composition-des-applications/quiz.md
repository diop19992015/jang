---
titre: Quiz — Composition des applications
demo: false
---

## Question

Soient $f(x) = 3x - 1$ et $g(x) = x^2$. Que vaut $(g \circ f)(2)$ ?

- [x] $25$
- [ ] $37$
- [ ] $35$
- [ ] $16$

> $(g \circ f)(2) = g(f(2))$. On calcule d'abord $f(2) = 3 \times 2 - 1 = 5$, puis $g(5) = 5^2 = 25$. On applique $f$ en premier, car elle est écrite à droite.

## Question

$f(x) = \sqrt{x-1}$ est définie sur $[1\,;\,+\infty[$ et $g(t) = \ln t$ est définie sur $]0\,;\,+\infty[$. Quel est l'ensemble de définition de $g \circ f$ ?

- [ ] $[1\,;\,+\infty[$
- [ ] $]0\,;\,+\infty[$
- [ ] $]-\infty\,;\,1[$
- [x] $]1\,;\,+\infty[$

> Il faut $x \geq 1$ (domaine de $f$) **et** $\sqrt{x-1} > 0$ (domaine de $g$), soit $x > 1$. Le point $x=1$ est exclu car $\ln 0$ n'existe pas.

## Question

$f$ est décroissante et $g$ est décroissante sur les intervalles concernés. Que peut-on dire de $g \circ f$ ?

- [ ] Elle est décroissante.
- [ ] On ne peut pas conclure.
- [ ] Elle est constante.
- [x] Elle est croissante.

> Deux décroissances composées donnent une croissance : le nombre de fonctions décroissantes est pair (2). $x \mapsto -x$ puis $t \mapsto -t$ illustrent le cas : $(-(-x)) = x$.

## Question

Parmi les propositions suivantes, laquelle est VRAIE ?

- [ ] $(g \circ f)(x) = f(g(x))$ pour tout $x$
- [ ] Le domaine de $g \circ f$ est toujours $D_f$
- [x] $(g \circ f)(x) = g(f(x))$ et la composition n'est pas commutative
- [ ] $(g \circ f) \circ h = f \circ (g \circ h)$ est fausse

> Par définition $(g \circ f)(x) = g(f(x))$. La composition est associative ($(h \circ g) \circ f = h \circ (g \circ f)$, donc la dernière proposition est fausse) mais pas commutative, et le domaine de $g \circ f$ peut être strictement inclus dans $D_f$.

## Question

Soient $f(x)=2x+1$ et $g(x)=x^2-3$. Que vaut $(g\circ f)(x)$ ?

- [ ] $2x^2-5$
- [x] $4x^2+4x-2$
- [ ] $2x^2-2$
- [ ] $4x^2-2$

> $g(2x+1)=(2x+1)^2-3=4x^2+4x+1-3=4x^2+4x-2$ ; $2x^2-5$ est $(f\circ g)(x)$.

## Question

Avec les mêmes fonctions $f(x)=2x+1$ et $g(x)=x^2-3$, que vaut $(f\circ g)(x)$ ?

- [x] $2x^2-5$
- [ ] $4x^2+4x-2$
- [ ] $2x^2+1$
- [ ] $x^2-1$

> $f(x^2-3)=2(x^2-3)+1=2x^2-5$. Comme $(g\circ f)(x)\neq(f\circ g)(x)$, la composition n'est pas commutative.

## Question

Dans l'écriture $g\circ f$, quelle fonction applique-t-on en premier ?

- [x] $f$, écrite à droite
- [ ] $g$, écrite à gauche
- [ ] Peu importe l'ordre
- [ ] Celle qui a le plus grand domaine

> $(g\circ f)(x)=g\big(f(x)\big)$ : on calcule d'abord $f(x)$, puis on lui applique $g$.

## Question

Quel est l'ensemble de définition de $g\circ f$ ?

- [ ] $D_f\cap D_g$
- [x] $\{x\in D_f\;/\;f(x)\in D_g\}$
- [ ] $D_g$
- [ ] $D_f\cup D_g$

> Il faut que $f(x)$ existe et que $g$ puisse être appliquée à $f(x)$ : c'est la double condition.

## Question

Soient $u(x)=\dfrac{1}{x-1}$ et $v(t)=\sqrt t$. Quel est l'ensemble de définition de $v\circ u$ ?

- [ ] $\mathbb{R}\setminus\{1\}$
- [x] $]1\,;+\infty[$
- [ ] $[1\,;+\infty[$
- [ ] $[0\,;+\infty[$

> Il faut $x\neq1$ et $\dfrac{1}{x-1}\geq0$, c'est-à-dire $x-1>0$, soit $x>1$.

## Question

Soient $f(x)=\sqrt{x+4}$ et $g(x)=\dfrac2x$. Quel est l'ensemble de définition de $g\circ f$ ?

- [ ] $[-4\,;+\infty[$
- [x] $]-4\,;+\infty[$
- [ ] $\mathbb{R}\setminus\{0\}$
- [ ] $]0\,;+\infty[$

> Il faut $x+4\geq0$ et $\sqrt{x+4}\neq0$, donc $x>-4$.

## Question

Si $f(x)=ax+b$ et $g(x)=a'x+b'$, quel est le coefficient directeur de $g\circ f$ ?

- [ ] $a+a'$
- [x] $aa'$
- [ ] $a'b+b'$
- [ ] $\dfrac{a'}{a}$

> $(g\circ f)(x)=a'(ax+b)+b'=(a'a)x+(a'b+b')$.

## Question

$f$ est croissante sur $I$ et $g$ est décroissante sur $f(I)$. Que peut-on dire de $g\circ f$ sur $I$ ?

- [ ] Elle est croissante
- [x] Elle est décroissante
- [ ] Elle est constante
- [ ] On ne peut rien dire

> Deux sens de variation contraires donnent une composée décroissante.

## Question

Quelle est la dérivée de $x\mapsto(2x+1)^3$ ?

- [ ] $3(2x+1)^2$
- [x] $6(2x+1)^2$
- [ ] $(2x+1)^2$
- [ ] $6(2x+1)^3$

> $(u^3)'=3u'u^2$ avec $u'(x)=2$ : $3\times2\times(2x+1)^2=6(2x+1)^2$.

## Question

Quelle est la formule de dérivation de $g\circ f$ ?

- [ ] $g'\circ f'$
- [x] $f'\times(g'\circ f)$
- [ ] $g'\times f'$ évaluées en $x$
- [ ] $f\times g'$

> $(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big)$ : on dérive la fonction extérieure, évaluée en $f(x)$, puis on multiplie par la dérivée de la fonction intérieure.

## Question

Quelle est la dérivée de $x\mapsto\sqrt{x^2+1}$ ?

- [ ] $\dfrac{1}{2\sqrt{x^2+1}}$
- [x] $\dfrac{x}{\sqrt{x^2+1}}$
- [ ] $2x\sqrt{x^2+1}$
- [ ] $\dfrac{2x}{\sqrt{x^2+1}}$

> $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ avec $u'(x)=2x$ : $\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$.

## Question

On veut écrire $h(x)=\sqrt{4x+1}$ sous la forme $g\circ f$. Quel choix convient ?

- [x] $f(x)=4x+1$ et $g(t)=\sqrt t$
- [ ] $f(x)=\sqrt x$ et $g(t)=4t+1$
- [ ] $f(x)=4x$ et $g(t)=\sqrt t+1$
- [ ] $f(x)=\sqrt{x}$ et $g(t)=\sqrt{4t+1}$

> On vérifie : $g(f(x))=\sqrt{4x+1}=h(x)$. Le deuxième choix donne $4\sqrt x+1$.

## Question

Soient $f(x)=3x-2$ et $g(t)=t^2$. Quelles sont les solutions de $(g\circ f)(x)=25$ ?

- [ ] $x=9$
- [x] $x=-1$ ou $x=\dfrac73$
- [ ] $x=\dfrac73$ seulement
- [ ] $x=1$ ou $x=-\dfrac73$

> $(3x-2)^2=25\iff3x-2=5$ ou $3x-2=-5$, soit $x=\dfrac73$ ou $x=-1$.

## Question

Si $f$ est bijective de réciproque $f^{-1}$, que vaut $f^{-1}\circ f$ ?

- [ ] $f$
- [x] L'identité
- [ ] $f^2$
- [ ] $0$

> Pour tout $x$, $f^{-1}\big(f(x)\big)=x$.

## Question

Quelle propriété la composition des applications possède-t-elle toujours ?

- [ ] La commutativité
- [x] L'associativité
- [ ] La distributivité sur l'addition
- [ ] Aucune

> $(h\circ g)\circ f=h\circ(g\circ f)$, ce qui permet d'écrire $h\circ g\circ f$ sans parenthèses.

## Question

Soient $f(x)=\sqrt{x+4}$ et $g(x)=\dfrac2x$. Que vaut $(g\circ f)(5)$ ?

- [ ] $\dfrac{2}{5}$
- [x] $\dfrac23$
- [ ] $\dfrac{2}{\sqrt5}+4$
- [ ] $6$

> $f(5)=\sqrt9=3$, puis $g(3)=\dfrac23$.
