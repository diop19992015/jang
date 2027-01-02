---
titre: Quiz — Limite et continuité
demo: false
---

## Question

Que vaut $\lim\limits_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ ?

- [ ] $0$
- [ ] Le nombre $0/0$ n'est pas défini, donc la limite n'existe pas
- [x] $6$
- [ ] $3$

> Pour $x = 3$, on obtient la forme indéterminée $\frac{0}{0}$ : la substitution est interdite. On factorise $x^2 - 9 = (x-3)(x+3)$, puis on simplifie par $x-3$ (possible car $x \neq 3$ au voisinage de $3$) : la limite vaut $3 + 3 = 6$.

## Question

$f$ est définie par $f(x) = \dfrac{x^2 - 4}{x - 2}$ si $x \neq 2$ et $f(2) = 5$. Que peut-on dire ?

- [x] $f$ est discontinue en $2$ car $\lim_{x \to 2} f(x) = 4 \neq 5 = f(2)$.
- [ ] $f$ est continue en $2$ car $f(2)$ existe.
- [ ] $f$ est continue en $2$ car la limite existe.
- [ ] $f$ est discontinue en $2$ car la limite n'existe pas.

> La continuité en $a$ exige les trois conditions : $f(a)$ existe, la limite existe, et $\lim_{x \to a} f(x) = f(a)$. Ici $f(x) = x + 2$ pour $x \neq 2$, donc la limite vaut $4$, qui diffère de $f(2) = 5$ : la troisième condition échoue.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{2x^2 + 5}{3x^2 - 1}$ ?

- [ ] $+\infty$
- [ ] $0$
- [ ] $\dfrac{5}{-1}$
- [x] $\dfrac{2}{3}$

> On divise tous les termes par $x^2$ (la plus haute puissance) : la limite vaut le quotient des coefficients de $x^2$, à savoir $\dfrac{2}{3}$. En effet $\lim \frac{5}{x^2} = 0$ et $\lim \frac{-1}{x^2} = 0$.

## Question

Quelle est la condition pour que $\lim\limits_{x \to a} f(x)$ existe ?

- [ ] Que $f(a)$ existe.
- [ ] Que $f$ soit dérivable en $a$.
- [ ] Que $f$ soit définie autour de $a$ et $f(a) = 0$.
- [x] Que les limites à gauche et à droite existent et soient égales.

> $\lim_{x \to a} f(x)$ existe si et seulement si $\lim_{x \to a^-} f(x)$ et $\lim_{x \to a^+} f(x)$ existent et sont **égales**. La valeur $f(a)$ n'importe pas, et la dérivabilité est une notion plus forte qui n'est pas nécessaire.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac1x$ ?

- [ ] $+\infty$
- [x] $0$
- [ ] $1$
- [ ] Elle n'existe pas

> Plus $x$ est grand, plus $\dfrac1x$ est proche de $0$.

## Question

Que vaut $\lim\limits_{x\to0^+}\dfrac1x$ ?

- [ ] $0$
- [x] $+\infty$
- [ ] $-\infty$
- [ ] $1$

> Pour $x>0$ très proche de $0$, $\dfrac1x$ est positif et très grand.

## Question

Que vaut $\lim\limits_{x\to2}(x^2-3x+5)$ ?

- [ ] $5$
- [x] $3$
- [ ] $0$
- [ ] $+\infty$

> Pour un polynôme, la limite en $a$ est $P(a)=4-6+5=3$.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{2x^3-x}{4x^3+5}$ ?

- [ ] $0$
- [x] $\dfrac12$
- [ ] $2$
- [ ] $+\infty$

> Même degré : rapport des coefficients dominants, $\dfrac24=\dfrac12$.

## Question

Que vaut $\lim\limits_{x\to+\infty}\dfrac{x+1}{x^2+3}$ ?

- [x] $0$
- [ ] $1$
- [ ] $+\infty$
- [ ] $\dfrac13$

> Le degré du dénominateur est plus grand : la limite est $0$.

## Question

Laquelle de ces formes est indéterminée ?

