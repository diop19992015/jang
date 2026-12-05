---
titre: Barycentre et équation paramétrique d’une droite
difficulte: 1
type: entrainement
indices:
  - Applique la formule G = (αA + βB + γC)/(α + β + γ) en calculant x et y séparément.
  - Pour regrouper A et B, calcule d’abord le barycentre D de poids 1 + 2 = 3, puis le milieu de [DC].
  - Pour la droite (AB), prends un point et le vecteur directeur AB, puis cherche t tel que x = 4.
---

## Énoncé

On donne les points $A(1\,;\,2)$, $B(3\,;\,4)$ et $C(5\,;\,0)$.

1. Déterminer les coordonnées du point $G$, barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,2)\,;\,(C\,;\,3)\}$.
2. Déterminer les coordonnées du point $D$, barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,2)\}$, puis montrer que $G$ est le milieu de $[DC]$.
3. Écrire une équation paramétrique de la droite $(AB)$.
4. Le point $K(4\,;\,5)$ appartient-il à la droite $(AB)$ ? Justifier.

## Solution

**1. Barycentre $G$ du système $\{(A\,;\,1)\,;\,(B\,;\,2)\,;\,(C\,;\,3)\}$.**

La somme des poids vaut $1 + 2 + 3 = 6 \neq 0$ : le barycentre existe. On applique la formule :

$$
x_G = \frac{1 \times 1 + 2 \times 3 + 3 \times 5}{6} = \frac{1 + 6 + 15}{6} = \frac{22}{6} = \frac{11}{3},
$$

$$
y_G = \frac{1 \times 2 + 2 \times 4 + 3 \times 0}{6} = \frac{2 + 8 + 0}{6} = \frac{10}{6} = \frac{5}{3}.
$$

Donc

$$
\boxed{G\left(\frac{11}{3}\,;\,\frac{5}{3}\right)}.
$$

**2. Barycentre $D$ puis milieu de $[DC]$.**

$D$ est le barycentre de $\{(A\,;\,1)\,;\,(B\,;\,2)\}$, somme des poids $= 3$ :

$$
x_D = \frac{1 \times 1 + 2 \times 3}{3} = \frac{7}{3}, \qquad y_D = \frac{1 \times 2 + 2 \times 4}{3} = \frac{10}{3}.
$$

Donc $D\left(\dfrac{7}{3}\,;\,\dfrac{10}{3}\right)$.

**Barycentres partiels :** $D$ porte la somme des poids de $A$ et $B$, soit $3$. Le système $\{(A\,;\,1)\,;\,(B\,;\,2)\,;\,(C\,;\,3)\}$ devient donc $\{(D\,;\,3)\,;\,(C\,;\,3)\}$. Les poids étant égaux, $G$ est le **milieu** de $[DC]$.

**Vérification par les coordonnées :**

$$
\text{Milieu de } [DC] = \left(\frac{\frac{7}{3} + 5}{2}\,;\,\frac{\frac{10}{3} + 0}{2}\right) = \left(\frac{\frac{22}{3}}{2}\,;\,\frac{\frac{10}{3}}{2}\right) = \left(\frac{11}{3}\,;\,\frac{5}{3}\right) = G. \quad \checkmark
$$

**3. Équation paramétrique de $(AB)$.**

On part du point $A(1\,;\,2)$ avec le vecteur directeur

$$
\overrightarrow{AB}(3 - 1\,;\,4 - 2) = (2\,;\,2), \text{ ou plus simplement } \vec{d}(1\,;\,1).
$$

L’équation paramétrique est

$$
\boxed{\begin{cases} x = 1 + t \\ y = 2 + t \end{cases} \qquad t \in \mathbb{R}}.
$$

**Vérification avec $B$ :** il faut $t = 2$, ce qui donne $x = 3$ et $y = 4$. ✓

**4. Appartenance du point $K(4\,;\,5)$.**

$K$ appartient à $(AB)$ si et seulement s’il existe $t \in \mathbb{R}$ tel que

$$
\begin{cases} 1 + t = 4 \\ 2 + t = 5 \end{cases}
$$

La première équation donne $t = 3$, et la seconde donne $t = 3$ également : le même paramètre convient, donc

$$
\boxed{K(4\,;\,5) \text{ appartient à } (AB)}.
$$

Autre justification : $\overrightarrow{AK}(3\,;\,3) = 3\,(1\,;\,1) = 3\,\overrightarrow{d}$ est bien colinéaire à $\vec{d}$.

:::remarque Contrôle rapide
Les trois points $A(1\,;\,2)$, $K(4\,;\,5)$, $B(3\,;\,4)$ ont des coordonnées telles que $y - x$ vaut $1$, $1$ et $1$ : ils vérifient tous $y = x + 1$, ce qui confirme l’alignement.
:::
