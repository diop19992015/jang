---
titre: Plan d’étude complet d’une fonction rationnelle
difficulte: 1
type: entrainement
indices:
  - Commence par le domaine : dénominateur non nul, puis regarde la parité.
  - Utilise la division euclidienne ou la comparaison des degrés pour la limite à l’infini.
  - Pour $f'(x)$, écris $f(x) = x + \dfrac{1}{x}$, réduis au même dénominateur puis factorise le numérateur $x^2 - 1$.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = \frac{x^2 + 1}{x}, \qquad x \neq 0.
$$

1. Donner le domaine de $f$ et étudier sa parité.
2. Calculer $\lim_{x \to 0^+} f(x)$, $\lim_{x \to 0^-} f(x)$, $\lim_{x \to +\infty} f(x)$ et $\lim_{x \to -\infty} f(x)$. En déduire les asymptotes.
3. Calculer $f'(x)$ et factoriser $f'(x)$.
4. Dresser le tableau de variations complet de $f$.
5. Tracer (de façon schématique, en indiquant les asymptotes) la courbe de $f$.
6. Déterminer le nombre de solutions de l’équation $f(x) = 3$.

## Solution

**1. Domaine et parité.**

Le dénominateur $x$ ne doit pas s’annuler :
$$
D_f = \mathbb{R} \setminus \{0\} = \mathbb{R}^*.
$$

$D_f$ est symétrique par rapport à $0$ (si $x \in D_f$ alors $-x \in D_f$). On teste la parité :
$$
f(-x) = \frac{(-x)^2 + 1}{-x} = \frac{x^2 + 1}{-x} = -f(x).
$$

Donc **$f$ est impaire** : son graphe est symétrique par rapport à l’origine. On pourra donc se limiter à l’étude de $x > 0$.

**2. Limites et asymptotes.**

*En $0$ :* $x^2 + 1 \to 1 > 0$ et $x \to 0$. Pour $x \to 0^+$, le dénominateur est petit positif :
$$
\lim_{x \to 0^+} f(x) = \frac{1}{0^+} = +\infty.
$$
Pour $x \to 0^-$, le dénominateur est petit négatif :
$$
\lim_{x \to 0^-} f(x) = \frac{1}{0^-} = -\infty.
$$

*À l’infini :* on divise par $x$ (pour $x \neq 0$) :
$$
f(x) = \frac{x^2 + 1}{x} = x + \frac{1}{x}.
$$
Or $\dfrac{1}{x} \to 0$, donc $\lim_{x \to +\infty} \left(x + \dfrac{1}{x}\right) = +\infty$ et $\lim_{x \to -\infty} f(x) = -\infty$ (somme d’une limite $\mp\infty$ et d’une limite $0$).

Il n’y a donc **pas d’asymptote horizontale**. En revanche, $f(x) - x = \dfrac{1}{x} \to 0$ en $\pm\infty$ : la courbe se rapproche de la droite $y = x$, qui est une **asymptote oblique**.

*Asymptotes :* $x = 0$ est une **asymptote verticale** (limites $\pm\infty$), et $y = x$ est une **asymptote oblique**.

**3. Dérivée.**

On peut dériver le quotient :
$$
f'(x) = \frac{2x \cdot x - (x^2 + 1) \cdot 1}{x^2} = \frac{2x^2 - x^2 - 1}{x^2} = \frac{x^2 - 1}{x^2}.
$$

Ou, plus simplement, développer $f(x) = x + \dfrac{1}{x} = x + x^{-1}$ :
$$
f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x - 1)(x + 1)}{x^2}.
$$

**4. Tableau de variations.**

Le dénominateur $x^2$ est toujours $> 0$ (pour $x \neq 0$) : le signe de $f'$ est celui de $(x-1)(x+1)$, qui change en $-1$ et $1$ :

| $x$ | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | $\Vert$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $-2$ | $\searrow$ | $-\infty \Vert +\infty$ | $\searrow$ | $2$ | $\nearrow$ | $+\infty$ |

Valeurs : $f(-1) = \dfrac{1 + 1}{-1} = -2$ et $f(1) = \dfrac{1 + 1}{1} = 2$. Limites en $0$ : $-\infty$ à gauche, $+\infty$ à droite.

Interprétation : maximum local $-2$ en $x = -1$, minimum local $2$ en $x = 1$.

**5. Tracé (schématique).**

- Asymptote verticale $x = 0$ (l’axe des ordonnées), en pointillé ;
- asymptote oblique $y = x$, en pointillé ;
- pour $x > 0$ : la courbe descend de $+\infty$ (au voisinage de $0^+$) jusqu’au minimum $(1\,;\,2)$, puis remonte en suivant $y = x$ ;
- pour $x < 0$ : par symétrie par rapport à l’origine (fonction impaire), la courbe monte de $-\infty$ jusqu’au maximum $(-1\,;\,-2)$ puis redescend vers $-\infty$ ;
- pas de passage par l’origine (point exclu).

**6. Solutions de $f(x) = 3$.**

Pour $x > 0$, $f$ décroît de $+\infty$ à $2$ sur $]0\,;\,1[$ puis croît de $2$ à $+\infty$ sur $]1\,;\,+\infty[$.

- Sur $]0\,;\,1[$ : $f$ prend toutes les valeurs de $]2\,;\,+\infty[$ : $3$ y est atteint **une fois**.
- Sur $]1\,;\,+\infty[$ : $f$ croît de $2$ à $+\infty$ : $3$ y est atteint **une fois**.

Pour $x < 0$, $f(x) \leq -2 < 3$ toujours : aucune solution.

Par conséquent, $f(x) = 3$ admet **exactement deux solutions**, toutes positives. On peut les calculer :
$$
\frac{x^2 + 1}{x} = 3 \iff x^2 - 3x + 1 = 0 \iff \Delta = 9 - 4 = 5,
$$
$$
x = \frac{3 - \sqrt{5}}{2} \approx 0{,}38 \qquad \text{ou} \qquad x = \frac{3 + \sqrt{5}}{2} \approx 2{,}62.
$$

Les deux valeurs sont bien positives et distinctes de $0$ : ce sont les deux solutions.

:::remarque Cohérence tableau / graphe
Le nombre de solutions trouvé graphiquement (2) doit coïncider avec le calcul exact. C’est le contrôle final attendu : la lecture du tableau et l’algèbre se confirment mutuellement.
:::
