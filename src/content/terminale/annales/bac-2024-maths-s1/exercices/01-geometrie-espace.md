---
titre: Sujet type BAC — Géométrie dans l'espace (d'après BAC 2024)
difficulte: 2
type: bac
annee: 2024
indices:
  - Commence par écrire les coordonnées de tous les sommets avant tout calcul.
  - Le plan passe par trois points : utilise le produit vectoriel de deux vecteurs directeurs pour obtenir un vecteur normal.
  - Le volume d'un tétraèdre à arête trirectangle vaut un sixième du produit des trois arêtes.
---

## Énoncé

**Sujet type BAC — Exercice 1 (4 points).**

Dans l'espace, on considère le pavé $ABCDA'B'C'D'$ (les faces $ABCD$ et $A'B'C'D'$ sont parallèles) tel que :

$$
A(0\,;\;0\,;\;0), \quad B(4\,;\;0\,;\;0), \quad D(0\,;\;3\,;\;0), \quad A'(0\,;\;0\,;\;2)
$$

1. Donner les coordonnées des points $C$, $B'$ et $C'$. — **0,5 pt**
2. a) Déterminer les coordonnées du vecteur $\overrightarrow{AB} \wedge \overrightarrow{AD}$. — **0,5 pt**
   b) En déduire une équation cartésienne du plan $(ABCD)$. — **0,25 pt**
3. Déterminer une équation cartésienne du plan $(ABD')$. — **0,75 pt**
4. Déterminer les coordonnées du point $M$, intersection de la droite $(A'C)$ et du plan $(ABD')$, puis préciser la position de $M$ sur le segment $[A'C]$. — **1 pt**
5. Calculer le volume du tétraèdre $ABDA'$. — **1 pt**

## Solution

**1. Coordonnées des sommets.** Le pavé est engendré par les trois arêtes partant de $A$ :

$$
\overrightarrow{AB}(4\,;\;0\,;\;0), \qquad \overrightarrow{AD}(0\,;\;3\,;\;0), \qquad \overrightarrow{AA'}(0\,;\;0\,;\;2)
$$

Donc $C = B + D - A$, $B' = B + A'$ et $C' = C + A'$ :

$$
\boxed{C(4\,;\;3\,;\;0)}, \qquad \boxed{B'(4\,;\;0\,;\;2)}, \qquad \boxed{C'(4\,;\;3\,;\;2)}
$$

**2. a) Vecteur normal à la base.**

$$
\overrightarrow{AB} \wedge \overrightarrow{AD} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 4 & 0 & 0 \\ 0 & 3 & 0 \end{vmatrix} = (0 \times 0 - 0 \times 3\,;\;0 \times 0 - 4 \times 0\,;\;4 \times 3 - 0 \times 0)
$$

$$
\boxed{\overrightarrow{AB} \wedge \overrightarrow{AD} = (0\,;\;0\,;\;12)}
$$

**b) Équation du plan $(ABCD)$.** Pour $M(x\,;\;y\,;\;z) \in (ABCD)$ :

$$
\overrightarrow{AM} \cdot (0\,;\;0\,;\;12) = 0 \;\Longleftrightarrow\; 12z = 0
$$

$$
\boxed{(ABCD) : z = 0}
$$

Le plan $(ABCD)$ est bien le plan du sol du pavé.

**3. Équation du plan $(ABD')$.**

On a $D' = D + \overrightarrow{AA'} = (0\,;\;3\,;\;2)$, donc :

$$
\overrightarrow{AB}(4\,;\;0\,;\;0), \qquad \overrightarrow{AD'}(0\,;\;3\,;\;2)
$$

$$
\overrightarrow{AB} \wedge \overrightarrow{AD'} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 4 & 0 & 0 \\ 0 & 3 & 2 \end{vmatrix} = (0 \times 2 - 0 \times 3\,;\;0 \times 0 - 4 \times 2\,;\;4 \times 3 - 0 \times 0)
$$

$$
\overrightarrow{n} = (0\,;\;-8\,;\;12)
$$

On peut prendre $\overrightarrow{n} = (0\,;\;-2\,;\;3)$. En passant par $A(0;0;0)$ :

$$
\boxed{(ABD') : -2y + 3z = 0}
$$

**4. Intersection $M = (A'C) \cap (ABD')$.**

La droite $(A'C)$ a pour représentation paramétrique, avec $A'(0\,;\;0\,;\;2)$ et $\overrightarrow{A'C} = (4\,;\;3\,;\;-2)$ :

$$
\begin{cases} x = 4\lambda \\ y = 3\lambda \\ z = 2 - 2\lambda \end{cases} \quad (\lambda \in \mathbb{R})
$$

$M \in (ABD')$ s'écrit $-2y + 3z = 0$ :

$$
-2(3\lambda) + 3(2 - 2\lambda) = 0 \;\Longleftrightarrow\; -6\lambda + 6 - 6\lambda = 0 \;\Longleftrightarrow\; -12\lambda = -6 \;\Longleftrightarrow\; \lambda = \frac{1}{2}
$$

$$
\boxed{M\left(2\,;\;\frac{3}{2}\,;\;1\right)}
$$

Comme $\lambda = \dfrac{1}{2}$, le point $M$ est le **milieu** du segment $[A'C]$.

**5. Volume du tétraèdre $ABDA'$.**

Le tétraèdre $ABDA'$ a pour arêtes trirectangleles $\overrightarrow{AB}$, $\overrightarrow{AD}$, $\overrightarrow{AA'}$ (le pavé est rectangle) :

$$
V_{ABDA'} = \frac{1}{6} \times AB \times AD \times AA' = \frac{1}{6} \times 4 \times 3 \times 2
$$

$$
\boxed{V_{ABDA'} = 4}
$$

*(Vérification par le déterminant : $V = \dfrac{1}{6}\left|\det\begin{pmatrix} 4 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 2 \end{pmatrix}\right| = \dfrac{1}{6} \times 24 = 4$.)*
