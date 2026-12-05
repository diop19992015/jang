---
titre: Nombre dérivé, tangente et variations
difficulte: 1
type: entrainement
indices:
  - Développe $(2 + h)^2 - 4$ avant de factoriser par $h$.
  - Pour la tangente, il te faut $f'(a)$ et $f(a)$ avec $a = -1$.
  - Factorise $f'(x) = 3x^2 - 12x$ puis remplis le tableau de signes.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = x^3 - 6x^2 + 5.
$$

1. Calculer $\dfrac{f(2 + h) - f(2)}{h}$ puis en déduire $f'(2)$.
2. Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $-1$.
3. Calculer $f'(x)$, factoriser $f'(x)$, puis dresser le tableau de variations de $f$.
4. En déduire l’ensemble des solutions de l’équation $f(x) = 0$ dans $[0\,;\,6]$ au moyen du théorème des valeurs intermédiaires, en justifiant soigneusement.

## Solution

**1. Nombre dérivé en $2$.**

D’abord :
$$
f(2 + h) = (2 + h)^3 - 6(2 + h)^2 + 5.
$$
On calcule les développements :
$$
(2 + h)^3 = 8 + 12h + 6h^2 + h^3, \qquad (2 + h)^2 = 4 + 4h + h^2.
$$
Donc
$$
f(2 + h) = 8 + 12h + 6h^2 + h^3 - 6(4 + 4h + h^2) + 5 = 8 + 12h + 6h^2 + h^3 - 24 - 24h - 6h^2 + 5,
$$
soit
$$
f(2 + h) = h^3 - 12h - 11.
$$
Or $f(2) = 8 - 24 + 5 = -11$. Ainsi :
$$
\frac{f(2 + h) - f(2)}{h} = \frac{h^3 - 12h - 11 + 11}{h} = \frac{h^3 - 12h}{h} = h^2 - 12 \quad (h \neq 0).
$$
Quand $h \to 0$, ce quotient tend vers $-12$ :
$$
\boxed{f'(2) = -12}
$$

**2. Tangente en $a = -1$.**

$f(-1) = -1 - 6 + 5 = -2$, donc le point de tangence est $A(-1\,;\,-2)$.

$f'(x) = 3x^2 - 12x$, donc $f'(-1) = 3 + 12 = 15$.

L’équation de $T$ est :
$$
y = f'(-1)(x + 1) + f(-1) = 15(x + 1) - 2,
$$
soit
$$
\boxed{T:\ y = 15x + 13}
$$

**3. Variations de $f$.**

$f$ est un polynôme, donc dérivable sur $\mathbb{R}$ :
$$
f'(x) = 3x^2 - 12x = 3x(x - 4).
$$
Les facteurs $3x$ et $x - 4$ s’annulent en $0$ et $4$ :
- $f'(x) > 0$ sur $]-\infty\,;\,0[$ et sur $]4\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]0\,;\,4[$.

| $x$ | $-\infty$ | | $0$ | | $4$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $5$ | $\searrow$ | $-27$ | $\nearrow$ | $+\infty$ |

Valeurs : $f(0) = 5$, $f(4) = 64 - 96 + 5 = -27$. Limites : $f(x) \to \mp\infty$ aux bornes (terme dominant $x^3$).

**4. Existence d’une solution dans $[0\,;\,6]$.**

$f$ est un polynôme : continue sur $\mathbb{R}$, donc sur $[0\,;\,6]$. Calculs :
$$
f(0) = 5 > 0, \qquad f(6) = 216 - 216 + 5 = 5 > 0.
$$
Les deux bornes sont positives : le TVI direct ne s’applique pas sur $[0\,;\,6]$ entier. En revanche, le tableau de variations donne $f(4) = -27 < 0$, et $f$ est continue sur $[0\,;\,4]$.

Or $f(0) = 5 > 0$ et $f(4) = -27 < 0$ : signes contraires, donc d’après le TVI, il existe $c_1 \in \,]0\,;\,4[$ tel que $f(c_1) = 0$.

De même, $f(4) = -27 < 0$ et $f(6) = 5 > 0$ : d’après le TVI, il existe $c_2 \in \,]4\,;\,6[$ tel que $f(c_2) = 0$.

Comme $f$ est strictement décroissante sur $[0\,;\,4]$ et strictement croissante sur $[4\,;\,6]$, ces deux solutions sont **uniques** sur chaque intervalle : l’équation $f(x) = 0$ admet **exactement deux solutions** dans $[0\,;\,6]$, l’une dans $]0\,;\,4[$, l’autre dans $]4\,;\,6[$.

:::remarque Réflexe de vérification
Le nombre de solutions ne se lit jamais « à l’œil » : on combine TVI (existence) et monotonie (unicité). C’est exactement la rédaction attendue par le correcteur.
:::
