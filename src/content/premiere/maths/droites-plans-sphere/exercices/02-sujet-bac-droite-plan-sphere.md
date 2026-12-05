---
titre: Sujet type BAC — Droite, plan et sphère
difficulte: 3
type: bac
annee: 2023
indices:
  - Le vecteur directeur de $(MN)$ est $\overrightarrow{MN}$ : calcule-le d’abord, puis simplifie par un multiple non nul.
  - Pour deux équations cartésiennes, élimine le paramètre entre deux équations paramétriques.
  - Pour le plan, il te faut trois points : utilise $\overrightarrow{MN}$ et $\overrightarrow{MR}$, puis cherche un vecteur normal.
  - Pour la sphère de diamètre $[MN]$, le centre est le milieu de $[MN]$ et le rayon vaut la moitié de $\left\|\overrightarrow{MN}\right\|$.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j},\vec{k})$, on considère les points
$$
M(-1\,;\,2\,;\,1), \qquad N(3\,;\,2\,;\,-3), \qquad R(1\,;\,0\,;\,2).
$$

**Partie A — La droite (3 points)**

1. (2 pts) Déterminer une représentation paramétrique de la droite $(MN)$.
2. (1 pt) Écrire deux équations cartésiennes de $(MN)$, puis vérifier que le point $P(5\,;\,2\,;\,-5)$ appartient à $(MN)$.

**Partie B — Le plan (4 points)**

3. (3 pts) Déterminer une équation cartésienne du plan $\mathcal{P}$ passant par les points $M$, $N$ et $R$.
4. (1 pt) Le point $T(2\,;\,-1\,;\,4)$ appartient-il au plan $\mathcal{P}$ ?

**Partie C — La sphère (3 points)**

5. (2 pts) On considère la sphère $\mathcal{S}$ qui a pour diamètre le segment $[MN]$. Donner son centre, son rayon, puis écrire son équation.
6. (1 pt) Vérifier que le point $U(-1\,;\,2\,;\,-3)$ appartient à $\mathcal{S}$.

## Solution

**Partie A**

