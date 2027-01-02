---
titre: Quiz — Dérivabilité
demo: false
---

## Question

$f(x) = x^2 - 4x$. Que vaut le nombre dérivé $f'(2)$ ?

- [x] $0$
- [ ] $-4$
- [ ] $2$
- [ ] $4$

> $f'(x) = 2x - 4$, donc $f'(2) = 2 \times 2 - 4 = 0$. La tangente est horizontale en $2$ : c'est le point de passage d'un extremum (ici un minimum, car $f'(x) = 2(x-2)$ change de signe en $2$).

## Question

Quelle est l'équation de la tangente à la courbe de $f(x) = x^2$ au point d'abscisse $3$ ?

- [ ] $y = 6x$
- [x] $y = 6x - 9$
- [ ] $y = 6x + 3$
- [ ] $y = 3x - 9$

> $f(3) = 9$ et $f'(x) = 2x$ donne $f'(3) = 6$. La tangente s'écrit $y = 6(x-3) + 9 = 6x - 18 + 9 = 6x - 9$. Attention : $y = f'(a)x + f(a)$ serait faux.

## Question

Laquelle de ces affirmations est VRAIE ?

- [ ] Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.
- [ ] $f$ dérivable en $a$ et $f'(a) = 0$ garantit un extremum en $a$.
- [x] Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.
- [ ] La fonction $|x|$ est dérivable en $0$.

> Le théorème fondamental est : dérivable $\Rightarrow$ continue. La réciproque est fausse ($|x|$ est continue mais pas dérivable en $0$), et $f'(a) = 0$ n'est qu'une condition **nécessaire** : $x^3$ en $0$ n'a pas d'extremum.

## Question

$f$ est dérivable sur $[0\,;\,2]$, avec $f(0) = f(2) = 5$. Que garantit le théorème de Rolle ?

- [ ] $f$ est constante sur $[0\,;\,2]$.
- [ ] $f'(0) = f'(2) = 0$.
- [ ] $f$ admet un maximum en $1$.
- [x] Il existe $c \in \,]0\,;\,2[$ tel que $f'(c) = 0$.

> Rolle exige : continue sur $[a\,;\,b]$, dérivable sur $]a\,;\,b[$ et $f(a) = f(b)$. Ces hypothèses étant réunies, il existe $c \in \,]0\,;\,2[$ tel que $f'(c) = 0$, c'est-à-dire une tangente horizontale entre les deux bornes. Rien n'annonce que $c = 1$ ni que $f$ soit constante.

## Question

Quelle est la définition du nombre dérivé de $f$ en $a$ ?

- [ ] $f'(a)=\dfrac{f(a)}{a}$
- [x] $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$, si cette limite existe et est finie
- [ ] $f'(a)=f(a+1)-f(a)$
- [ ] $f'(a)=\lim\limits_{h\to0}\big(f(a+h)-f(a)\big)$

> C'est la limite du taux d'accroissement ; la dernière proposition vaut $0$ dès que $f$ est continue en $a$.

## Question

Pour $f(x)=x^2$ et $h\neq0$, que vaut le taux d'accroissement $\dfrac{f(3+h)-f(3)}{h}$ ?

- [ ] $6$
- [x] $6+h$
- [ ] $9+h$
- [ ] $h^2$

> $\dfrac{(3+h)^2-9}{h}=\dfrac{6h+h^2}{h}=6+h$, qui tend vers $6=f'(3)$.

## Question

Quelle est l'équation de la tangente à $\mathcal{C}_f$ au point d'abscisse $a$ ?

- [ ] $y=f'(a)\,x+f(a)$
- [x] $y=f'(a)(x-a)+f(a)$
- [ ] $y=f(a)(x-a)+f'(a)$
- [ ] $y=f'(x)(x-a)$

> La tangente passe par $A\big(a\,;f(a)\big)$ et a pour coefficient directeur $f'(a)$.

## Question

Quelle est la tangente à la courbe de $f(x)=x^3-3x$ au point d'abscisse $1$ ?

- [ ] $y=-2x$
- [x] $y=-2$
- [ ] $y=3x-5$
- [ ] $y=0$

> $f(1)=-2$ et $f'(x)=3x^2-3$ donne $f'(1)=0$ : la tangente est horizontale, $y=-2$.

## Question

Pourquoi la fonction $x\mapsto|x|$ n'est-elle pas dérivable en $0$ ?

- [ ] Elle n'est pas continue en $0$
- [x] Le taux d'accroissement tend vers $-1$ à gauche et vers $1$ à droite
- [ ] Elle n'est pas définie en $0$
- [ ] Sa dérivée en $0$ vaut $0$

> $\dfrac{|h|}{h}$ vaut $-1$ pour $h<0$ et $1$ pour $h>0$ : il n'y a pas de limite unique.

## Question

Quelle est la dérivée de $u\,v$ ?

- [ ] $u'v'$
- [x] $u'v+uv'$
- [ ] $u'v-uv'$
- [ ] $\dfrac{u'}{v'}$

> C'est la règle du produit.

## Question

Quelle est la dérivée de $\dfrac{u}{v}$ (avec $v\neq0$) ?

- [ ] $\dfrac{u'}{v'}$
- [x] $\dfrac{u'v-uv'}{v^2}$
- [ ] $\dfrac{u'v+uv'}{v^2}$
- [ ] $\dfrac{uv'-u'v}{v}$

> Attention à l'ordre au numérateur : $u'v-uv'$.

## Question

Si $f'(x)=0$ pour tout $x$ d'un intervalle $I$, que peut-on conclure ?

- [ ] $f$ est nulle sur $I$
- [x] $f$ est constante sur $I$
- [ ] $f$ est croissante sur $I$
- [ ] Rien

> C'est le théorème de la constante ; la constante n'est pas forcément $0$.

## Question

Quelles sont les hypothèses du théorème de Rolle sur $[a\,;b]$ ?

- [ ] $f$ continue sur $[a\,;b]$ seulement
- [x] $f$ continue sur $[a\,;b]$, dérivable sur $]a\,;b[$ et $f(a)=f(b)$
- [ ] $f$ dérivable sur $[a\,;b]$ et $f(a)\neq f(b)$
- [ ] $f'(a)=f'(b)=0$

> Il faut les trois hypothèses pour conclure qu'il existe $c\in\,]a\,;b[$ avec $f'(c)=0$.

## Question

Pour $g(x)=\dfrac13x^3-\dfrac32x^2+2$, on a $g(0)=2$ et $g(3)=-\dfrac52$. Le théorème de Rolle s'applique-t-il sur $[0\,;3]$ ?

- [ ] Oui, car $g$ est un polynôme
- [x] Non, car $g(0)\neq g(3)$
- [ ] Oui, car $g'(3)=0$
- [ ] Non, car $g$ n'est pas dérivable

> Continuité et dérivabilité sont acquises, mais la condition $g(a)=g(b)$ n'est pas remplie.

## Question

La fonction $f(x)=x^3$ vérifie $f'(0)=0$. Que peut-on en déduire ?

- [ ] $f$ admet un maximum en $0$
- [ ] $f$ admet un minimum en $0$
- [x] Rien sur un extremum : $f$ est croissante sur $\mathbb{R}$ et n'a pas d'extremum en $0$
- [ ] $f$ est constante

> $f'(x)=3x^2\geq0$ ne change pas de signe en $0$ : la condition $f'(a)=0$ est nécessaire, mais pas suffisante.

## Question

Pour $f(x)=\dfrac13x^3-x$, quels sont les extremums locaux ?

- [ ] Un minimum en $-1$ et un maximum en $1$
- [x] Un maximum $\dfrac23$ en $-1$ et un minimum $-\dfrac23$ en $1$
- [ ] Un seul extremum, en $0$
- [ ] Aucun

> $f'(x)=x^2-1=(x-1)(x+1)$ est positive, puis négative, puis positive.

## Question

On étudie $f(x)=x^2-2x-3$. Quel est son tableau de variations ?

- [ ] Croissante puis décroissante, maximum $-4$ en $1$
- [x] Décroissante sur $]-\infty\,;1]$, croissante sur $[1\,;+\infty[$, minimum $-4$ en $1$
- [ ] Croissante sur $\mathbb{R}$
- [ ] Décroissante sur $]-\infty\,;1]$, croissante sur $[1\,;+\infty[$, minimum $0$ en $1$

> $f'(x)=2(x-1)$ est négative puis positive, et $f(1)=1-2-3=-4$.

## Question

Dans un problème, on veut maximiser l'aire d'un rectangle de périmètre $40$ dont un côté mesure $x$. Sur quel intervalle étudie-t-on $x$ ?

- [ ] $\mathbb{R}$
- [x] $]0\,;20[$
- [ ] $]0\,;40[$
- [ ] $[0\,;+\infty[$

> Les deux côtés $x$ et $20-x$ doivent être strictement positifs.

## Question

Pour maximiser $A(x)=x(20-x)$ sur $]0\,;20[$, quelle valeur de $x$ convient ?

- [ ] $x=20$
- [x] $x=10$
- [ ] $x=5$
- [ ] $x=0$

> $A'(x)=20-2x$ s'annule en $10$ en passant du positif au négatif : l'aire est maximale pour un carré de côté $10$, et vaut $100$.

## Question

Soit $f$ dérivable en $a$. Quelle affirmation est toujours vraie ?

- [x] $f$ est continue en $a$
- [ ] $f'(a)\neq0$
- [ ] $f$ admet un extremum en $a$
- [ ] $f$ est croissante au voisinage de $a$

> Dérivable implique continue ; les autres affirmations dépendent de la fonction.
