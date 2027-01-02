## Fonctions du second degré

:::formule Forme canonique et sommet
$$
f(x) = ax^2 + bx + c = a\left(x - x_S\right)^2 + y_S, \qquad x_S = -\frac{b}{2a}, \quad y_S = -\frac{\Delta}{4a}
$$
:::

:::formule Discriminant et racines
$$
\Delta = b^2 - 4ac
$$

| $\Delta$ | Racines | Forme factorisée |
| --- | --- | --- |
| $> 0$ | $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ | $a(x - x_1)(x - x_2)$ |
| $= 0$ | $x_0 = -\dfrac{b}{2a}$ | $a(x - x_0)^2$ |
| $< 0$ | aucune | aucune (signe de $a$ partout) |
:::

:::formule Relations de Viète
$$
x_1 + x_2 = -\frac{b}{a} \qquad x_1 x_2 = \frac{c}{a}
$$
:::

:::formule Signe de $ax^2 + bx + c$
Si $\Delta > 0$ : le trinôme est du signe **opposé** à $a$ entre les racines, du signe de $a$ en dehors.

Si $\Delta < 0$ : le trinôme est toujours du signe de $a$.
:::

:::remarque Propriétés de la parabole
- axe de symétrie $x = -\dfrac{b}{2a}$ ;
- $a > 0$ : sommet = **minimum** ; $a < 0$ : sommet = **maximum** ;
- $f(x_S - h) = f(x_S + h)$ pour tout $h$.
:::

## Fonctions du troisième degré

:::formule Dérivée et points stationnaires
$$
f(x) = ax^3 + bx^2 + cx + d, \qquad f'(x) = 3ax^2 + 2bx + c
$$

Discriminant de $f'$ : $\Delta' = 4b^2 - 12ac$.
- $\Delta' > 0$ : deux points stationnaires ;
- $\Delta' = 0$ : un point stationnaire ;
- $\Delta' < 0$ : aucun, $f$ strictement monotone.
:::

:::formule Limites (terme dominant)
$$
a > 0 : \lim_{x \to -\infty} f = -\infty, \ \lim_{x \to +\infty} f = +\infty \qquad (a < 0 : \text{inversé})
$$
:::

:::formule Nombre de solutions de $f(x) = k$
Pour un trilobe (maximum $M$, minimum $m$) :
- $k > M$ ou $k < m$ : 1 solution ;
- $k = M$ ou $k = m$ : 2 solutions ;
- $m < k < M$ : 3 solutions.
:::

:::remarque Existence toujours assurée
Un troisième degré prend toutes les valeurs réelles : $f(x) = k$ admet **au moins une** solution pour tout $k \in \mathbb{R}$ (limites de signes contraires + continuité).
:::

## Fonctions bicarrées

:::formule Structure et parité
$$
f(x) = ax^4 + bx^2 + c, \qquad f(-x) = f(x) \ \Rightarrow \ f \text{ paire sur } \mathbb{R}
$$
:::

:::formule Méthode de substitution
$$
t = x^2 \geq 0, \qquad g(t) = at^2 + bt + c
$$

1. Racines de $g$ : **garder seulement** $t \geq 0$.
2. Signe de $g$ sur $[0\,;\,+\infty[$ = signe de $f$ pour $x \geq 0$.
3. Chaque $t > 0$ donne $x = \pm\sqrt{t}$ ; $t = 0$ donne $x = 0$.
:::

:::formule Exemple type : $x^4 - 5x^2 + 4$
$t^2 - 5t + 4 = (t - 1)(t - 4)$ → $t = 1$ et $t = 4$ → $x = \pm 1$ et $x = \pm 2$.

Signe : $+$ sur $]-\infty\,;\,-2[ \cup \,]-1\,;\,1[ \cup \,]2\,;\,+\infty[$, $-$ sur $]-2\,;\,-1[ \cup \,]1\,;\,2[$.
:::

:::remarque Économie grâce à la parité
On n’étudie que $x \geq 0$ : le reste du tableau se déduit par symétrie par rapport à l’axe des ordonnées. Avec $a > 0$ et $b < 0$ (cas de $x^4 - 5x^2 + 4$), $f$ admet un maximum local en $x = 0$ et deux minimums en $x = \pm\sqrt{-\dfrac{b}{2a}}$ ; on le vérifie toujours sur le tableau de variations.
:::

:::formule Dérivée d’une bicarrée
$$
f'(x) = 4ax^3 + 2bx = 2x(2ax^2 + b)
$$

Points stationnaires : $x = 0$ et $x = \pm\sqrt{-\dfrac{b}{2a}}$ (si $-\dfrac{b}{2a} > 0$).
:::

## Synthèse

:::formule Trois familles, trois réflexes
| Famille | Réflexe |
| --- | --- |
| $ax^2 + bx + c$ | $\Delta$ + sommet + axe de symétrie |
| $ax^3 + bx^2 + cx + d$ | $f'$ factorisée + limites $\mp\infty$ |
| $ax^4 + bx^2 + c$ | $t = x^2 \geq 0$ + parité |
:::

:::remarque Au BAC
Ces trois familles servent souvent de « support » à un exercice : la partie technique (signe, variations) est gagnée si l’on reconnaît la famille, la partie rédaction (démonstration, conclusion) venant ensuite.
:::
