---
titre: Représentation paramétrique, plan et sphère
difficulte: 1
type: entrainement
indices:
  - Le vecteur directeur de la droite est $\overrightarrow{AB}$ (ou tout multiple non nul).
  - Élimine le paramètre par paires pour obtenir les deux équations cartésiennes.
  - Pour le plan, remplace $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$ puis développe.
  - Pour la sphère, identifie $2u$, $2v$, $2w$, $t$ et applique $R^2 = u^2 + v^2 + w^2 - t$.
---

## Énoncé

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j},\vec{k})$, on considère les points
$$
A(-1\,;\,2\,;\,0), \qquad B(2\,;\,2\,;\,3).
$$

1. Calculer le vecteur $\overrightarrow{AB}$.
2. Écrire une représentation paramétrique de la droite $(AB)$, puis vérifier que le point $B$ en fait partie (en donnant la valeur de $t$ correspondante).
3. Déterminer deux équations cartésiennes de $(AB)$.
4. Soit $\mathcal{P}$ le plan passant par $A$ et de vecteur normal $\vec{n}(2\,;\,-1\,;\,4)$. Écrire une équation cartésienne de $\mathcal{P}$, puis dire si $B$ appartient à $\mathcal{P}$.
5. Soit $\mathcal{S}$ la sphère d’équation
$$
x^2 + y^2 + z^2 + 6x - 4y - 2z + 4 = 0.
$$
Donner le centre et le rayon de $\mathcal{S}$.

## Solution

**1.** « Arrivée moins départ » :
$$
\overrightarrow{AB} = (2 - (-1)\,;\,2 - 2\,;\,3 - 0) = (3\,;\,0\,;\,3).
$$

**2.** Le vecteur $\overrightarrow{AB} = (3\,;\,0\,;\,3)$ est proportionnel à $\vec{u}(1\,;\,0\,;\,1)$. La droite $(AB)$ passe par $A(-1\,;\,2\,;\,0)$ avec ce vecteur directeur :
$$
\left\{
\begin{aligned}
x &= -1 + t \\
y &= 2 \\
z &= t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Pour retrouver $B(2\,;\,2\,;\,3)$, il faut $x = -1 + t = 2$, donc $t = 3$ ; alors $z = t = 3$ ✓ et $y = 2$ ✓. Donc $B$ appartient à $(AB)$, pour $t = 3$.

**3.** On élimine $t$ par paires : $t = x + 1$ et $t = z$ donnent
$$
x + 1 = z \iff x - z = -1,
$$
et la seconde équation est $y = 2$ (indépendante de $t$). Deux équations cartésiennes de $(AB)$ sont donc
$$
\left\{\begin{aligned} y &= 2 \\ x - z &= -1 \end{aligned}\right.
$$

Vérifications : pour $A$ : $y = 2$ ✓ et $-1 - 0 = -1$ ✓ ; pour $B$ : $2 = 2$ ✓ et $2 - 3 = -1$ ✓.

**4.** Le plan $\mathcal{P}$ passe par $A(-1\,;\,2\,;\,0)$ et a pour normale $\vec{n}(2\,;\,-1\,;\,4)$ :
$$
2\big(x - (-1)\big) - 1(y - 2) + 4(z - 0) = 0,
$$
soit
$$
2x + 2 - y + 2 + 4z = 0 \iff 2x - y + 4z = -4.
$$

Contrôle avec $A$ : $2 \times (-1) - 2 + 4 \times 0 = -4$ ✓.

Pour $B(2\,;\,2\,;\,3)$ :
$$
2 \times 2 - 2 + 4 \times 3 = 4 - 2 + 12 = 14 \neq -4.
$$
L’équation n’est pas vérifiée : **$B$ n’appartient pas au plan $\mathcal{P}$**.

**5.** On identifie avec $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0$ :
$$
2u = 6 \Rightarrow u = 3, \quad 2v = -4 \Rightarrow v = -2, \quad 2w = -2 \Rightarrow w = -1, \quad t = 4.
$$

Le centre est $(-u\,;\,-v\,;\,-w) = (-3\,;\,2\,;\,1)$ et
$$
R^2 = u^2 + v^2 + w^2 - t = 9 + 4 + 1 - 4 = 10,
$$
donc $R = \sqrt{10}$.

Contrôle en forme canonique : $(x + 3)^2 + (y - 2)^2 + (z - 1)^2 = x^2 + y^2 + z^2 + 6x - 4y - 2z + 14$, et $14 - 10 = 4$ ✓.

:::remarque Réflexes à retenir
Le paramètre $t$ doit être donné avec son domaine ($t \in \mathbb{R}$) et contrôlé sur un point ; l’équation du plan doit être vérifiée avec les points de l’énoncé ; le centre de la sphère se lit avec des signes opposés. Trois gestes gratuits, trois groupes de points sécurisés.
:::
