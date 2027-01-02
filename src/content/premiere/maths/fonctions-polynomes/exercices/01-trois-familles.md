---
titre: Parabole, trilobe et bicarrée
difficulte: 1
type: entrainement
indices:
  - Pour le second degré, commence par $\Delta$ puis trouve le sommet avec $x_S = -\dfrac{b}{2a}$.
  - Pour le troisième degré, factorise $f'(x)$ en extrayant le facteur commun.
  - Pour la bicarrée, pose $t = x^2 \geq 0$ et rappelle-toi que chaque $t > 0$ donne deux valeurs de $x$.
---

## Énoncé

**Partie A — Second degré**

Soit $f(x) = x^2 - 6x + 5$.

1. Calculer $\Delta$ et factoriser $f(x)$.
2. Déterminer le sommet de la parabole et l’axe de symétrie.
3. Résoudre $f(x) \geq 0$.

**Partie B — Troisième degré**

Soit $g(x) = x^3 - 3x^2$.

4. Calculer $g'(x)$, le factoriser et dresser le tableau de variations de $g$.
5. Donner le nombre de solutions de $g(x) = -4$ en justifiant.

**Partie C — Bicarrée**

Soit $h(x) = x^4 - 10x^2 + 9$.

6. Poser $t = x^2$, factoriser $h$ à l’aide de $t$, puis donner toutes les racines réelles de $h$.

## Solution

**Partie A**

**1.** $a = 1$, $b = -6$, $c = 5$ :
$$
\Delta = 36 - 20 = 16 > 0, \qquad \sqrt{\Delta} = 4.
$$
Racines : $x_1 = \dfrac{6 - 4}{2} = 1$ et $x_2 = \dfrac{6 + 4}{2} = 5$. Donc
$$
f(x) = (x - 1)(x - 5).
$$

**2.** Sommet : $x_S = -\dfrac{b}{2a} = \dfrac{6}{2} = 3$ et
$$
f(3) = 9 - 18 + 5 = -4.
$$
Sommet $S(3\,;\,-4)$ ; axe de symétrie : la droite verticale $x = 3$. Comme $a = 1 > 0$, c’est un **minimum**.

**3.** Comme $a > 0$ et $\Delta > 0$, $f(x) \geq 0$ **en dehors** des racines (le trinôme est positif quand on s’éloigne des racines) :
$$
f(x) \geq 0 \iff x \leq 1 \ \text{ou} \ x \geq 5, \quad \text{c'est-à-dire} \ x \in \,]-\infty\,;\,1\,] \cup [\,5\,;\,+\infty[.
$$
Les bornes sont incluses car $f(1) = f(5) = 0$.

**Partie B**

**4.** $g$ est un polynôme :
$$
g'(x) = 3x^2 - 6x = 3x(x - 2).
$$
Zéros : $x = 0$ et $x = 2$. Signes : $g'(x) > 0$ sur $]-\infty\,;\,0[$ et $]2\,;\,+\infty[$ ; $g'(x) < 0$ sur $]0\,;\,2[$.

Valeurs : $g(0) = 0$ et $g(2) = 8 - 12 = -4$. Limites : $g(x) \to -\infty$ en $-\infty$ et $g(x) \to +\infty$ en $+\infty$.

| $x$ | $-\infty$ | | $0$ | | $2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $g'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $g(x)$ | $-\infty$ | $\nearrow$ | $0$ | $\searrow$ | $-4$ | $\nearrow$ | $+\infty$ |

Maximum local $g(0) = 0$, minimum local $g(2) = -4$.

**5.** On cherche le nombre de solutions de $g(x) = -4$.

Le minimum local vaut exactement $-4$, atteint en $x = 2$ :
- sur $]-\infty\,;\,0[$, $g$ croît de $-\infty$ à $0$ : elle vaut $-4$ **une fois** (entre $-\infty$ et $0$) ;
- sur $]0\,;\,2[$, $g$ décroît de $0$ à $-4$ : elle vaut $-4$ seulement **au point final** $x = 2$ ;
- sur $]2\,;\,+\infty[$, $g$ croît de $-4$ à $+\infty$ : strictement $> -4$ sauf en $2$ déjà compté.

Donc $g(x) = -4$ admet **exactement deux solutions** : une dans $]-\infty\,;\,0[$ et la solution $x = 2$.

On peut vérifier : $x^3 - 3x^2 + 4 = (x - 2)^2(x + 1) = 0$ donne $x = 2$ (double) et $x = -1$. Deux racines réelles distinctes $\checkmark$

**Partie C**

**6.** Posons $t = x^2 \geq 0$ :
$$
h = t^2 - 10t + 9 = (t - 1)(t - 9).
$$
Racines en $t$ : $t = 1$ et $t = 9$, toutes deux $\geq 0$, donc admissibles.

Retour à $x$ :
- $t = 1$ donne $x^2 = 1$, soit $x = 1$ ou $x = -1$ ;
- $t = 9$ donne $x^2 = 9$, soit $x = 3$ ou $x = -3$.

Les **quatre racines réelles** de $h$ sont donc
$$
\boxed{x \in \{-3\,;\,-1\,;\,1\,;\,3\}}
$$

En factorisant directement en $x$ : $h(x) = (x^2 - 1)(x^2 - 9) = (x - 1)(x + 1)(x - 3)(x + 3)$ $\checkmark$

:::remarque Contrôle
La bicarrée est paire : les racines apparaissent bien par paires $\pm 1$ et $\pm 3$. C’est la signature de cette famille.
:::
