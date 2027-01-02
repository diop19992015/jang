---
titre: Quiz — Fonction logarithme népérien
demo: false
---

## Question

Que vaut $\ln(e^5) - \ln(1)$ ?

- [x] $5$
- [ ] $e^5$
- [ ] $0$
- [ ] $e$

> Comme $\ln$ est la réciproque de l'exponentielle, $\ln(e^5) = 5$ ; et $\ln(1) = 0$ car $e^0 = 1$. Donc $5 - 0 = 5$.

## Question

Simplifier $2\,\ln(3) + \ln(4)$ :

- [x] $\ln(36)$
- [ ] $\ln(24)$
- [ ] $6\,\ln(4)$
- [ ] $\ln(11)$

> On sort l'exposant : $2\,\ln(3) = \ln(3^2) = \ln(9)$. Puis on additionne : $\ln(9) + \ln(4) = \ln(9 \times 4) = \ln(36)$. Attention : $\ln(3) + \ln(4)$ serait $\ln(12)$, mais le facteur $2$ multiplie le logarithme, donc il faut l'élever en exposant.

## Question

Quel est le domaine de définition de $f(x) = \ln(3x - 6)$ ?

- [x] $x > 2$, soit $]2\,;\,+\infty[$
- [ ] $\mathbb{R}$
- [ ] $x \geq 2$
- [ ] $x > 0$

> L'argument du logarithme doit être **strictement positif** : $3x - 6 > 0 \iff 3x > 6 \iff x > 2$. La borne $x = 2$ est exclue car $\ln(0)$ n'existe pas.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{\ln(x)}{x}$ ?

- [ ] $+\infty$
- [ ] $1$
- [x] $0$
- [ ] La limite n'existe pas

> C'est la croissance comparée : en $+\infty$, la puissance $x$ croît beaucoup plus vite que $\ln(x)$. Le quotient tend vers $0$. (Plus généralement, $\lim \dfrac{\ln\,x}{x^n} = 0$ pour tout $n > 0$.)

## Question

Sur quel ensemble la fonction $\ln$ est-elle définie ?

- [ ] $\mathbb{R}$
- [x] $]0\,;+\infty[$
- [ ] $[0\,;+\infty[$
- [ ] $\mathbb{R}^*$

> $\ln(0)$ et le logarithme d'un nombre négatif n'existent pas.

## Question

Que vaut $\ln(e)$ ?

- [ ] $0$
- [x] $1$
- [ ] $e$
- [ ] $2{,}72$

> $e^1=e$, donc $\ln(e)=1$.

## Question

Quelle égalité est vraie pour tous réels $a>0$ et $b>0$ ?

- [ ] $\ln(a+b)=\ln a+\ln b$
- [x] $\ln(ab)=\ln a+\ln b$
- [ ] $\ln(ab)=\ln a\times\ln b$
- [ ] $\ln\left(\dfrac ab\right)=\dfrac{\ln a}{\ln b}$

> Le logarithme transforme un produit en somme ; il n'existe aucune formule pour $\ln(a+b)$.

## Question

Que vaut $\ln\left(\dfrac1e\right)$ ?

- [ ] $1$
- [x] $-1$
- [ ] $0$
- [ ] $\dfrac1e$

> $\ln\left(\dfrac1e\right)=\ln(e^{-1})=-1$.

## Question

Simplifier $\ln(8)$ en fonction de $\ln(2)$ :

- [ ] $8\ln2$
- [x] $3\ln2$
- [ ] $4\ln2$
- [ ] $\ln2+6$

> $8=2^3$, donc $\ln8=3\ln2$.

## Question

Quelle est la solution de $\ln(x)=3$ ?

- [ ] $x=3e$
- [x] $x=e^3$
- [ ] $x=\ln3$
- [ ] $x=\dfrac3e$

> $\ln x=3\iff x=e^3\approx20{,}09$ (et $e^3>0$).

## Question

Quelle est la solution de $\ln(x-1)=0$ ?

- [ ] $x=1$
- [x] $x=2$
- [ ] $x=0$
- [ ] Aucune

> Il faut $x>1$, et $\ln(x-1)=0\iff x-1=1\iff x=2$.

## Question

Quelle est la dérivée de $\ln x$ sur $]0\,;+\infty[$ ?

- [ ] $\ln x$
- [x] $\dfrac1x$
- [ ] $-\dfrac1{x^2}$
- [ ] $e^x$

> $(\ln x)'=\dfrac1x>0$ : la fonction $\ln$ est strictement croissante.

## Question

Quelle est la dérivée de $x\mapsto\ln(x^2+1)$ ?

- [ ] $\dfrac{1}{x^2+1}$
- [x] $\dfrac{2x}{x^2+1}$
- [ ] $2x\ln(x^2+1)$
- [ ] $\dfrac{2x}{\ln(x^2+1)}$

> $(\ln u)'=\dfrac{u'}{u}$ avec $u(x)=x^2+1>0$.

## Question

Que vaut $\lim\limits_{x\to0^+}\ln x$ ?

- [ ] $0$
- [x] $-\infty$
- [ ] $+\infty$
- [ ] $1$

> L'axe des ordonnées est asymptote verticale à la courbe de $\ln$.

## Question

Que vaut $\lim\limits_{x\to0^+}x\ln x$ ?

- [ ] $-\infty$
- [x] $0$
- [ ] $1$
- [ ] $+\infty$

> C'est une limite de croissance comparée à connaître : forme $0\times(-\infty)$ où $x$ l'emporte.

## Question

Quel est l'ensemble des solutions de $\ln(x)<\ln(5)$ ?

- [ ] $]-\infty\,;5[$
- [x] $]0\,;5[$
- [ ] $]5\,;+\infty[$
- [ ] $]0\,;5]$

> $\ln$ est strictement croissante sur $]0\,;+\infty[$ : $\ln x<\ln5\iff0<x<5$.

## Question

Quel est le domaine de définition de $f(x)=\ln(x^2-4)$ ?

- [ ] $]2\,;+\infty[$
- [x] $]-\infty\,;-2[\cup\,]2\,;+\infty[$
- [ ] $]-2\,;2[$
- [ ] $\mathbb{R}\setminus\{-2\,;2\}$

> Il faut $x^2-4>0$, c'est-à-dire $x<-2$ ou $x>2$.

## Question

Pour $x>0$, quelle inégalité est toujours vraie ?

- [ ] $\ln x\geq x-1$
- [x] $\ln x\leq x-1$
- [ ] $\ln x\geq x$
- [ ] $\ln x\leq0$

> On l'obtient en étudiant $f(x)=x-1-\ln x$, dont le minimum vaut $0$ en $x=1$.

## Question

La fonction $h(x)=\dfrac{\ln x}{x}$ admet un maximum. En quel point ?

- [ ] $x=1$
- [x] $x=e$
- [ ] $x=0$
- [ ] $x=\dfrac1e$

> $h'(x)=\dfrac{1-\ln x}{x^2}$ s'annule en $x=e$ en passant du positif au négatif ; $h(e)=\dfrac1e$.

## Question

Comment sont placées les courbes de $\ln$ et de $\exp$ l'une par rapport à l'autre ?

- [ ] Elles sont confondues
- [x] Elles sont symétriques par rapport à la droite $y=x$
- [ ] Elles sont symétriques par rapport à l'origine
- [ ] Elles sont symétriques par rapport à l'axe des ordonnées

> Ce sont deux fonctions réciproques l'une de l'autre.
