---
titre: Tracé de courbe et résolution graphique
difficulte: 1
type: entrainement
indices:
  - Simplifie d’abord $g(x) = \dfrac{x^2 - 4}{x} = x - \dfrac{4}{x}$ : la division euclidienne donne l’asymptote oblique.
  - Calcule $g'(x) = 1 + \dfrac{4}{x^2}$ : ce carré au dénominateur ne peut jamais s’annuler.
  - Attention aux limites en $0$ : le signe de $-\dfrac{4}{x}$ change selon le côté d’approche.
  - Pour les solutions de $g(x) = k$, décris d’abord l’ensemble des valeurs prises par chaque branche.
---

## Énoncé

Soit $g$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par
$$
g(x) = \frac{x^2 - 4}{x}.
$$

1. Écrire $g$ sous la forme $x - \dfrac{4}{x}$ et donner le domaine de $g$.
2. Déterminer $\lim_{x \to 0^-} g(x)$, $\lim_{x \to 0^+} g(x)$, $\lim_{x \to -\infty} g(x)$ et $\lim_{x \to +\infty} g(x)$.
3. En déduire les asymptotes verticale et oblique de $\mathcal{C}_g$.
4. Calculer $g'(x)$, étudier son signe, puis dresser le tableau de variations de $g$.
5. Montrer que $g$ est impaire et préciser la conséquence sur la symétrie de la courbe.
6. Déterminer, selon la valeur du réel $k$, le nombre de solutions de l’équation $g(x) = k$.

## Solution

**1.** Division euclidienne de $x^2 - 4$ par $x$ : $x^2 - 4 = x \cdot x - 4$, donc
$$
g(x) = x - \frac{4}{x}.
$$

Le domaine est $\{x \mid x \neq 0\} = \mathbb{R} \setminus \{0\}$, qui est **symétrique** par rapport à $0$.

**2.** Dans $x - \dfrac{4}{x}$, le terme $-\dfrac{4}{x}$ domine près de $0$ :
- $x \to 0^-$ : $-\dfrac{4}{x} \to +\infty$ (car $x$ est négatif), donc $\lim_{x \to 0^-} g(x) = +\infty$ ;
- $x \to 0^+$ : $-\dfrac{4}{x} \to -\infty$, donc $\lim_{x \to 0^+} g(x) = -\infty$.

Aux infinis, le terme dominant est $x$ :
$$
\lim_{x \to -\infty} g(x) = -\infty, \qquad \lim_{x \to +\infty} g(x) = +\infty,
$$
puisque $\dfrac{4}{x} \to 0$.

**3.** Les limites en $0$ étant infinies, $x = 0$ est une **asymptote verticale**.

Aux infinis, $g(x) - x = -\dfrac{4}{x} \to 0$, donc $y = x$ est une **asymptote oblique** (des deux côtés).

**4.** Avec $g(x) = x - 4x^{-1}$ :
$$
g'(x) = 1 + \frac{4}{x^2} = \frac{x^2 + 4}{x^2}.
$$

Or $x^2 + 4 \geq 4 > 0$ et $x^2 > 0$ sur le domaine : donc
$$
g'(x) > 0 \quad \text{pour tout } x \in \mathbb{R} \setminus \{0\}.
$$

$g$ est strictement croissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$ (jamais sur $\mathbb{R} \setminus \{0\}$ tout entier, à cause de la coupure).

Tableau de variations (sans extremum) :

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $g'(x)$ | | $+$ | / | $+$ | |
| $g(x)$ | $-\infty$ | $\nearrow$ | / | $\nearrow$ | $+\infty$ |

Lecture : sur $]0\,;\,+\infty[$, la courbe **monte** de $\lim_{x \to 0^+} g = -\infty$ jusqu’à $+\infty$ ; sur $]-\infty\,;\,0[$, elle **monte** également, de $-\infty$ jusqu’à $\lim_{x \to 0^-} g = +\infty$.

**5.** Le domaine est symétrique et, pour tout $x \neq 0$ :
$$
g(-x) = (-x) - \frac{4}{-x} = -x + \frac{4}{x} = -\left(x - \frac{4}{x}\right) = -g(x).
$$

Donc $g$ est **impaire** : la courbe est **symétrique par rapport à l’origine** — si $(a\,;\,b)$ est sur la courbe, $(-a\,;\,-b)$ l’est aussi. Les deux branches sont donc rigoureusement semblables, tournées.

**6.** D’après le tableau, la branche de gauche $]-\infty\,;\,0[$ est strictement croissante et parcourt **tout** $\mathbb{R}$ (de $-\infty$ à $+\infty$) ; la branche droite $]0\,;\,+\infty[$ est aussi strictement croissante et parcourt **tout** $\mathbb{R}$ (de $-\infty$ à $+\infty$).

Chaque valeur $k \in \mathbb{R}$ est donc atteinte **une fois sur chaque branche** :

$$
\text{Pour tout } k \in \mathbb{R}, \text{ l’équation } g(x) = k \text{ admet exactement \textbf{deux solutions}}, \text{ une négative et une positive.}
$$

Contrôle avec $k = 5$ : $x - \dfrac{4}{x} = 5 \iff x^2 - 5x - 4 = 0$ (on multiplie par $x \neq 0$), $\Delta = 25 + 16 = 41 > 0$ : deux racines de signes contraires ($\Delta > 0$ et produit $-4 < 0$), dont une strictement positive et une strictement négative ✓.

:::remarque Une fonction croissante… mais deux branches
$g'(x) > 0$ partout **ne** signifie pas que $g$ est croissante sur tout son domaine : la coupure en $0$ interdit de comparer $g(-1)$ et $g(1)$. Au BAC, écrivez toujours « strictement croissante sur $]-\infty\,;\,0[$ **et** sur $]0\,;\,+\infty[$ ».
:::
