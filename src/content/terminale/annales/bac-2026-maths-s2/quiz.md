---
titre: Quiz — BAC 2026 Mathématiques (S2, S4, S5)
demo: false
---

## Question

Le polynôme $P(z) = z^{3} - (4 + 11i)z^{2} + (-33 + 32i)z + 60 + 27i$ admet $3i$ comme racine. Quelles sont les racines de $g(z)$ tel que $P(z) = (z - 3i)g(z)$ ?

- [ ] $3i$ et $4 + 8i$, car ce sont les coefficients du quotient
- [ ] $2 + 4i$ et $-1 + 2i$, car ce sont les coefficients du discriminant réduit
- [x] $3 + 2i$ et $1 + 6i$, car $\Delta' = -3 - 4i = (1 - 2i)^{2}$
- [ ] $3 - 2i$ et $1 - 6i$, car les racines viennent par paires conjuguées

> La division euclidienne donne $g(z) = z^{2} + (-4 - 8i)z - 9 + 20i$, dont le discriminant réduit est $\Delta' = (-2 - 4i)^{2} - (-9 + 20i) = -3 - 4i = (1 - 2i)^{2}$. Les racines sont $\frac{(2 + 4i) \pm (1 - 2i)}{1}$, soit $3 + 2i$ et $1 + 6i$ — qui sont d'ailleurs les affixes de $A$ et $C$ de la question suivante. Les coefficients ne sont pas des racines, et les racines d'un polynôme à coefficients complexes n'ont pas forcément de conjuguée qui soit racine.

## Question

Dans le sondage, $p(A_1) = 0{,}47$ (déclare voter A), $p(A_2/A_1) = 0{,}9$ et $p(A_2/B_1) = 0{,}2$. Quelle est la probabilité qu'une personne choisie vote effectivement pour le candidat A ?

- [x] $0{,}529$, soit 529 chances sur 1000 : on confirme l'agent
- [ ] $0{,}423$, car on ne retient que les personnes qui disent vrai
- [ ] $0{,}47$, car c'est l'intention de vote déclarée
- [ ] $0{,}471$, car c'est la probabilité de voter pour B

> La formule des probabilités totales donne $p(A_2) = p(A_1)p(A_2/A_1) + p(B_1)p(A_2/B_1) = 0{,}47 \times 0{,}9 + 0{,}53 \times 0{,}2 = 0{,}423 + 0{,}106 = 0{,}529$. L'agent a donc raison. Les autres propositions oublient une branche de l'arbre ou confondent intention déclarée et vote réel.

## Question

Pour $x < 0$, $f(x) = x + \ln\left|\dfrac{3x - 3}{x + 1}\right|$. Que vaut $f'_g(0)$ et quelle est la nature de $f$ en 0 ?

- [ ] $f'_g(0) = -2\ln 3 + \dfrac{2}{3}$, donc $f$ est dérivable en 0
- [ ] $f'_g(0) = -1$, donc $f$ est dérivable en 0
- [x] $f'_g(0) = -1$ et $f'_d(0) = -2\ln 3 + \dfrac{2}{3} \simeq -1{,}53$, donc $f$ n'est pas dérivable en 0
- [ ] $f'_g(0) = 0$, donc $f$ admet un extremum en 0

> En $-1 < x < 0$, $f(x) = x + \ln 3 + \ln(1 - x) - \ln(1 + x)$, d'où $\dfrac{f(x) - f(0)}{x} = 1 - \dfrac{\ln(1 - x)}{-x} - \dfrac{\ln(1 + x)}{x} \to 1 - 1 - 1 = -1$. Comme la dérivée à droite supposée vaut $-2\ln 3 + \frac{2}{3} \simeq -1{,}53 \neq -1$, les deux dérivées latérales diffèrent : $f$ n'est pas dérivable en 0 (mais elle y est continue, avec un maximum).

## Question

Quelle est l'asymptote oblique de la courbe $(C_f)$ en $-\infty$ ?

- [ ] $y = x - \ln 3$, car on change le signe du logarithme
- [ ] $y = x + 3$, car $\ln 3$ vaut à peu près 3
- [x] $y = x + \ln 3$, car $f(x) - (x + \ln 3) = \ln\left(\dfrac{x - 1}{x + 1}\right) \to 0$
- [ ] $y = \ln 3$, car la courbe devient constante

> Pour $x < -1$ : $f(x) = x + \ln 3 + \ln\left(\frac{x - 1}{x + 1}\right)$ et $\lim\limits_{x \to -\infty}\ln\left(\frac{x - 1}{x + 1}\right) = \ln 1 = 0$. Donc $f(x) - (x + \ln 3) \to 0$, ce qui caractérise l'asymptote oblique $y = x + \ln 3$. La droite $y = x - \ln 3$ est l'asymptote de la courbe réciproque $h^{-1}$ (symétrie par rapport à $y = x$), et $\ln 3 \simeq 1{,}10$, pas 3.
