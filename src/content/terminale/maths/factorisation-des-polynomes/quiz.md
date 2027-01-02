---
titre: Quiz — Factorisation des polynômes
demo: false
---

## Question

$P(x) = x^3 - 3x + 2$. Quelle est la valeur du reste de la division euclidienne de $P$ par $x - 1$ ?

- [ ] $1$
- [x] $0$
- [ ] $2$
- [ ] $-2$

> Le reste de la division par $x - a$ vaut $P(a)$ : ici $P(1) = 1 - 3 + 2 = 0$. Donc le reste est nul, ce qui signifie que $(x-1)$ divise $P$.

## Question

Le schéma de Horner donne, pour $P(x) = 2x^3 - 5x^2 + x - 4$ et $a = 3$, les résultats $2\,;\,1\,;\,4\,;\,8$. Que peut-on en déduire ?

- [ ] $P(3) = 4$ et $Q(x) = 2x^2 + x + 4$
- [ ] $P(3) = 8$ et $Q(x) = 2x^3 + x^2 + 4x$
- [x] $P(3) = 8$ et $Q(x) = 2x^2 + x + 4$
- [ ] $P(3) = 2$ et $Q(x) = 8$

> Le dernier nombre du schéma est la valeur de $P$ en $a$ : $P(3) = 8$. Les nombres précédents, $2\,;\,1\,;\,4$, sont les coefficients du quotient de degré $2$ : $Q(x) = 2x^2 + x + 4$.

## Question

Quelle est la forme factorisée de $P(x) = x^2 - 5x + 6$ ?

- [ ] $(x+2)(x+3)$
- [ ] $(x-1)(x-6)$
- [x] $(x-2)(x-3)$
- [ ] $P$ n'est pas factorisable sur $\mathbb{R}$

> $\Delta = 25 - 24 = 1 > 0$ et les racines sont $x_1 = \dfrac{5-1}{2} = 2$ et $x_2 = \dfrac{5+1}{2} = 3$. Donc $P(x) = (x-2)(x-3)$. On vérifie : $(x-2)(x-3) = x^2 - 5x + 6$.

## Question

