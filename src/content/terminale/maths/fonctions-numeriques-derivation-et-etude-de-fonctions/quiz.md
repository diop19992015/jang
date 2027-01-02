---
titre: "Quiz — Fonctions numériques : dérivation et étude de fonctions"
demo: false
---

## Question

Quelle est la dérivée de $f(x) = \sqrt{x^2 + 9}$ ?

- [ ] $\dfrac{1}{2\sqrt{x^2+9}}$
- [ ] $\dfrac{2x}{\sqrt{x^2+9}}$
- [ ] $\sqrt{2x}$
- [x] $\dfrac{x}{\sqrt{x^2+9}}$

> On pose $u(x) = x^2+9$ : $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}} = \dfrac{2x}{2\sqrt{x^2+9}} = \dfrac{x}{\sqrt{x^2+9}}$. Le facteur $2$ se simplifie : c'est la règle de la chaîne avec le facteur $u'$.

## Question

Soit $f(x) = x^3 + 2x$. Que vaut $(f^{-1})'(3)$ ?

- [ ] $\dfrac{1}{3}$
- [x] $\dfrac{1}{5}$
- [ ] $5$
- [ ] $\dfrac{1}{11}$

> $f(1) = 3$, donc $f^{-1}(3) = 1$. Or $f'(x) = 3x^2+2$ donc $f'(1) = 5$. Par le théorème de la réciproque, $(f^{-1})'(3) = \dfrac{1}{f'(1)} = \dfrac{1}{5}$. On évalue $f'$ en $1$, pas en $3$.

## Question

$f$ est continue sur $[1\,;\,3]$ et dérivable sur $]1\,;\,3[$ avec $f(1) = 2$ et $f(3) = 8$. Quelle affirmation est correcte ?

- [x] Il existe $\xi \in \,]1\,;\,3[$ tel que $f(3) - f(1) = 2f'(\xi)$
- [ ] Il existe $\xi \in \,]1\,;\,3[$ tel que $f(3) - f(1) = 6f'(\xi)$
- [ ] $f'(\xi) = 3$ pour tout $\xi$
- [ ] Le théorème des accroissements finis ne s'applique pas

> $f(3) - f(1) = 6$ et $b - a = 2$ : le théorème donne $6 = 2 f'(\xi)$, soit l'existence d'un $\xi$ tel que $f'(\xi) = 3$. Les hypothèses (continuité sur $[1\,;\,3]$, dérivabilité sur $]1\,;\,3[$) sont satisfaites.

## Question

Pour étudier $f(x) = \dfrac{x}{1+x^2}$, quelle est la bonne démarche pour le signe de $f'$ ?

- [x] Calculer $f'(x) = \dfrac{1-x^2}{(1+x^2)^2}$ puis conclure sur le signe de $1-x^2$
- [ ] Étudier le signe de $x$ et de $1+x^2$ séparément
- [ ] Dire que $f' > 0$ car $f$ est positive
- [ ] Le dénominateur étant positif, $f'$ n'a pas de zéro

> Le quotient donne $f'(x) = \dfrac{(1+x^2) - 2x^2}{(1+x^2)^2} = \dfrac{1-x^2}{(1+x^2)^2}$. Le dénominateur est toujours strictement positif : le signe de $f'$ est celui de $1-x^2$, négatif hors de $]-1\,;\,1[$. Donc $f$ croît sur $[-1\,;\,1]$ et décroît ailleurs.

## Question

Quelle est la dérivée de $f(x) = (x^2 + 1)^5$ ?

- [ ] $5(x^2 + 1)^4$
- [x] $10x(x^2 + 1)^4$
- [ ] $10x(x^2 + 1)^5$
- [ ] $2x(x^2 + 1)^4$

> $(u^5)' = 5u^4\,u'$ avec $u' = 2x$.

## Question

Quelle est la dérivée de $f(x) = \ln(2x + 3)$ sur $\left]-\dfrac{3}{2}\,;\,+\infty\right[$ ?

- [ ] $\dfrac{1}{2x + 3}$
- [x] $\dfrac{2}{2x + 3}$
- [ ] $2\ln(2x + 3)$
- [ ] $\dfrac{2x + 3}{2}$

> $(\ln(ax + b))' = \dfrac{a}{ax + b}$.

## Question

En utilisant la dérivée de la réciproque de l'exponentielle, que vaut $\ln'(b)$ pour $b > 0$ ?

- [ ] $e^{b}$
- [x] $\dfrac{1}{e^{\ln b}} = \dfrac{1}{b}$
- [ ] $\ln b$
- [ ] $b$

> $(f^{-1})'(b) = \dfrac{1}{f'(f^{-1}(b))}$ avec $f = \exp$.

## Question

Sur $[0\,;\,3]$, on sait que $|f'(x)| \leq 2$. Que peut-on affirmer ?

- [ ] $f(3) = f(0) + 6$
- [x] $|f(3) - f(0)| \leq 6$
- [ ] $f(3) \leq 2$
- [ ] $f$ est constante

> C'est l'inégalité des accroissements finis.

## Question

Que dit le théorème de Rolle ?

