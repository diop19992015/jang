---
titre: Sujet type BAC — Droite, plan et sphère dans l’espace
difficulte: 3
type: bac
annee: 2023
indices:
  - Calcule d’abord $\overrightarrow{AB}$ et $\overrightarrow{AC}$ : ils servent à la fois au test d’alignement et à la normale du plan.
  - Pour la droite, prends $\overrightarrow{AB}$ comme vecteur directeur ; pour deux équations cartésiennes, élimine le paramètre par paires.
  - Pour le plan, cherche $\vec{n}(a\,;\,b\,;\,c)$ vérifiant $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$, puis vérifie avec les trois points.
  - Pour la sphère, identifie $2u$, $2v$, $2w$, $t$ ; le centre doit être le milieu de $[AB]$ pour que $[AB]$ soit un diamètre.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j},\vec{k})$, on considère les points
$$
A(1\,;\,1\,;\,0), \qquad B(3\,;\,1\,;\,2), \qquad C(1\,;\,3\,;\,4).
$$

**Partie A — Vecteurs et alignement (2 points)**

1. (1 pt) Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. (1 pt) Déterminer si les points $A$, $B$, $C$ sont alignés.

**Partie B — La droite (3 points)**

3. (2 pts) Déterminer une représentation paramétrique de la droite $(AB)$.
4. (1 pt) Écrire deux équations cartésiennes de $(AB)$, puis justifier que $C$ n’appartient pas à $(AB)$.

**Partie C — Le plan (3 points)**

5. (2 pts) Déterminer une équation cartésienne du plan $\mathcal{P}$ passant par les points $A$, $B$ et $C$.
6. (1 pt) Le point $D(2\,;\,0\,;\,1)$ appartient-il au plan $\mathcal{P}$ ?

**Partie D — La sphère (2 points)**

7. (1 pt) On considère la sphère $\mathcal{S}$ d’équation
$$
x^2 + y^2 + z^2 - 4x - 2y - 2z + 4 = 0.
$$
Donner le centre et le rayon de $\mathcal{S}$.
8. (1 pt) Vérifier que $A$ et $B$ appartiennent à $\mathcal{S}$, puis conclure sur le segment $[AB]$.

## Solution

**Partie A**

**1.** Par définition, « arrivée moins départ » :
$$
\overrightarrow{AB} = (3 - 1\,;\,1 - 1\,;\,2 - 0) = (2\,;\,0\,;\,2),
$$
$$
\overrightarrow{AC} = (1 - 1\,;\,3 - 1\,;\,4 - 0) = (0\,;\,2\,;\,4).
$$

**2.** Si $A$, $B$, $C$ étaient alignés, il existerait un réel $k$ tel que $\overrightarrow{AC} = k\,\overrightarrow{AB}$. La première coordonnée donnerait $0 = 2k$, donc $k = 0$ ; mais la seconde coordonnée exigerait $2 = 0 \times 0 = 0$, ce qui est faux.

Autrement dit, $\dfrac{0}{2} = 0$ mais $\dfrac{2}{0}$ n’existe pas : les vecteurs ne sont pas proportionnels. Les points $A$, $B$, $C$ **ne sont pas alignés** (ils forment un triangle).

**Partie B**