- [ ] $\dfrac{2}{+\infty}$
- [x] $\dfrac{0}{0}$
- [ ] $+\infty+\infty$
- [ ] $3\times(+\infty)$

> Les trois autres donnent respectivement $0$, $+\infty$ et $+\infty$.

## Question

Que vaut $\lim\limits_{x\to1}\dfrac{x^3-1}{x-1}$ ?

- [ ] $0$
- [x] $3$
- [ ] $1$
- [ ] Elle n'existe pas

> $x^3-1=(x-1)(x^2+x+1)$, donc pour $x\neq1$ le quotient vaut $x^2+x+1$, qui tend vers $3$.

## Question

Pour $h(x)=\dfrac{|x|}{x}$, que vaut $\lim\limits_{x\to0^-}h(x)$ ?

- [x] $-1$
- [ ] $1$
- [ ] $0$
- [ ] $-\infty$

> Pour $x<0$, $|x|=-x$, donc $h(x)=-1$.

## Question

La limite de $h(x)=\dfrac{|x|}{x}$ en $0$ existe-t-elle ?

- [ ] Oui, elle vaut $0$
- [ ] Oui, elle vaut $1$
- [x] Non, car les limites à gauche ($-1$) et à droite ($1$) sont différentes
- [ ] Non, car $h$ n'est pas définie en $0$

> Une fonction peut avoir une limite en un point où elle n'est pas définie ; ici, c'est la différence des limites à gauche et à droite qui l'empêche.

## Question

Que vaut $\lim\limits_{x\to1^+}\dfrac{2x}{x-1}$ ?

- [ ] $2$
- [x] $+\infty$
- [ ] $-\infty$
- [ ] $0$

> Le numérateur tend vers $2>0$, le dénominateur tend vers $0$ en restant positif.

## Question

Quelles sont les conditions pour que $f$ soit continue en $a$ ?

- [ ] $f(a)$ existe
- [ ] La limite de $f$ en $a$ existe
- [x] $f(a)$ existe, la limite de $f$ en $a$ existe, et elles sont égales
- [ ] $f$ est dérivable en $a$

> Les trois conditions sont nécessaires.

## Question

Sur quel ensemble une fonction polynôme est-elle continue ?

- [ ] Sur $]0\,;+\infty[$
- [x] Sur $\mathbb{R}$
- [ ] Seulement sur les intervalles fermés
- [ ] Nulle part

> Les polynômes sont continus (et même dérivables) sur $\mathbb{R}$.

## Question

On pose $f(x)=\dfrac{x^2-4}{x-2}$ pour $x\neq2$. Quelle valeur faut-il donner à $f(2)$ pour rendre $f$ continue en $2$ ?

- [ ] $0$
- [x] $4$
- [ ] $2$
- [ ] $5$

> La limite en $2$ vaut $4$ : poser $f(2)=4$ prolonge $f$ par continuité.

## Question

$f$ est continue sur $[0\,;1]$, avec $f(0)=-1$ et $f(1)=1$. Que garantit le théorème des valeurs intermédiaires ?

- [ ] $f$ est croissante
- [x] L'équation $f(x)=0$ a au moins une solution dans $]0\,;1[$
- [ ] L'équation $f(x)=0$ a exactement une solution
- [ ] $f\left(\dfrac12\right)=0$

> $0$ est strictement compris entre $-1$ et $1$. L'unicité demanderait en plus la stricte monotonie.

## Question

Que faut-il ajouter au théorème des valeurs intermédiaires pour obtenir une solution **unique** ?

- [ ] La dérivabilité
- [x] La stricte monotonie de $f$ sur l'intervalle
- [ ] La parité de $f$
- [ ] Que $f(a)=0$

> Une fonction strictement monotone prend chaque valeur au plus une fois.

## Question

Si $g(x)\leq f(x)\leq h(x)$ au voisinage de $a$ et $\lim g=\lim h=L$, que vaut $\lim f$ ?

- [ ] $0$
- [x] $L$
- [ ] On ne peut rien dire
- [ ] $2L$

> C'est le théorème d'encadrement, dit « des gendarmes ».
