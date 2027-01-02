---
titre: Sujet type BAC — Plan d’étude et résolution graphique
difficulte: 3
type: bac
indices:
  - Le domaine $]0\,;\,+\infty[$ n’est pas symétrique : la parité ne s’applique pas.
  - Pour la dérivée, dérive terme à terme $x + \dfrac{4}{x}$, puis réduis au même dénominateur.
  - Pour l’équation $f(x) = 5$, multiplie par $x$, qui est strictement positif sur le domaine.
  - Pour la partie C, découpe $[0\,;\,3]$ en deux intervalles sur lesquels $g$ est strictement monotone.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = x + \frac{4}{x}, \qquad D_f = \,]0\,;\,+\infty[.
$$

**Partie A — Étude de $f$**

1. Calculer $\lim_{x \to 0^+} f(x)$ et $\lim_{x \to +\infty} f(x)$. Interpréter la première limite graphiquement, puis montrer que la droite $\Delta : y = x$ est asymptote à la courbe en $+\infty$.
2. Calculer $f'(x)$, puis résoudre l’équation $f'(x) = 0$.
3. Dresser le tableau de variations de $f$ sur $]0\,;\,+\infty[$.
4. En déduire la valeur minimale de $f$ sur $D_f$.

**Partie B — Équation et inéquation**

5. D’après le tableau, combien de solutions l’équation $f(x) = 5$ admet-elle sur $D_f$ ?
6. Résoudre par le calcul l’équation $f(x) = 5$, puis l’inéquation $f(x) \geq 5$.

**Partie C — Existence**

7. Soit $g(x) = x^3 - 3x^2 + 1$ sur $[0\,;\,3]$. Montrer que l’équation $g(x) = 0$ admet exactement deux solutions dans $[0\,;\,3]$.

## Solution

**Partie A**

**1.** *Limite en $0^+$ :* $x \to 0$ et $\dfrac{4}{x} \to +\infty$ (car $x > 0$), donc
$$
\lim_{x \to 0^+} f(x) = +\infty.
$$
La droite d’équation $x = 0$ (l’axe des ordonnées) est une **asymptote verticale** à la courbe.

*Limite en $+\infty$ :* $x \to +\infty$ et $\dfrac{4}{x} \to 0$, donc
$$
\lim_{x \to +\infty} f(x) = +\infty.
$$

*Asymptote oblique :* $f(x) - x = \dfrac{4}{x} \to 0$ quand $x \to +\infty$ : l’écart vertical entre la courbe et la droite $\Delta : y = x$ tend vers $0$, donc **$\Delta$ est asymptote à la courbe en $+\infty$**. Comme $\dfrac{4}{x} > 0$, la courbe est au-dessus de $\Delta$.

*(2 points)*

**2.** $f$ est dérivable sur $]0\,;\,+\infty[$ :
$$
f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}.
$$

Sur $D_f$, $x^2 > 0$ et $x + 2 > 0$ : le signe de $f'(x)$ est celui de $x - 2$. Donc
$$
\boxed{f'(x) = 0 \iff x = 2}
$$

*(1 point)*

**3.** Tableau de variations, avec $f(2) = 2 + \dfrac{4}{2} = 4$ :

| $x$ | $0$ | | $2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $+\infty$ | $\searrow$ | $4$ | $\nearrow$ | $+\infty$ |

$f$ est strictement décroissante sur $]0\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$.

*(1 point)*

**4.** Le minimum est atteint en $x = 2$, où $f'$ change de signe de $-$ à $+$ :
$$
\boxed{f(x) \geq 4 \ \text{pour tout } x > 0, \ \text{avec égalité seulement en } x = 2}
$$

*Vérification algébrique :* $f(x) - 4 = \dfrac{x^2 - 4x + 4}{x} = \dfrac{(x - 2)^2}{x} \geq 0$ pour $x > 0$.

*(1 point)*

**Partie B**

**5.** $f$ décroît de $+\infty$ à $4$ sur $]0\,;\,2]$, puis croît de $4$ à $+\infty$ sur $[2\,;\,+\infty[$. Comme $5 > 4$, la droite horizontale $y = 5$ coupe la courbe **deux fois** : une fois sur $]0\,;\,2[$ et une fois sur $]2\,;\,+\infty[$. L’équation $f(x) = 5$ admet donc **deux solutions**.

*(1 point)*

**6.** *Équation.* Pour $x > 0$, on peut multiplier par $x$ :
$$
x + \frac{4}{x} = 5 \iff x^2 + 4 = 5x \iff x^2 - 5x + 4 = 0 \iff (x - 1)(x - 4) = 0.
$$
Les solutions sont $x = 1$ et $x = 4$, toutes deux dans $D_f$ ; on retrouve bien une solution de chaque côté de $2$.

*Inéquation.* Pour $x > 0$ :
$$
f(x) - 5 = \frac{x^2 - 5x + 4}{x} = \frac{(x - 1)(x - 4)}{x}.
$$
Le dénominateur est positif ; le trinôme $(x - 1)(x - 4)$ est positif ou nul à l’extérieur de ses racines. D’où
$$
\boxed{f(x) \geq 5 \iff x \in \,]0\,;\,1] \cup [4\,;\,+\infty[}
$$

Graphiquement : ce sont les abscisses des points de la courbe situés au-dessus de la droite $y = 5$ ou sur elle.

*(2 points — 1 point pour l’équation, 1 point pour l’inéquation)*

**Partie C**

**7.** $g$ est un polynôme, donc continue et dérivable sur $[0\,;\,3]$, avec
$$
g'(x) = 3x^2 - 6x = 3x(x - 2).
$$
Sur $]0\,;\,2[$, $g'(x) < 0$ ; sur $]2\,;\,3]$, $g'(x) > 0$.

*Sur $[0\,;\,2]$ :* $g$ est continue et strictement décroissante, $g(0) = 1 > 0$ et $g(2) = 8 - 12 + 1 = -3 < 0$. D’après le théorème des valeurs intermédiaires et la stricte monotonie, l’équation $g(x) = 0$ a **exactement une** solution $\alpha$ dans $]0\,;\,2[$. (Comme $g(1) = -1 < 0$, on a même $\alpha \in \,]0\,;\,1[$.)

*Sur $[2\,;\,3]$ :* $g$ est continue et strictement croissante, $g(2) = -3 < 0$ et $g(3) = 27 - 27 + 1 = 1 > 0$. De même, l’équation a **exactement une** solution $\beta$ dans $]2\,;\,3[$.

$$
\boxed{g(x) = 0 \text{ admet exactement deux solutions dans } [0\,;\,3] : \alpha \in \,]0\,;\,1[ \text{ et } \beta \in \,]2\,;\,3[}
$$

*(2 points — 1 point pour le découpage et les signes de $g'$, 1 point pour les deux applications du TVI)*

:::methode Ce que le correcteur attend
- Les limites calculées, **mises au tableau** et interprétées (asymptotes).
- La dérivée factorisée et son signe justifié sur le domaine.
- La valeur minimale **exacte**, atteinte en $x = 2$.
- Le nombre de solutions lu en croisant le tableau avec la droite $y = 5$, puis confirmé par le calcul.
- Le TVI utilisé avec la continuité, deux valeurs de signes contraires **et** la stricte monotonie sur chaque intervalle.
:::
