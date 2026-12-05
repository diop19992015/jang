---
titre: Vecteurs, droite et plan dans l’espace
difficulte: 1
type: entrainement
indices:
  - Pour $\overrightarrow{AB}$, prends $B - A$ coordonnée par coordonnée.
  - Pour l’alignement, calcule $\overrightarrow{PS} = k\,\overrightarrow{PQ}$ et vérifie que le même $k$ convient aux trois coordonnées.
  - Pour le plan, utilise $a(x - x_P) + b(y - y_P) + c(z - z_P) = 0$ avec la normale donnée.
  - Pour la sphère, identifie $2u$, $2v$, $2w$ et $t$ puis applique $R^2 = u^2 + v^2 + w^2 - t$.
---

## Énoncé

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j},\vec{k})$, on considère les points
$$
P(2\,;\,-1\,;\,3), \qquad Q(5\,;\,3\,;\,-1).
$$

1. Calculer les coordonnées du vecteur $\overrightarrow{PQ}$, puis sa norme $\left\|\overrightarrow{PQ}\right\|$.
2. Déterminer si les points $P$, $Q$ et $S(8\,;\,7\,;\,-5)$ sont alignés.
3. Déterminer une représentation paramétrique de la droite $(PQ)$.
4. Soit $\mathcal{P}$ le plan passant par $P$ et de vecteur normal $\vec{n}(1\,;\,-1\,;\,2)$. Écrire une équation cartésienne de $\mathcal{P}$, puis vérifier que le point $T(6\,;\,1\,;\,2)$ appartient à $\mathcal{P}$.
5. Soit $\mathcal{S}$ la sphère d’équation
$$
x^2 + y^2 + z^2 + 2x - 4y + 4z - 12 = 0.
$$
Donner le centre et le rayon de $\mathcal{S}$.

## Solution

**1.** Par définition,
$$
\overrightarrow{PQ} = (x_Q - x_P\,;\,y_Q - y_P\,;\,z_Q - z_P) = (5 - 2\,;\,3 - (-1)\,;\,-1 - 3) = (3\,;\,4\,;\,-4).
$$

Sa norme est
$$
\left\|\overrightarrow{PQ}\right\| = \sqrt{3^2 + 4^2 + (-4)^2} = \sqrt{9 + 16 + 16} = \sqrt{41}.
$$

**2.** Calculons
$$
\overrightarrow{PS} = (8 - 2\,;\,7 - (-1)\,;\,-5 - 3) = (6\,;\,8\,;\,-8).
$$
Or
$$
(6\,;\,8\,;\,-8) = 2 \times (3\,;\,4\,;\,-4) = 2\,\overrightarrow{PQ}.
$$
Le même rapport $k = 2$ convient aux trois coordonnées, donc $\overrightarrow{PS} = 2\,\overrightarrow{PQ}$ : les vecteurs sont proportionnels et les points $P$, $Q$, $S$ sont **alignés** (avec $Q$ milieu de $[PS]$, car $k = 2$ signifie $\overrightarrow{PQ} = \overrightarrow{QS}$).

**3.** La droite $(PQ)$ passe par $P(2\,;\,-1\,;\,3)$ et a pour vecteur directeur $\overrightarrow{PQ} = (3\,;\,4\,;\,-4)$. Un point $M(x\,;\,y\,;\,z)$ appartient à $(PQ)$ si et seulement si $\overrightarrow{PM} = t\,\overrightarrow{PQ}$, soit
$$
\left\{
\begin{aligned}
x &= 2 + 3t \\
y &= -1 + 4t \\
z &= 3 - 4t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Contrôle : pour $t = 0$ on retrouve $P$, pour $t = 1$ on obtient $(5\,;\,3\,;\,-1) = Q$ ✓.

**4.** Le plan $\mathcal{P}$ passe par $P(2\,;\,-1\,;\,3)$ et a pour normale $\vec{n}(1\,;\,-1\,;\,2)$, donc son équation est
$$
1(x - 2) - 1\big(y - (-1)\big) + 2(z - 3) = 0.
$$
En développant :
$$
x - 2 - y - 1 + 2z - 6 = 0 \iff x - y + 2z = 9.
$$

Vérification avec $T(6\,;\,1\,;\,2)$ :
$$
6 - 1 + 2 \times 2 = 6 - 1 + 4 = 9.
$$
L’équation est vérifiée, donc $T$ appartient bien au plan $\mathcal{P}$.

(Vérification avec $P$ : $2 - (-1) + 2 \times 3 = 2 + 1 + 6 = 9$ ✓.)

**5.** La sphère s’écrit sous la forme $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0$ avec
$$
2u = 2 \Rightarrow u = 1, \qquad 2v = -4 \Rightarrow v = -2, \qquad 2w = 4 \Rightarrow w = 2, \qquad t = -12.
$$

Le centre est $(-u\,;\,-v\,;\,-w) = (-1\,;\,2\,;\,-2)$ et
$$
R^2 = u^2 + v^2 + w^2 - t = 1 + 4 + 4 - (-12) = 21,
$$
donc $R = \sqrt{21}$.

Contrôle en forme canonique : $(x + 1)^2 + (y - 2)^2 + (z + 2)^2 = x^2 + y^2 + z^2 + 2x - 4y + 4z + 9$, et $9 - 21 = -12$ ✓.

:::remarque Ce que ce genre d’exercice vérifie
On retrouve les quatre réflexes du chapitre : « arrivée moins départ », rapport unique pour l’alignement, normale pour le plan, signes opposés pour le centre de la sphère. Un calcul de contrôle (remplacement des points) doit systématiquement clore la réponse.
:::
