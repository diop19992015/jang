---
titre: Quiz — Fonction exponentielle
demo: false
---

## Question

Simplifier $e^3 \times e^{-5}$ :

- [x] $e^{-2}$
- [ ] $e^{15}$
- [ ] $e^{-2/15}$
- [ ] $1$

> On additionne les exposants (produit de même base) : $e^3 \times e^{-5} = e^{3 + (-5)} = e^{-2}$. On peut aussi écrire $e^{-2} = \dfrac{1}{e^2}$.

## Question

Combien de solutions a l'équation $e^{2x} = -4$ ?

- [ ] Une : $x = \ln(-4)$
- [x] Aucune
- [ ] Deux
- [ ] Infinité

> Pour tout réel $x$, $e^{2x} > 0$ : l'exponentielle ne peut jamais valoir un nombre négatif. L'équation n'admet donc aucune solution (et $\ln(-4)$ n'est pas défini).

## Question

Quelle est la limite de $\dfrac{x^2}{e^x}$ quand $x \to +\infty$ ?

- [ ] $+\infty$
- [ ] $1$
- [x] $0$
- [ ] $e^2$

> Croissance comparée : en $+\infty$, $e^x$ croît plus vite que toute puissance de $x$, donc $x^2/e^x$ tend vers $0$. C'est un résultat du cours à citer tel quel.

## Question

$f(x) = x\,e^x$. Où $f$ admet-elle un extremum local ?

- [ ] En $x = 0$
- [ ] En $x = 1$
- [x] En $x = -1$ (minimum valant $-1/e$)
- [ ] Nulle part, $f$ est toujours croissante

> $f'(x) = (x+1)e^x$ ; comme $e^x > 0$, le signe de $f'$ est celui de $x+1$. $f$ décroît sur $]-\infty\,;\,-1[$ puis croît sur $]-1\,;\,+\infty[$ : minimum local en $x = -1$, avec $f(-1) = -e^{-1} = -\dfrac{1}{e}$.

## Question

Que vaut $e^0$ ?

- [ ] $0$
- [x] $1$
- [ ] $e$
- [ ] Non défini

> C'est une propriété fondamentale : la courbe de l'exponentielle passe par le point $(0\,;1)$.

## Question

Quelle égalité est vraie pour tous réels $x$ et $y$ ?

- [ ] $e^{x+y}=e^x+e^y$
- [x] $e^{x+y}=e^x\times e^y$
- [ ] $e^{xy}=e^x\times e^y$
- [ ] $e^{x+y}=e^{x}\times y$

> L'exponentielle transforme une somme en produit.

## Question

Comment écrire $\dfrac{1}{e^x}$ ?

- [x] $e^{-x}$
- [ ] $-e^x$
- [ ] $e^{1/x}$
- [ ] $\dfrac{e}{x}$

> $e^x\times e^{-x}=e^0=1$, donc $e^{-x}=\dfrac1{e^x}$.

## Question

Simplifier $\big(e^{3}\big)^2$ :

- [ ] $e^{5}$
- [x] $e^{6}$
- [ ] $e^{9}$
- [ ] $2e^3$

> $(e^x)^n=e^{nx}$ : $(e^3)^2=e^{3\times2}=e^6$.

## Question

Quel est le signe de $e^x$ ?

- [ ] Il dépend du signe de $x$
- [x] $e^x>0$ pour tout réel $x$
- [ ] $e^x\geq0$, avec égalité en $0$
- [ ] $e^x<0$ pour $x<0$

> L'exponentielle est strictement positive sur $\mathbb{R}$, même pour $x$ négatif : $e^{-3}\approx0{,}05>0$.

## Question

Que vaut $\lim\limits_{x\to-\infty}e^x$ ?

- [ ] $-\infty$
- [x] $0$
- [ ] $1$
- [ ] $+\infty$

> La droite $y=0$ est asymptote horizontale à la courbe en $-\infty$.

## Question

Quelle est la solution de $e^x=5$ ?

- [ ] $x=\dfrac5e$
- [x] $x=\ln5$
- [ ] $x=e^5$
- [ ] Aucune

> $5>0$, donc l'équation a une unique solution, $\ln5\approx1{,}61$.

## Question

Quelle est la solution de $e^{3x}=e^{x+4}$ ?

- [ ] $x=1$
- [x] $x=2$
- [ ] $x=4$
- [ ] $x=-2$

> $e^u=e^v\iff u=v$ : $3x=x+4$, d'où $x=2$.

## Question

Quelles sont les solutions de $e^{2x}-5e^x+6=0$ ?

- [ ] $x=2$ et $x=3$
- [x] $x=\ln2$ et $x=\ln3$
- [ ] $x=e^2$ et $x=e^3$
- [ ] Aucune

> En posant $X=e^x>0$ : $X^2-5X+6=(X-2)(X-3)=0$, donc $e^x=2$ ou $e^x=3$.

## Question

Quel est l'ensemble des solutions de $e^{2x-1}\leq e^5$ ?

- [ ] $[3\,;+\infty[$
- [x] $]-\infty\,;3]$
- [ ] $]-\infty\,;2]$
- [ ] $\mathbb{R}$

> L'exponentielle est strictement croissante : $2x-1\leq5\iff x\leq3$.

## Question

Quel est l'ensemble des solutions de $e^x>-2$ ?

- [ ] $\varnothing$
- [x] $\mathbb{R}$
- [ ] $]\ln2\,;+\infty[$
- [ ] $]-2\,;+\infty[$

> $e^x>0>-2$ pour tout réel $x$ : l'inégalité est toujours vraie.

## Question

Quelle est la dérivée de $x\mapsto e^{3x+1}$ ?

- [ ] $e^{3x+1}$
- [x] $3e^{3x+1}$
- [ ] $(3x+1)e^{3x}$
- [ ] $3e^{3x}$

> $(e^u)'=u'e^u$ avec $u'(x)=3$.

## Question

Quelle est la dérivée de $f(x)=(x-1)e^x$ ?

- [ ] $e^x$
- [x] $x\,e^x$
- [ ] $(x-2)e^x$
- [ ] $(x-1)e^x$

> $(ue^x)'=(u'+u)e^x=(1+x-1)e^x=xe^x$.

## Question

Que vaut $\lim\limits_{x\to-\infty}x\,e^x$ ?

- [ ] $-\infty$
- [x] $0$
- [ ] $1$
- [ ] $+\infty$

> Croissance comparée : en $-\infty$, $x^ne^x\to0$ ; l'exponentielle « l'emporte ».

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{e^x}{x^3}$ ?

- [ ] $0$
- [ ] $1$
- [x] $+\infty$
- [ ] $3$

> En $+\infty$, l'exponentielle domine toute puissance de $x$.

## Question

Pourquoi, dans $f'(x)=(x+1)e^x$, le signe de $f'(x)$ est-il celui de $x+1$ ?

- [ ] Parce que $e^x$ vaut $1$
- [x] Parce que $e^x>0$ pour tout $x$ : ce facteur ne change pas le signe
- [ ] Parce que $e^x$ est croissante
- [ ] Parce que $x+1>0$

> C'est la phrase que le correcteur attend dans toute étude de fonction avec l'exponentielle.
