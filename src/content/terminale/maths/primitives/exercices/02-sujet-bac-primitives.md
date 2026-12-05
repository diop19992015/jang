---
titre: Sujet type BAC — Calcul de primitives et applications
difficulte: 3
type: bac
annee: 2023
indices:
  - Applique d'abord le tableau des primitives usuelles, puis la linéarité.
  - Pour une condition initiale : calcule la générale avec K, puis détermine K.
  - Pour l'encadrement, cherche des majorations et minorations simples de l'intégrande sur l'intervalle.
---

## Énoncé

On note $\displaystyle\int f(x)\, dx$ une primitive de la fonction $f$.

**Partie A — Calcul de primitives**

Calculer, sur l'ensemble où les fonctions sont définies, une primitive des fonctions suivantes :

1. $f_1(x) = 6x^2 - 4x + 5$ ;
2. $f_2(x) = 3e^{2x} + \dfrac{2}{x}$ (sur $]0\,;+\infty[$) ;
3. $f_3(x) = \dfrac{x}{\sqrt{1+x^2}}$.

**Partie B — Primitive particulière**

4. Déterminer la primitive $F$ de la fonction $f(x) = 3x^2 e^{x^3}$ telle que $F(0) = 2$.
5. Résoudre dans $\mathbb{R}$ l'équation $F(x) = -1$, où $F$ est la fonction déterminée à la question 4.

**Partie C — Encadrement et interprétation physique**

6. Encadrer la valeur de $\displaystyle\int_0^1 \big(x^2 + 1\big)\, dx$ en utilisant le fait que, pour tout $x \in [0\,;\,1]$, on a $0 \leq x^2 \leq 1$. Calculer ensuite exactement cette intégrale et vérifier la cohérence des résultats.

7. Un mobile se déplace sur une droite graduée en mètres. Sa vitesse au moment $t$ (en secondes) est $v(t) = 3t^2 + 1$. Au instant $t = 0$, il se trouve en $x = 2$ m.
   - Déterminer la position $x(t)$ du mobile au moment $t$.
   - Calculer le déplacement du mobile entre $t = 1$ s et $t = 2$ s.

## Solution

**Partie A**

**1.** On utilise la linéarité et la formule $\displaystyle\int x^n\, dx = \dfrac{x^{n+1}}{n+1}$ :

$$
\int \big(6x^2 - 4x + 5\big)\, dx = 6\cdot\frac{x^3}{3} - 4\cdot\frac{x^2}{2} + 5x + K = 2x^3 - 2x^2 + 5x + K,
$$

où $K$ est un réel quelconque.

Vérification : $\left(2x^3 - 2x^2 + 5x + K\right)' = 6x^2 - 4x + 5$ ✓.

**2.** On sépare les deux termes et on applique $\displaystyle\int e^{kx}\, dx = \dfrac{1}{k}e^{kx}$ ainsi que $\displaystyle\int \dfrac{1}{x}\, dx = \ln|x|$ :

$$
\int \left(3e^{2x} + \frac{2}{x}\right) dx = 3\cdot\frac{e^{2x}}{2} + 2\ln|x| + K = \frac{3}{2}e^{2x} + 2\ln x + K
$$