**3.** La droite $(AB)$ passe par $A(1\,;\,1\,;\,0)$ et a pour vecteur directeur $\overrightarrow{AB} = (2\,;\,0\,;\,2)$, proportionnel à $\vec{u}(1\,;\,0\,;\,1)$. Le point $M(x\,;\,y\,;\,z)$ appartient à $(AB)$ si et seulement s’il existe $t \in \mathbb{R}$ tel que $\overrightarrow{AM} = t\,\vec{u}$, soit
$$
\left\{
\begin{aligned}
x &= 1 + t \\
y &= 1 \\
z &= t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Contrôle : $t = 0$ donne $A$ ✓ et $t = 2$ donne $(3\,;\,1\,;\,2) = B$ ✓.

**4.** En éliminant $t$ par paires dans le système :
- $t = x - 1$ et $t = z$ donnent $x - 1 = z$, soit
$$
x - z = 1;
$$
- l’équation $y = 1$ ne contient pas $t$.

Deux équations cartésiennes de $(AB)$ sont donc
$$
\left\{\begin{aligned} y &= 1 \\ x - z &= 1 \end{aligned}\right.
$$

(Vérification avec $A$ : $1 = 1$ et $1 - 0 = 1$ ✓ ; avec $B$ : $1 = 1$ et $3 - 2 = 1$ ✓.)

Le point $C(1\,;\,3\,;\,4)$ vérifie $x - z = 1 - 4 = -3 \neq 1$ ; de plus $y_C = 3 \neq 1$. L’équation $y = 1$ n’est donc pas vérifiée : **$C$ n’appartient pas à $(AB)$**.

**Partie C**

**5.** Le plan $\mathcal{P}$ contient $\overrightarrow{AB} = (2\,;\,0\,;\,2)$ et $\overrightarrow{AC} = (0\,;\,2\,;\,4)$. Cherchons un vecteur normal $\vec{n}(a\,;\,b\,;\,c)$ vérifiant
$$
\vec{n} \cdot \overrightarrow{AB} = 2a + 0b + 2c = 0 \quad \text{et} \quad \vec{n} \cdot \overrightarrow{AC} = 0a + 2b + 4c = 0.
$$
La première équation donne $a = -c$ ; la seconde donne $b = -2c$. En choisissant $c = -1$, on obtient $\vec{n}(1\,;\,2\,;\,-1)$.

Contrôle : $\vec{n} \cdot \overrightarrow{AB} = 2 + 0 - 2 = 0$ ✓ et $\vec{n} \cdot \overrightarrow{AC} = 0 + 4 - 4 = 0$ ✓.

L’équation du plan passant par $A(1\,;\,1\,;\,0)$ avec la normale $\vec{n}(1\,;\,2\,;\,-1)$ est
$$
1(x - 1) + 2(y - 1) - 1(z - 0) = 0,
$$
soit, après développement,
$$
x - 1 + 2y - 2 - z = 0 \iff x + 2y - z = 3.
$$

Vérifications : pour $B$ : $3 + 2 \times 1 - 2 = 3$ ✓ ; pour $C$ : $1 + 2 \times 3 - 4 = 3$ ✓.

**6.** On remplace les coordonnées de $D(2\,;\,0\,;\,1)$ dans le membre de gauche :
$$
2 + 2 \times 0 - 1 = 1 \neq 3.
$$
L’équation n’est pas vérifiée, donc **$D$ n’appartient pas au plan $\mathcal{P}$**.

**Partie D**

**7.** Par identification avec $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0$ :
$$
2u = -4 \Rightarrow u = -2, \quad 2v = -2 \Rightarrow v = -1, \quad 2w = -2 \Rightarrow w = -1, \quad t = 4.
$$
Le centre est $(-u\,;\,-v\,;\,-w) = (2\,;\,1\,;\,1)$ et
$$
R^2 = u^2 + v^2 + w^2 - t = 4 + 1 + 1 - 4 = 2,
$$
donc $R = \sqrt{2}$.

**8.** Vérification en remplaçant dans l’équation de $\mathcal{S}$ :
- pour $A(1\,;\,1\,;\,0)$ : $1 + 1 + 0 - 4 - 2 - 0 + 4 = 0$ ✓ ;
- pour $B(3\,;\,1\,;\,2)$ : $9 + 1 + 4 - 12 - 2 - 4 + 4 = 0$ ✓.

Donc $A$ et $B$ appartiennent tous deux à $\mathcal{S}$. De plus, le milieu de $[AB]$ est
$$
\left(\frac{1 + 3}{2}\,;\,\frac{1 + 1}{2}\,;\,\frac{0 + 2}{2}\right) = (2\,;\,1\,;\,1),
$$
ce qui est exactement le centre de $\mathcal{S}$. Comme le centre est le milieu de $[AB]$ et que les deux extrémités sont sur la sphère, **$[AB]$ est un diamètre de $\mathcal{S}$**.

Contrôle par la distance : $\left\|\overrightarrow{SA}\right\| = \sqrt{(1-2)^2 + (1-1)^2 + (0-1)^2} = \sqrt{2} = R$ ✓.

:::methode Ce que le correcteur attend
- Les coordonnées de vecteurs calculées avec « arrivée moins départ ».
- Un test d’alignement avec le même $k$ pour les trois coordonnées, et une conclusion explicite.
- Un vecteur normal justifié par deux produits scalaires nuls avant l’équation du plan.
- Les deux équations de la droite (et non une seule) avec une vérification des points.
- Le centre de sphère avec signes opposés, la vérification de $A$ et $B$, puis la conclusion « diamètre » fondée sur le milieu.
:::

:::erreur Erreurs qui coûtent des points
1. Oublier le signe de $z$ dans l’équation du plan : $-z$ et non $+z$.
2. N’écrire qu’une équation pour la droite : elle doit s’exprimer comme intersection de **deux** plans.
3. Conclure « $[AB]$ diamètre » sans montrer que le **centre est le milieu** de $[AB]$.
:::
