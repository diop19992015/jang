---
titre: Quiz — Limites et continuité
demo: false
---

## Question

Que vaut $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ ?

- [ ] $0$, car le numérateur s’annule
- [ ] $+\infty$
- [x] $6$, car après factorisation le quotient vaut $x + 3$
- [ ] La limite n’existe pas

> $\dfrac{x^2 - 9}{x - 3} = \dfrac{(x-3)(x+3)}{x-3} = x + 3$ pour $x \neq 3$. Puisque $x \to 3$ implique $x \neq 3$, on peut simplifier : la limite vaut $3 + 3 = 6$.

## Question

$\lim_{x \to 0^+} \dfrac{1}{x}$ et $\lim_{x \to 0^-} \dfrac{1}{x}$ valent :

- [x] $+\infty$ à droite et $-\infty$ à gauche
- [ ] $-\infty$ à droite et $+\infty$ à gauche
- [ ] $+\infty$ des deux côtés
- [ ] $0$ des deux côtés

> Pour $x > 0$ petit, $\dfrac{1}{x}$ devient un très grand nombre positif : $+\infty$. Pour $x < 0$ petit, $\dfrac{1}{x}$ est un très grand nombre négatif : $-\infty$. Les limites latérales diffèrent, donc $\lim_{x \to 0} \dfrac{1}{x}$ n’existe pas.

## Question

La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ peut-elle être prolongée par continuité en $x = 2$ ?

- [ ] Non, car sa limite en $2$ n’existe pas
- [ ] Oui, en posant $f(2) = 0$
- [ ] Non, car $f$ est un polynôme
- [x] Oui, en posant $f(2) = 4$

> Pour $x \neq 2$, $f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2$, donc $\lim_{x \to 2} f(x) = 4$. En définissant $f(2) := 4$, la fonction devient continue en $2$.

## Question

$f$ est continue sur $[1\,;\,4]$, avec $f(1) = -2$ et $f(4) = 5$. Que garantit le théorème des valeurs intermédiaires ?