sur $]0\,;+\infty[$ (la valeur absolue est inutile puisque $x > 0$).

Vérification : $\left(\dfrac{3}{2}e^{2x} + 2\ln x\right)' = \dfrac{3}{2}\cdot 2e^{2x} + \dfrac{2}{x} = 3e^{2x} + \dfrac{2}{x}$ ✓.

**3.** On reconnaît la forme $\displaystyle\int \frac{u'}{2\sqrt{u}}\, dx = \sqrt{u} + K$ avec $u(x) = 1+x^2$ : ici $u'(x) = 2x$ et

$$
\frac{x}{\sqrt{1+x^2}} = \frac{1}{2}\cdot\frac{2x}{\sqrt{1+x^2}} = \frac{u'(x)}{2\sqrt{u(x)}}.
$$

Donc

$$
\int \frac{x}{\sqrt{1+x^2}}\, dx = \sqrt{1+x^2} + K.
$$

Vérification : $\left(\sqrt{1+x^2}\right)' = \dfrac{1}{2\sqrt{1+x^2}} \times 2x = \dfrac{x}{\sqrt{1+x^2}}$ ✓.

**Partie B**

**4.** On reconnaît la forme $\displaystyle\int e^u u'\, dx = e^u + K$ avec $u(x) = x^3$ : $u'(x) = 3x^2$, donc $f(x) = e^{x^3}\cdot 3x^2 = u'(x)\,e^{u(x)}$.

La générale des primitives est

$$
F(x) = e^{x^3} + K, \qquad K \in \mathbb{R}.
$$

Condition $F(0) = 2$ :

$$
F(0) = e^0 + K = 1 + K = 2 \quad \Longrightarrow \quad K = 1.
$$

Donc

$$
F(x) = e^{x^3} + 1.
$$

Vérification : $F'(x) = 3x^2 e^{x^3} = f(x)$ ✓ et $F(0) = 1 + 1 = 2$ ✓.

**5.** L'équation $F(x) = -1$ s'écrit

$$
e^{x^3} + 1 = -1 \quad \Longleftrightarrow \quad e^{x^3} = -2.
$$

Or, pour tout réel $x$, $e^{x^3} > 0$ : la valeur $-2$ ne peut pas être atteinte. L'équation $F(x) = -1$ **n'admet aucune solution dans $\mathbb{R}$**.

Remarque : de même, $F(x) \geq 1 > 0$ pour tout $x$, ce qui prouve d'un coup d'œil l'absence de solution pour tout réel $c < 1$.

**Partie C**

**6.** Pour tout $x \in [0\,;\,1]$, $0 \leq x^2 \leq 1$, donc en ajoutant $1$ :

$$
1 \leq x^2 + 1 \leq 2 \quad \text{sur } [0\,;\,1].
$$

La fonction $x \mapsto x^2+1$ est intégrable et l'intervalle $[0\,;\,1]$ a pour longueur $1$, donc

$$
1 \times 1 \leq \int_0^1 \big(x^2+1\big)\, dx \leq 2 \times 1, \qquad \text{soit} \qquad 1 \leq \int_0^1 \big(x^2+1\big)\, dx \leq 2.
$$

Calcul exact par une primitive ($F(x) = \dfrac{x^3}{3} + x$) :

$$
\int_0^1 \big(x^2+1\big)\, dx = F(1) - F(0) = \left(\frac{1}{3} + 1\right) - 0 = \frac{4}{3} \approx 1{,}33.
$$

La valeur $\dfrac{4}{3}$ appartient bien à l'intervalle $[1\,;\,2]$ : l'encadrement est cohérent.

**7.** La position est une primitive de la vitesse : $x'(t) = v(t) = 3t^2 + 1$.

$$
x(t) = \int (3t^2 + 1)\, dt = t^3 + t + K.
$$

Condition $x(0) = 2$ : $x(0) = 0 + 0 + K = 2$, donc $K = 2$ et

$$
x(t) = t^3 + t + 2 \ \text{(mètres)}.
$$

Le déplacement entre $t = 1$ et $t = 2$ est

$$
x(2) - x(1) = \big(8 + 2 + 2\big) - \big(1 + 1 + 2\big) = 12 - 4 = 8 \text{ m}.
$$

Le mobile avance donc de $8$ mètres pendant cette seconde ; comme $v(t) = 3t^2+1 > 0$, il se déplace toujours dans le sens croissant, le déplacement et la distance parcourue coïncident.

:::remarque Barème indicatif (10 points)
Partie A : 4 points ($1 + 1{,}5 + 1{,}5$). Partie B : 3 points ($2 + 1$). Partie C : 3 points ($1{,}5 + 1{,}5$). L'oubli de la constante $K$ ou de la vérification par dérivée fait perdre le point associé à chaque question ; la condition initiale mal traitée ($K$ confondu avec la valeur $b$ de la condition) annule la question 4.
:::
