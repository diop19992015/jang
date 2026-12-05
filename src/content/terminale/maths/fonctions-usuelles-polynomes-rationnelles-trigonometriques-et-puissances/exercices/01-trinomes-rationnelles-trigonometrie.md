---
titre: Rationnelles, trinômes et équations trigonométriques
difficulte: 1
type: entrainement
indices:
  - Pour un trinôme, commence par calculer le discriminant.
  - Pour une rationnelle : domaine d'abord, puis dérivée avec (P'Q − PQ')/Q².
  - Pour les équations trigonométriques, cherche les deux solutions de [0 ; 2π[ sur le cercle.
---

## Énoncé

**Partie A — Polynômes**

1. Résoudre dans $\mathbb{R}$ l'équation $x^2 - 5x + 6 = 0$, puis déterminer le signe du polynôme $P(x) = x^2 - 5x + 6$.
2. Déterminer le signe de $Q(x) = -2x^2 + 8x - 6$ sur $\mathbb{R}$.

**Partie B — Fonction rationnelle**

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-3\}$ par $f(x) = \dfrac{2x - 1}{x + 3}$.

3. Calculer $f'(x)$ et étudier le signe de $f'(x)$.
4. Donner l'équation de l'asymptote verticale et celle de l'asymptote horizontale de la courbe $\mathcal{C}_f$.
5. Résoudre dans $\mathbb{R}$ l'équation $f(x) = 0$.

**Partie C — Trigonométrie**

6. Résoudre dans $[0\,;\,2\pi[$ les équations suivantes :
   - $\sin x = \dfrac{\sqrt{3}}{2}$ ;
   - $\cos x = -\dfrac{\sqrt{2}}{2}$.

## Solution

**Partie A**

**1.** Le discriminant de $x^2 - 5x + 6$ vaut $\Delta = 25 - 24 = 1 > 0$, avec $\sqrt{\Delta} = 1$. Les racines sont

$$
x_1 = \frac{5-1}{2} = 2 \qquad \text{et} \qquad x_2 = \frac{5+1}{2} = 3.
$$

Donc $P(x) = (x-2)(x-3)$ et, comme le coefficient de $x^2$ est $1 > 0$ :

- $P(x) > 0$ sur $]-\infty\,;\,2[$ et sur $]3\,;\,+\infty[$ ;
- $P(x) < 0$ sur $]2\,;\,3[$ ;
- $P(x) = 0$ en $x = 2$ et $x = 3$.

**2.** $Q(x) = -2x^2 + 8x - 6 = -2(x^2 - 4x + 3) = -2(x-1)(x-3)$.

On a factorisé d'abord le facteur $-2$ (attention au signe !). Les racines sont $1$ et $3$ ; le coefficient de tête étant $-2 < 0$, la parabole est « vers le bas » :

- $Q(x) > 0$ sur $]1\,;\,3[$ ;
- $Q(x) < 0$ sur $]-\infty\,;\,1[$ et sur $]3\,;\,+\infty[$ ;
- $Q(x) = 0$ en $x = 1$ et $x = 3$.

**Partie B**

**3.** $f$ est un quotient de polynômes définie sur $\mathbb{R}\setminus\{-3\}$. Avec $P(x) = 2x-1$ ($P' = 2$) et $Q(x) = x+3$ ($Q' = 1$) :

$$
f'(x) = \frac{2(x+3) - (2x-1)\times 1}{(x+3)^2} = \frac{2x + 6 - 2x + 1}{(x+3)^2} = \frac{7}{(x+3)^2}.
$$

Pour tout $x$ du domaine, $(x+3)^2 > 0$, donc

$$
f'(x) > 0 : \quad f \text{ est strictement croissante sur } ]-\infty\,;\,-3[ \text{ et sur } ]-3\,;\,+\infty[.
$$

**4.** **Asymptote verticale** : $x = -3$, car $-3$ est racine du dénominateur ($Q(-3) = 0$) mais pas du numérateur ($P(-3) = -7 \neq 0$).

**Asymptote horizontale** : les degrés sont égaux ($1 = 1$), donc $y$ est le rapport des coefficients du plus haut degré :

$$
y = \frac{2}{1} = 2.
$$

On le vérifie en écrivant $f(x) = 2 + \dfrac{-7}{x+3}$ : quand $x \to \pm\infty$, le second terme tend vers $0$.

**5.** $f(x) = 0$ se ramène à $P(x) = 0$ (car $Q(x) \neq 0$) :

$$
2x - 1 = 0 \iff x = \frac{1}{2}.
$$

La solution est $x = \dfrac{1}{2}$, ce qui donne le point $\left(\dfrac{1}{2}\,;\,0\right)$ d'intersection avec l'axe des abscisses.

**Partie C**

**6.** a) $\sin x = \dfrac{\sqrt{3}}{2}$ : on cherche les points du cercle trigonométrique d'ordonnée $\dfrac{\sqrt{3}}{2}$. Dans $[0\,;\,2\pi[$, il y en a deux :

$$
x = \frac{\pi}{3} \quad \text{(premier quadrant)} \qquad \text{et} \qquad x = \pi - \frac{\pi}{3} = \frac{2\pi}{3} \quad \text{(deuxième quadrant)}.
$$

b) $\cos x = -\dfrac{\sqrt{2}}{2}$ : abscisse $-\dfrac{\sqrt{2}}{2}$, située dans le deuxième et le troisième quadrant :

$$
x = \pi - \frac{\pi}{4} = \frac{3\pi}{4} \qquad \text{et} \qquad x = \pi + \frac{\pi}{4} = \frac{5\pi}{4}.
$$

:::remarque Contrôle par les valeurs remarquables
$\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ ✓ et $\cos\dfrac{3\pi}{4} = -\cos\dfrac{\pi}{4} = -\dfrac{\sqrt{2}}{2}$ ✓. En dehors de $[0\,;\,2\pi[$, on ajoute $2k\pi$ à chaque solution.
:::