Soit $f(x) = \dfrac{x-2}{x+1}$. Sur $]-1\,;\,2[$, quel est le signe de $f$ ?

- [ ] $f(x) > 0$
- [ ] $f(x) = 0$ sur tout l'intervalle
- [ ] $f$ n'est pas définie sur $]-1\,;\,2[$
- [x] $f(x) < 0$

> Pour $x \in \,]-1\,;\,2[$ (par exemple $x=0$) : le numérateur $x-2$ est négatif, le dénominateur $x+1$ est positif, donc le quotient est négatif. Le point $-1$ est un pôle : $f$ n'y est pas définie, mais elle l'est sur tout l'intervalle ouvert.

## Question

Quel est le reste de la division euclidienne de $P(x)=x^3-2x^2+5x-6$ par $x-2$ ?

- [ ] $0$
- [x] $4$
- [ ] $-6$
- [ ] $2$

> Le reste vaut $P(2)=8-8+10-6=4$.

## Question

On sait que $P(a)=0$. Que peut-on en déduire ?

- [ ] $P$ est le polynôme nul
- [x] $(x-a)$ divise $P$ : $P(x)=(x-a)Q(x)$
- [ ] $P(x)=x-a$
- [ ] $a=0$

> Le reste de la division par $x-a$ est $P(a)=0$.

## Question

Si $P$ est de degré $3$, quel est le degré du quotient $Q$ dans la division par $x-a$ ?

- [ ] $3$
- [x] $2$
- [ ] $1$
- [ ] $4$

> $\deg Q=\deg P-1$.

## Question

Dans le schéma de Horner, comment obtient-on chaque nouveau nombre ?

- [ ] On multiplie le coefficient suivant par $a$
- [x] On multiplie le résultat précédent par $a$, puis on ajoute le coefficient suivant
- [ ] On additionne tous les coefficients
- [ ] On divise le coefficient par $a$

> C'est la seule opération répétée : « fois $a$, plus le coefficient ».

## Question

Quelle est la factorisation de $x^3-4x$ ?

- [ ] $x(x-4)$
- [x] $x(x-2)(x+2)$
- [ ] $(x-2)^2(x+2)$
- [ ] $x^2(x-4)$

> Facteur commun $x$, puis différence de carrés : $x^2-4=(x-2)(x+2)$.

## Question

Quelle est la factorisation de $a^3-b^3$ ?

- [ ] $(a-b)^3$
- [x] $(a-b)(a^2+ab+b^2)$
- [ ] $(a-b)(a^2-ab+b^2)$
- [ ] $(a+b)(a^2-ab+b^2)$

> La dernière option factorise $a^3+b^3$.

## Question

Quelle est la forme factorisée de $x^2-6x+9$ ?

- [ ] $(x-3)(x+3)$
- [x] $(x-3)^2$
- [ ] $(x+3)^2$
- [ ] Non factorisable

> C'est un carré parfait ($\Delta=0$) : $(x-3)^2=x^2-6x+9$.

## Question

Le trinôme $x^2+x+1$ est-il factorisable en produit de facteurs réels du premier degré ?

- [ ] Oui : $(x+1)^2$
- [x] Non, car $\Delta=1-4=-3<0$
- [ ] Oui : $(x-1)(x+1)$
- [ ] Oui, car ses coefficients sont positifs

> Sans racine réelle, il est de signe constant (ici positif) et ne se factorise pas sur $\mathbb{R}$.

## Question

On sait que $P(x)=x^3-4x^2+x+6=(x-2)(x^2-2x-3)$. Quelles sont les racines de $P$ ?

- [ ] $2$ seulement
- [x] $-1$, $2$ et $3$
- [ ] $1$, $2$ et $-3$
- [ ] $-2$, $1$ et $3$

> $x^2-2x-3=(x+1)(x-3)$, donc $P(x)=(x+1)(x-2)(x-3)$.

## Question

Sur quel ensemble a-t-on $(x-1)(x+2)\geq0$ ?

- [ ] $[-2\,;1]$
- [x] $]-\infty\,;-2]\cup[1\,;+\infty[$
- [ ] $]-2\,;1[$
- [ ] $\mathbb{R}$

> Le trinôme est du signe de son coefficient dominant ($+$) à l'extérieur des racines.

## Question

Dans le tableau de signes de $f(x)=\dfrac{N(x)}{D(x)}$, que note-t-on en une racine du dénominateur ?

- [ ] $0$
- [x] Une double barre : $f$ n'y est pas définie
- [ ] $+$
- [ ] Le signe du numérateur

> Une racine du dénominateur est une valeur interdite (un pôle), pas un zéro de $f$.

## Question

Quel est l'ensemble des solutions de $\dfrac{x^2-4}{x}\leq0$ ?

- [ ] $[-2\,;2]$
- [x] $]-\infty\,;-2]\cup\,]0\,;2]$
- [ ] $[-2\,;0[\cup[2\,;+\infty[$
- [ ] $]0\,;2]$

> Le quotient $\dfrac{(x-2)(x+2)}{x}$ est négatif ou nul sur $]-\infty\,;-2]$ et sur $]0\,;2]$ ; $0$ est exclu.

## Question

Soit $f(x)=\dfrac{(x-3)(x+2)}{(x-2)^2}$. Quel est le signe de $f$ sur $]2\,;3[$ ?

- [ ] Positif
- [x] Négatif
- [ ] Nul
- [ ] $f$ n'est pas définie sur cet intervalle

> Pour $x=2{,}5$ : $x-3<0$, $x+2>0$ et $(x-2)^2>0$, donc $f(x)<0$.

## Question

Pourquoi le facteur $(x-2)^2$ ne change-t-il pas le signe d'un quotient ?

- [ ] Parce qu'il est toujours nul
- [x] Parce qu'il est strictement positif pour tout $x\neq2$
- [ ] Parce qu'il est négatif
- [ ] Parce qu'il vaut $4$

> Un carré non nul est strictement positif.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{x^2-x-6}{x^2-4x+4}$ ?

- [ ] $0$
- [x] $1$
- [ ] $+\infty$
- [ ] $-\dfrac{3}{2}$

> Même degré au numérateur et au dénominateur : la limite est le rapport des coefficients dominants, $\dfrac11$.

## Question

Comment doit-on écrire l'ensemble des solutions d'une inéquation ?

- [ ] Sous forme d'une liste de valeurs
- [x] Sous forme d'intervalles (ou d'une réunion d'intervalles)
- [ ] Par une seule inégalité
- [ ] Par un tableau

> Par exemple $S=\,]-\infty\,;-2]\cup[3\,;+\infty[$.