- [ ] Que $f$ est nulle en un point exactement
- [ ] Que $f$ est strictement croissante sur $[1\,;\,4]$
- [ ] Que $f$ ne s’annule jamais entre $1$ et $4$
- [x] Qu’il existe $c \in \,]1\,;\,4[$ tel que $f(c) = 0$

> $f(1) = -2 < 0$ et $f(4) = 5 > 0$ ont des signes contraires, et $f$ est continue : le TVI garantit l’existence d’un $c \in \,]1\,;\,4[$ tel que $f(c) = 0$. Il ne garantit ni l’unicité ni la monotonie.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{3x^2+1}{x^2-5}$ ?

- [ ] $0$
- [ ] $+\infty$
- [x] $3$
- [ ] $-\dfrac{1}{5}$

> Numérateur et dénominateur ont le même degré : la limite est le rapport des coefficients principaux, $\dfrac{3}{1}=3$.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{2x+1}{x^2+3}$ ?

- [x] $0$
- [ ] $2$
- [ ] $+\infty$
- [ ] $\dfrac{1}{3}$

> Le degré du numérateur ($1$) est plus petit que celui du dénominateur ($2$) : la limite est $0$.

## Question

Que vaut $\lim\limits_{x\to-\infty}(-2x^3+x)$ ?

- [x] $+\infty$
- [ ] $-\infty$
- [ ] $0$
- [ ] $-2$

> À l’infini, un polynôme se comporte comme son terme de plus haut degré : $-2x^3\to+\infty$ quand $x\to-\infty$, car $x^3\to-\infty$.

## Question

Laquelle de ces expressions est une forme indéterminée ?

- [ ] $\dfrac{1}{+\infty}$
- [x] $\infty-\infty$
- [ ] $+\infty+\infty$
- [ ] $3\times(+\infty)$

> $\dfrac{1}{+\infty}$ donne $0$, $+\infty+\infty$ donne $+\infty$, $3\times(+\infty)$ donne $+\infty$. En revanche $\infty-\infty$ ne permet pas de conclure sans transformer l’expression.

## Question

Que vaut $\lim\limits_{x\to0}\dfrac{\sqrt{x+4}-2}{x}$ ?

- [ ] $0$
- [ ] $\dfrac{1}{2}$
- [x] $\dfrac{1}{4}$
- [ ] La limite n’existe pas

> Avec le conjugué : $\dfrac{\sqrt{x+4}-2}{x}=\dfrac{1}{\sqrt{x+4}+2}$, qui tend vers $\dfrac{1}{4}$.

## Question

Pour lever une forme $\dfrac{0}{0}$ qui contient une racine carrée, on multiplie en général :

- [ ] par $x$
- [x] par l’expression conjuguée, en haut et en bas
- [ ] par $0$
- [ ] par la racine elle-même, seulement au numérateur

> Avec $(\sqrt{A}-B)(\sqrt{A}+B)=A-B^2$, la racine disparaît, et on peut souvent simplifier le facteur qui s’annule.

## Question

La limite $\lim\limits_{x\to0}\dfrac{|x|}{x}$ :

- [ ] vaut $1$
- [ ] vaut $-1$
- [ ] vaut $0$
- [x] n’existe pas

> La limite à droite vaut $1$ et la limite à gauche vaut $-1$ : elles sont différentes, donc la limite en $0$ n’existe pas.

## Question

Une fonction $f$ est continue en $a$ lorsque :

- [ ] $f(a)$ existe
- [ ] $\lim\limits_{x\to a}f(x)$ existe
- [x] $f(a)$ existe et $\lim\limits_{x\to a}f(x)=f(a)$
- [ ] $f$ est dérivable en $a$

> Les trois conditions sont nécessaires : $f(a)$ est définie, la limite existe, et elles sont égales.

## Question

Sur quel ensemble la fonction $x\mapsto\sqrt{x}$ est-elle continue ?

- [ ] $\mathbb{R}$
- [x] $[0\,;+\infty[$
- [ ] $]0\,;+\infty[$
- [ ] $\mathbb{R}^*$

> La racine carrée est définie et continue sur $[0\,;+\infty[$ (à droite en $0$).

## Question

Par quelle valeur prolonger $f(x)=\dfrac{x^2-3x+2}{x-1}$ en $1$ pour la rendre continue ?

- [ ] $0$
- [ ] $1$
- [x] $-1$
- [ ] $2$

> Pour $x\neq1$, $f(x)=\dfrac{(x-1)(x-2)}{x-1}=x-2$, qui tend vers $-1$ quand $x\to1$.

## Question

Avec le théorème des valeurs intermédiaires, que faut-il vérifier avant tout ?

- [ ] Que $f$ est dérivable
- [x] Que $f$ est continue sur l’intervalle étudié
- [ ] Que $f$ est paire
- [ ] Que $f(a)=f(b)$

> Sans continuité, la fonction peut « sauter » une valeur : le théorème ne s’applique pas.

## Question

$f(x)=x^3-x-1$ est continue, $f(1)=-1$ et $f(2)=5$. Que peut-on conclure ?

- [x] $f$ s’annule au moins une fois dans $]1\,;2[$
- [ ] $f$ s’annule exactement trois fois dans $]1\,;2[$
- [ ] $f$ ne s’annule pas dans $]1\,;2[$
- [ ] $f(1{,}5)=0$

> Les valeurs aux bornes sont de signes contraires et $f$ est continue : d’après le TVI, il existe $c\in\,]1\,;2[$ tel que $f(c)=0$.

## Question

Que faut-il ajouter au TVI pour montrer que la solution de $f(x)=0$ est unique dans $]a\,;b[$ ?

- [ ] Rien, le TVI donne l’unicité
- [x] Que $f$ est strictement monotone sur $[a\,;b]$
- [ ] Que $f(a)=0$
- [ ] Que $f$ est positive

> Une fonction strictement croissante (ou décroissante) ne peut prendre une même valeur qu’une seule fois.

## Question

On sait que $h(0{,}4375)<0$ et $h(0{,}5)>0$, avec $h$ continue et strictement croissante. Quel encadrement de la solution $c$ de $h(x)=0$ en déduit-on ?

- [ ] $0<c<0{,}4375$
- [x] $0{,}4375<c<0{,}5$
- [ ] $c=0{,}5$
- [ ] $0{,}5<c<1$

> La fonction change de signe entre $0{,}4375$ et $0{,}5$ : la solution est dans cet intervalle, d’amplitude $0{,}0625<0{,}1$.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{1}{x^2}$ ?

- [x] $0$
- [ ] $1$
- [ ] $+\infty$
- [ ] $-\infty$

> Quand $x$ devient très grand, $x^2$ aussi : son inverse tend vers $0$.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{x^3}{x^2-1}$ ?

- [ ] $0$
- [ ] $1$
- [x] $+\infty$
- [ ] $-1$

> Le numérateur est de degré plus grand : le quotient se comporte comme $\dfrac{x^3}{x^2}=x$, qui tend vers $+\infty$.
