---
titre: "Quiz — Fonctions numériques : rappels et compléments"
demo: false
---

## Question

La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ peut-elle être prolongée par continuité en $x = 2$ ?

- [ ] Non, elle est discontinue partout
- [ ] Oui, en posant $f(2) = 0$
- [x] Oui, en posant $f(2) = 4$
- [ ] Non, sa limite en 2 est infinie

> Pour $x \neq 2$ : $f(x) = \dfrac{(x-2)(x+2)}{x-2} = x + 2$, donc $\lim\limits_{x \to 2} f(x) = 4$. Poser $f(2) = 4$ rend la fonction continue en $2$ (c'est un prolongement par continuité).

## Question

Peut-on appliquer le théorème des valeurs intermédiaires à $f(x) = \dfrac{1}{x}$ sur $[-1\,;\,1]$ pour montrer qu'il existe $c$ tel que $f(c) = 0$ ?

- [ ] Oui, car $f(-1) < 0 < f(1)$
- [ ] Non, car $f$ ne s'annule jamais
- [x] Non, car $f$ n'est pas continue sur $[-1\,;\,1]$ (elle n'est pas définie en 0)
- [ ] Oui, car $f$ est une fonction usuelle

> Le TVI exige la **continuité sur tout l'intervalle**. Or $f$ n'est pas définie en $0 \in [-1\,;\,1]$ : l'hypothèse principale du théorème n'est pas vérifiée, on ne peut rien conclure.

## Question

$f(x) = x^3 + x$ est strictement croissante sur $\mathbb{R}$. Que vaut $f^{-1}(10)$ ?

- [ ] $10$
- [ ] $\sqrt[3]{10}$
- [ ] $\dfrac{1}{2}$
- [x] $2$

> On cherche $x$ tel que $x^3 + x = 10$ : $x = 2$ car $8 + 2 = 10$. Donc $f^{-1}(10) = 2$. Comme $f$ est strictement croissante, la solution est unique.

## Question

Pour prolonger par continuité en 0 la fonction $g(x) = \dfrac{e^x - 1}{x}$ ($x \neq 0$), quelle valeur prendre ?

- [ ] $0$
- [ ] $e$
- [x] $1$
- [ ] La limite n'existe pas

> Limite remarquable : $\lim\limits_{x \to 0} \dfrac{e^x - 1}{x} = 1$. Poser $g(0) = 1$ rend $g$ continue en $0$ — c'est exactement la définition du prolongement par continuité.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{\sin(3x)}{x}$ ?

- [ ] $1$
- [x] $3$
- [ ] $0$
- [ ] $\dfrac{1}{3}$

> $\dfrac{\sin 3x}{x} = 3 \times \dfrac{\sin 3x}{3x}$.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{e^{2x} - 1}{x}$ ?

- [ ] $1$
- [x] $2$
- [ ] $0$
- [ ] $e^{2}$

> $\dfrac{e^{2x} - 1}{x} = 2 \times \dfrac{e^{2x} - 1}{2x}$.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{\ln(1 + 2x)}{x}$ ?

- [ ] $1$
- [x] $2$
- [ ] $0$
- [ ] $\ln 2$

> On pose $X = 2x$.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x^2}$ ?

- [ ] $0$
- [x] $\dfrac{1}{2}$
- [ ] $1$
- [ ] $2$

> $1 - \cos x = 2\sin^2\dfrac{x}{2}$.

## Question

Quelle est la réciproque de $f(x) = 2x + 1$ ?

- [ ] $f^{-1}(x) = 2x - 1$
- [x] $f^{-1}(x) = \dfrac{x - 1}{2}$
- [ ] $f^{-1}(x) = \dfrac{1}{2x + 1}$
- [ ] $f^{-1}(x) = \dfrac{x + 1}{2}$

> On résout $y = 2x + 1$ en $x$.

## Question

Comment sont placées les courbes de $f$ et de $f^{-1}$ dans un repère orthonormé ?

- [ ] Symétriques par rapport à l'axe des abscisses
- [x] Symétriques par rapport à la droite d'équation $y = x$
- [ ] Symétriques par rapport à l'origine
- [ ] Confondues

> Le point $(a\,;\,b)$ de $\mathcal{C}_f$ correspond au point $(b\,;\,a)$ de $\mathcal{C}_{f^{-1}}$.