- [ ] Si $f(a) = f(b)$, alors $f$ est constante
- [x] Si $f$ est continue sur $[a\,;\,b]$, dérivable sur $]a\,;\,b[$ et $f(a) = f(b)$, il existe $c \in \,]a\,;\,b[$ tel que $f'(c) = 0$
- [ ] Toute fonction dérivable est croissante
- [ ] $f'(a) = f'(b)$ pour toute fonction

> C'est un cas particulier du théorème des accroissements finis.

## Question

Quand dit-on qu'une courbe admet un point d'inflexion en $a$ ?

- [ ] Quand $f'(a) = 0$
- [x] Quand la courbe traverse sa tangente en $a$, ce qui arrive si $f''$ s'annule en changeant de signe
- [ ] Quand $f(a) = 0$
- [ ] Quand $f$ n'est pas définie en $a$

> La convexité change en ce point.

## Question

Quel est le point d'inflexion de la courbe de $f(x) = x^3$ ?

- [ ] Le point $(1\,;\,1)$
- [x] L'origine $O(0\,;\,0)$
- [ ] Le point $(-1\,;\,-1)$
- [ ] Elle n'en a pas

> $f''(x) = 6x$ change de signe en $0$.

## Question

Quelle asymptote oblique admet la courbe de $f(x) = x + \dfrac{1}{x}$ en $+\infty$ ?

- [ ] $y = 1$
- [x] $y = x$
- [ ] $x = 0$
- [ ] $y = x + 1$

> $f(x) - x = \dfrac{1}{x}$ tend vers $0$.

## Question

Quel est le maximum de $f(x) = x\,e^{-x}$ sur $\mathbb{R}$ ?

- [ ] $1$, atteint en $x = 0$
- [x] $\dfrac{1}{e}$, atteint en $x = 1$
- [ ] $e$, atteint en $x = 1$
- [ ] Elle n'a pas de maximum

> $f'(x) = (1 - x)e^{-x}$ change de signe en $1$.

## Question

À quelle condition la tangente en $a$ à la courbe de $f$ est-elle parallèle à l'axe des abscisses ?

- [ ] $f(a) = 0$
- [x] $f'(a) = 0$
- [ ] $f''(a) = 0$
- [ ] $f'(a) = 1$

> Le coefficient directeur de la tangente est $f'(a)$.

## Question

Comment prouver que le point $\Omega(a\,;\,b)$ est centre de symétrie de la courbe de $f$ ?

- [ ] En montrant que $f(a) = b$
- [x] En montrant que $f(2a - x) + f(x) = 2b$ pour tout $x$ du domaine
- [ ] En montrant que $f'(a) = 0$
- [ ] En montrant que $f(-x) = f(x)$

> Le domaine doit lui aussi être symétrique par rapport à $a$.

## Question

Si $f''(x) > 0$ sur un intervalle, comment est la courbe sur cet intervalle ?

- [ ] Au-dessous de ses tangentes
- [x] Au-dessus de ses tangentes : la fonction est convexe
- [ ] Rectiligne
- [ ] Décroissante obligatoirement

> Exemple : la fonction exponentielle.

## Question

Quelle est la dérivée de $f(x) = \cos(3x^2)$ ?

- [ ] $-\sin(3x^2)$
- [x] $-6x\sin(3x^2)$
- [ ] $6x\sin(3x^2)$
- [ ] $-3\sin(6x)$

> $(\cos u)' = -u'\sin u$ avec $u = 3x^2$ et $u' = 6x$.

## Question

Par le théorème des accroissements finis appliqué à $\ln$ sur $[1\,;\,1{,}5]$, quel encadrement obtient-on ?

- [ ] $0 \leq \ln 1{,}5 \leq \dfrac13$
- [x] $\dfrac13 \leq \ln 1{,}5 \leq \dfrac12$
- [ ] $\dfrac12 \leq \ln 1{,}5 \leq 1$
- [ ] $1 \leq \ln 1{,}5 \leq \dfrac32$

> $\ln 1{,}5 = \dfrac{0{,}5}{\xi}$ avec $1 < \xi < 1{,}5$, donc $\dfrac{0{,}5}{1{,}5} < \ln 1{,}5 < 0{,}5$.

## Question

À quelle condition la droite $x = a$ est-elle axe de symétrie de la courbe de $f$ ?

- [ ] $f(a) = 0$
- [x] Pour tout $x$ de $D_f$, $2a - x \in D_f$ et $f(2a - x) = f(x)$
- [ ] $f(2a - x) + f(x) = 0$
- [ ] $f'(a) = 1$

> Les points d'abscisses $x$ et $2a - x$ sont symétriques par rapport à la droite $x = a$ et doivent avoir la même ordonnée.

## Question

Soit $f(x) = \dfrac{2x^2 + 1}{x^2 + 3}$. Quelle est l'asymptote de sa courbe en $+\infty$ ?

- [ ] $y = 0$
- [x] $y = 2$
- [ ] $y = 2x$
- [ ] $y = \dfrac13$

> Numérateur et dénominateur ont le même degré : la limite est le quotient des coefficients dominants, $\dfrac21 = 2$.
