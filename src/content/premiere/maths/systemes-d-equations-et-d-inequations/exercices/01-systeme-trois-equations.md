---
titre: Résoudre un système de trois équations à trois inconnues
difficulte: 1
type: entrainement
indices:
  - Élimine d’abord une inconnue dans deux équations pour te ramener à un système de 2×2.
  - Utilise la combinaison (2) − 2×(1) pour annuler $x$ dans la deuxième équation.
  - Termine par la vérification dans l’équation initiale laissée de côté.
---

## Énoncé

Résoudre le système suivant de trois équations à trois inconnues :
$$
\begin{cases}
x + 2y + z = 7 & (1) \\
2x - y + z = 4 & (2) \\
3x + y - 2z = 1 & (3)
\end{cases}
$$

1. Éliminer l’inconnue $x$ dans les équations (2) et (3).
2. Résoudre le système de deux équations et deux inconnues ainsi obtenu.
3. En déduire la solution du système initial, puis la vérifier.

## Solution

**1. Élimination de $x$.**

On annule $x$ dans (2) en calculant $(2) - 2 \times (1)$ :
$$
(2x - y + z) - 2(x + 2y + z) = 4 - 2 \times 7
$$
soit
$$
-5y - z = -10, \quad \text{c'est-à-dire} \quad 5y + z = 10 \quad (2')
$$

On annule $x$ dans (3) en calculant $(3) - 3 \times (1)$ :
$$
(3x + y - 2z) - 3(x + 2y + z) = 1 - 3 \times 7
$$
soit
$$
-5y - 5z = -20, \quad \text{c'est-à-dire} \quad y + z = 4 \quad (3')
$$

**2. Système réduit à deux inconnues.**

$$
\begin{cases}
5y + z = 10 & (2') \\
y + z = 4 & (3')
\end{cases}
$$

On retranche (3') de (2') :
$$
(5y + z) - (y + z) = 10 - 4 \quad \Longrightarrow \quad 4y = 6 \quad \Longrightarrow \quad y = \frac{3}{2}.
$$

En reportant dans (3') :
$$
\frac{3}{2} + z = 4 \quad \Longrightarrow \quad z = 4 - \frac{3}{2} = \frac{5}{2}.
$$

**3. Remontée et vérification.**

Dans (1) :
$$
x + 2 \times \frac{3}{2} + \frac{5}{2} = 7 \quad \Longrightarrow \quad x + 3 + \frac{5}{2} = 7 \quad \Longrightarrow \quad x = 4 - \frac{5}{2} = \frac{3}{2}.
$$

La solution candidate est donc $\left(\dfrac{3}{2}\,;\,\dfrac{3}{2}\,;\,\dfrac{5}{2}\right)$.

**Vérification dans (2)** :
$$
2 \times \frac{3}{2} - \frac{3}{2} + \frac{5}{2} = 3 - \frac{3}{2} + \frac{5}{2} = 3 + 1 = 4 \ \checkmark
$$

**Vérification dans (3)** :
$$
3 \times \frac{3}{2} + \frac{3}{2} - 2 \times \frac{5}{2} = \frac{9}{2} + \frac{3}{2} - 5 = 6 - 5 = 1 \ \checkmark
$$

Le système est compatible déterminé : il admet l’unique solution
$$
x = \frac{3}{2}, \quad y = \frac{3}{2}, \quad z = \frac{5}{2}.
$$

:::remarque Réflexe de contrôle
Le point d’intersection de trois plans se vérifie toujours dans les trois équations initiales : une erreur sur une ligne de calcul se détecte immédiatement.
:::
