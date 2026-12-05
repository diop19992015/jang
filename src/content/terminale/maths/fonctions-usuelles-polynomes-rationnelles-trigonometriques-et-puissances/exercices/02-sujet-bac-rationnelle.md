---
titre: Sujet type BAC — Étude d'une fonction rationnelle et trigonométrie
difficulte: 3
type: bac
annee: 2023
indices:
  - Commence par écrire f(x) = 2 + 5/(x−1) : asymptotes et signe se lisent alors presque immédiatement.
  - Le signe de f′ ne dépend que du numérateur car (x−1)² > 0.
  - Pour f(x) > 2, isole le terme 5/(x−1) et étudie son signe.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par

$$
f(x) = \frac{2x + 3}{x - 1}.
$$

**Partie A — Asymptotes et dérivée**

1. Donner l'équation de l'asymptote verticale de la courbe $\mathcal{C}_f$ et la justifier.
2. Donner l'équation de l'asymptote horizontale de $\mathcal{C}_f$ et la justifier.
3. Calculer $f'(x)$ et déterminer le signe de $f'(x)$ sur l'ensemble de définition de $f$.

**Partie B — Variations et inéquation**

4. Déterminer les limites de $f$ en $-\infty$, en $1^-$, en $1^+$ et en $+\infty$, puis préciser les variations de $f$.
5. Résoudre dans $\mathbb{R}$ l'inéquation $f(x) > 2$.

**Partie C — Équation trigonométrique**

6. Résoudre dans $[0\,;\,2\pi[$ l'équation $\sin x = \dfrac{\sqrt{3}}{2}$, puis écrire l'ensemble de toutes les solutions dans $\mathbb{R}$.

## Solution

**Partie A**

**1.** L'ensemble de définition est $\mathbb{R}\setminus\{1\}$. En $x = 1$, le dénominateur s'annule ($1 - 1 = 0$) tandis que le numérateur vaut $2 + 3 = 5 \neq 0$. Donc

$$
x = 1 \text{ est l'équation de l'asymptote verticale.}
$$

Effectivement, en écrivant $x = 1 + \varepsilon$ avec $\varepsilon \to 0$, le numérateur reste proche de $5$ tandis que le dénominateur $\varepsilon$ devient nul : le module de $f$ devient infini.

**2.** Les degrés du numérateur et du dénominateur sont égaux ($1 = 1$). L'asymptote horizontale a pour équation le rapport des coefficients du plus haut degré :

$$
y = \frac{2}{1} = 2.
$$

Justification par le calcul : la division euclidienne de $2x+3$ par $x-1$ donne $2x + 3 = 2(x-1) + 5$, donc

$$
f(x) = 2 + \frac{5}{x - 1}.
$$

Quand $x \to \pm\infty$, $\dfrac{5}{x-1} \to 0$, donc $f(x) \to 2$ : bien l'asymptote $y = 2$.

**3.** Avec $P(x) = 2x+3$ ($P' = 2$) et $Q(x) = x-1$ ($Q' = 1$) :

$$
f'(x) = \frac{2(x-1) - (2x+3)\times 1}{(x-1)^2} = \frac{2x - 2 - 2x - 3}{(x-1)^2} = \frac{-5}{(x-1)^2}.
$$

Pour tout $x \in \mathbb{R}\setminus\{1\}$, $(x-1)^2 > 0$, donc

$$
f'(x) = \frac{-5}{(x-1)^2} < 0.
$$

$f$ est strictement décroissante sur $]-\infty\,;\,1[$ et strictement décroissante sur $]1\,;\,+\infty[$ (on ne peut pas regrouper les deux intervalles, la fonction n'étant pas définie en $1$).

**Partie B**

**4.** En utilisant $f(x) = 2 + \dfrac{5}{x-1}$ :

- $x \to -\infty$ : $\dfrac{5}{x-1} \to 0^-$, donc $\lim_{x\to-\infty} f(x) = 2$ ;
- $x \to 1^-$ : $x - 1 \to 0^-$, donc $\dfrac{5}{x-1} \to -\infty$ et $\lim_{x\to 1^-} f(x) = -\infty$ ;
- $x \to 1^+$ : $x - 1 \to 0^+$, donc $\lim_{x\to 1^+} f(x) = +\infty$ ;
- $x \to +\infty$ : $\dfrac{5}{x-1} \to 0^+$, donc $\lim_{x\to+\infty} f(x) = 2$.

Tableau de variations :

| $x$ | $-\infty$ | | $1$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $-$ | — | $-$ | |
| $f(x)$ | $2$ | $\searrow$ | $/$ | $\searrow$ | $2$ |

Au voisinage de $1$, la courbe part vers $-\infty$ quand $x \to 1^-$ et arrive de $+\infty$ quand $x \to 1^+$ (asymptote verticale $x = 1$).

Sur chaque intervalle, $f$ **décroît** : de $2$ vers $-\infty$ sur $]-\infty\,;\,1[$, et de $+\infty$ vers $2$ sur $]1\,;\,+\infty[$. On ne dit pas « $f$ est décroissante sur $\mathbb{R}\setminus\{1\}$ » : la fonction bondit de $-\infty$ à $+\infty$ à la traversée de l'asymptote.

**5.** On utilise la forme $f(x) = 2 + \dfrac{5}{x-1}$. L'inéquation $f(x) > 2$ s'écrit

$$
2 + \frac{5}{x-1} > 2 \iff \frac{5}{x-1} > 0 \iff x - 1 > 0 \iff x > 1.
$$

(Le numérateur $5$ est positif : le quotient est positif exactement quand le dénominateur l'est.)

La solution est l'intervalle $S = \,]1\,;\,+\infty[$.

Remarque : $f(x) = 2$ n'a **aucune** solution ($5$ ne peut s'annuler), ce qui est normal : $y = 2$ est une asymptote que la courbe atteint jamais ; elle s'en approche seulement en $\pm\infty$.

**Partie C**

**6.** Dans $[0\,;\,2\pi[$, les points du cercle trigonométrique d'ordonnée $\dfrac{\sqrt{3}}{2}$ sont :

$$
x_1 = \frac{\pi}{3} \quad \text{(premier quadrant, } \sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2} \text{)}, \qquad
x_2 = \pi - \frac{\pi}{3} = \frac{2\pi}{3} \quad \text{(deuxième quadrant)}.
$$

On vérifie que ces deux valeurs sont bien dans $[0\,;\,2\pi[$. Toutes les solutions dans $\mathbb{R}$ s'obtiennent en ajoutant la période $2\pi$ :

$$
x = \frac{\pi}{3} + 2k\pi \quad \text{ou} \quad x = \frac{2\pi}{3} + 2k\pi, \qquad k \in \mathbb{Z}.
$$

:::remarque Barème indicatif (10 points)
Partie A : 4 points ($1 + 1 + 2$). Partie B : 4 points ($2 + 2$). Partie C : 2 points. La justification de l'asymptote horizontale par le rapport des coefficients de tête est acceptée sans calcul ; dire « $f$ décroissante sur $\mathbb{R}\setminus\{1\}$ » sans préciser « sur chaque intervalle » coûte le point de la fin de la question 3 ; oublier l'une des deux familles de solutions annule la moitié de la question 6.
:::