**1.** Calculons le vecteur directeur :
$$
\overrightarrow{MN} = (3 - (-1)\,;\,2 - 2\,;\,-3 - 1) = (4\,;\,0\,;\,-4),
$$
proportionnel à $\vec{u}(1\,;\,0\,;\,-1)$. La droite $(MN)$ passe par $M(-1\,;\,2\,;\,1)$, donc
$$
\left\{
\begin{aligned}
x &= -1 + t \\
y &= 2 \\
z &= 1 - t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Contrôle : $t = 0$ donne $M$ ✓ ; $t = 4$ donne $(3\,;\,2\,;\,-3) = N$ ✓.

**2.** On élimine $t$ par paires : $t = x + 1$ et $t = 1 - z$, donc
$$
x + 1 = 1 - z \iff x + z = 0,
$$
et la seconde équation est $y = 2$. Ainsi
$$
(MN) : \left\{\begin{aligned} x + z &= 0 \\ y &= 2 \end{aligned}\right.
$$

Pour $P(5\,;\,2\,;\,-5)$ : $y = 2$ ✓ et $5 + (-5) = 0$ ✓. Les deux équations sont vérifiées, donc **$P$ appartient à $(MN)$** (c’est le point du paramètre $t = 6$, car $x = -1 + 6 = 5$ et $z = 1 - 6 = -5$).

**Partie B**

**3.** Le plan $\mathcal{P}$ contient $\overrightarrow{MN} = (4\,;\,0\,;\,-4)$, proportionnel à $\vec{v}(1\,;\,0\,;\,-1)$, et
$$
\overrightarrow{MR} = (1 - (-1)\,;\,0 - 2\,;\,2 - 1) = (2\,;\,-2\,;\,1).
$$
Cherchons $\vec{n}(a\,;\,b\,;\,c)$ tel que $\vec{n} \cdot \vec{v} = 0$ et $\vec{n} \cdot \overrightarrow{MR} = 0$ :
$$
a - c = 0 \Rightarrow a = c, \qquad 2a - 2b + c = 0.
$$
Avec $c = a$, la seconde équation devient $3a - 2b = 0$, soit $b = \dfrac{3a}{2}$. En prenant $a = 2$ : $c = 2$ et $b = 3$, donc $\vec{n}(2\,;\,3\,;\,2)$.

Vérifications : $\vec{n} \cdot \vec{v} = 2 - 2 = 0$ ✓ et $\vec{n} \cdot \overrightarrow{MR} = 4 - 6 + 2 = 0$ ✓.

L’équation du plan passant par $M(-1\,;\,2\,;\,1)$ :
$$
2(x + 1) + 3(y - 2) + 2(z - 1) = 0,
$$
soit, après développement,
$$
2x + 2 + 3y - 6 + 2z - 2 = 0 \iff 2x + 3y + 2z = 6.
$$

Vérifications : $M$ : $-2 + 6 + 2 = 6$ ✓ ; $N$ : $6 + 6 - 6 = 6$ ✓ ; $R$ : $2 + 0 + 4 = 6$ ✓.

**4.** Pour $T(2\,;\,-1\,;\,4)$ :
$$
2 \times 2 + 3 \times (-1) + 2 \times 4 = 4 - 3 + 8 = 9 \neq 6.
$$
L’équation n’est pas vérifiée : **$T$ n’appartient pas au plan $\mathcal{P}$**.

**Partie C**

**5.** Le centre de $\mathcal{S}$ est le milieu de $[MN]$ :
$$
S\left(\frac{-1 + 3}{2}\,;\,\frac{2 + 2}{2}\,;\,\frac{1 + (-3)}{2}\right) = S(1\,;\,2\,;\,-1).
$$

Le rayon vaut la moitié de la longueur du diamètre $\left\|\overrightarrow{MN}\right\|$ :
$$
\left\|\overrightarrow{MN}\right\| = \sqrt{4^2 + 0^2 + (-4)^2} = \sqrt{32} = 4\sqrt{2},
$$
donc
$$
R = \frac{4\sqrt{2}}{2} = 2\sqrt{2}, \qquad R^2 = 8.
$$

Équation de $\mathcal{S}$ :
$$
(x - 1)^2 + (y - 2)^2 + (z + 1)^2 = 8.
$$

**6.** Deux méthodes valent, la seconde est plus rapide à présenter :

*Méthode 1 — distance au centre.* Pour $U(-1\,;\,2\,;\,-3)$ :
$$
(x_U - 1)^2 + (y_U - 2)^2 + (z_U + 1)^2 = (-2)^2 + 0^2 + (-2)^2 = 4 + 0 + 4 = 8 = R^2.
$$
Donc $U$ appartient à $\mathcal{S}$.

*Méthode 2 — angle droit.* $\overrightarrow{MU} = (0\,;\,0\,;\,-4)$ et $\overrightarrow{NU} = (-4\,;\,4\,;\,0)$, donc
$$
\overrightarrow{MU} \cdot \overrightarrow{NU} = 0 \times (-4) + 0 \times 4 + (-4) \times 0 = 0.
$$
Le triangle $MUN$ est rectangle en $U$ : d’après la caractérisation du triangle rectangle, $U$ est sur la sphère de diamètre $[MN]$.

:::methode Ce que le correcteur attend
- Un vecteur directeur calculé et simplifié, une paramétrique avec $t \in \mathbb{R}$ et un contrôle avec le second point.
- Les deux équations cartésiennes (et non une seule) et un remplacement explicite pour $P$.
- Le plan obtenu à partir de **deux** vecteurs, avec un vecteur normal justifié par deux produits scalaires nuls et les trois points vérifiés.
- Le centre de sphère donné comme milieu, le rayon calculé avec la norme de $\overrightarrow{MN}$, et la vérification de $U$.
:::

:::erreur Erreurs qui coûtent des points
1. Écrire une seule équation pour la droite $(MN)$.
2. Oublier de vérifier les trois points dans l’équation du plan (les coefficients restants peuvent être multiples).
3. Prendre $R = \left\|\overrightarrow{MN}\right\|$ au lieu de la moitié : le rayon d’une sphère de diamètre $[MN]$ vaut $\dfrac{\left\|\overrightarrow{MN}\right\|}{2}$.
:::