## Question

$f$ est continue et strictement croissante sur $[a\,;\,b]$. Quelle est l'image de cet intervalle ?

- [ ] $[f(b)\,;\,f(a)]$
- [x] $[f(a)\,;\,f(b)]$
- [ ] $\mathbb{R}$
- [ ] $[a\,;\,b]$

> Toute valeur entre $f(a)$ et $f(b)$ est atteinte une seule fois.

## Question

Quelle valeur faut-il donner en $0$ pour prolonger par continuité $x \mapsto \dfrac{\sin x}{x}$ ?

- [ ] $0$
- [x] $1$
- [ ] $\pi$
- [ ] On ne peut pas la prolonger

> C'est la limite de référence en $0$.

## Question

Que peut-on dire d'une fonction continue sur un segment $[a\,;\,b]$ ?

- [ ] Elle est forcément croissante
- [x] Elle est bornée et atteint son minimum et son maximum
- [ ] Elle s'annule forcément
- [ ] Elle est forcément dérivable

> Son image est un segment.

## Question

Par dichotomie, on encadre une solution dans $[0\,;\,1]$. Quelle est l'amplitude de l'encadrement après 10 étapes ?

- [ ] $\dfrac{1}{10}$
- [x] $\dfrac{1}{1\,024}$
- [ ] $\dfrac{1}{100}$
- [ ] $\dfrac{1}{20}$

> L'amplitude est divisée par $2$ à chaque étape : $2^{-10}$.

## Question

Sur quel ensemble la fonction racine carrée est-elle continue ?

- [ ] $\mathbb{R}$
- [x] $[0\,;\,+\infty[$
- [ ] $]0\,;\,+\infty[$ seulement
- [ ] $]-\infty\,;\,0]$

> Elle est continue en $0$, mais pas dérivable en $0$.

## Question

Combien de solutions réelles l'équation $x^3 + x - 1 = 0$ possède-t-elle ?

- [ ] Aucune
- [x] Une seule
- [ ] Deux
- [ ] Trois

> $f(x) = x^3 + x - 1$ est strictement croissante sur $\mathbb{R}$ et va de $-\infty$ à $+\infty$.

## Question

La fonction $f(x) = \dfrac{1}{x}$ peut-elle être prolongée par continuité en $0$ ?

- [ ] Oui, en posant $f(0) = 0$
- [ ] Oui, en posant $f(0) = 1$
- [x] Non, car elle n'a pas de limite finie en $0$
- [ ] Oui, en posant $f(0) = +\infty$

> $\lim\limits_{x \to 0^-} \dfrac1x = -\infty$ et $\lim\limits_{x \to 0^+} \dfrac1x = +\infty$ : un prolongement par continuité exige une limite **finie**.

## Question

$f$ est continue et strictement décroissante sur $]0\,;\,+\infty[$, avec $\lim\limits_{x \to 0^+} f(x) = +\infty$ et $\lim\limits_{x \to +\infty} f(x) = 1$. Quelle est l'image $f(]0\,;\,+\infty[)$ ?

- [ ] $]-\infty\,;\,1[$
- [x] $]1\,;\,+\infty[$
- [ ] $[1\,;\,+\infty[$
- [ ] $\mathbb{R}$

> Pour une fonction décroissante, les bornes s'échangent : l'image va de la limite en $+\infty$ (exclue) à la limite en $0^+$.

## Question

Soit $f(x) = x^3 - 3x$. Combien de solutions l'équation $f(x) = -1$ a-t-elle dans $[0\,;\,2]$ ?

- [ ] Aucune
- [ ] Une seule
- [x] Deux
- [ ] Trois

> $f$ décroît de $0$ à $-2$ sur $[0\,;\,1]$, puis croît de $-2$ à $2$ sur $[1\,;\,2]$ : la valeur $-1$ est atteinte une fois sur chacun de ces intervalles.

## Question

Si $f$ est continue et strictement croissante sur $I$, comment est sa réciproque $f^{-1}$ sur $f(I)$ ?

- [ ] Strictement décroissante
- [x] Continue et strictement croissante
- [ ] Constante
- [ ] Pas forcément continue

> C'est le théorème de la bijection : $f^{-1}$ est continue et a le même sens de variation que $f$.
