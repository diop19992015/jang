---
titre: Coordonnées, alignement et coplanarité
difficulte: 1
type: entrainement
indices:
  - Coordonnées d'un vecteur : $\overrightarrow{AB} = B - A$, coordonnée par coordonnée.
  - Alignement : deux vecteurs de **même origine**, coordonnées proportionnelles.
  - Coplanarité : poser $\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$ et vérifier **toutes** les coordonnées.
---

## Énoncé

On donne les points $A(1\,;\,2\,;\,3)$, $B(4\,;\,0\,;\,5)$, $C(3\,;\,6\,;\,9)$ et les vecteurs $\vec{u}(2\,;\,4\,;\,6)$, $\vec{v}(-1\,;\,-2\,;\,-3)$.

1. Calculer $\overrightarrow{AB}$ puis le milieu $M$ du segment $[AB]$.
2. Montrer que $\vec{u}$ et $\vec{v}$ sont colinéaires.
3. Déterminer si les points $A$, $B$, $C$ sont alignés.
4. Soient $P(0\,;\,0\,;\,0)$, $Q(1\,;\,0\,;\,0)$, $R(0\,;\,1\,;\,0)$, $S(2\,;\,3\,;\,1)$ et $S'(2\,;\,3\,;\,0)$. Dire si $P$, $Q$, $R$, $S$ sont coplanaires, puis si $P$, $Q$, $R$, $S'$ le sont.
5. Soient $U(1\,;\,0\,;\,0)$, $V(0\,;\,1\,;\,0)$, $W(1\,;\,1\,;\,1)$. Montrer que $(\overrightarrow{OU}\,;\,\overrightarrow{OV}\,;\,\overrightarrow{OW})$ est une base de l'espace, puis calculer la longueur $\overline{AB}$.

## Solution

**1. Vecteur et milieu.**

$$
\overrightarrow{AB} = (4 - 1\,;\,0 - 2\,;\,5 - 3) = \boxed{(3\,;\,-2\,;\,2)}.
$$

$$
M\left(\frac{1 + 4}{2}\,;\,\frac{2 + 0}{2}\,;\,\frac{3 + 5}{2}\right) = \boxed{\left(\frac{5}{2}\,;\,1\,;\,4\right)}.
$$

**2. Colinéarité de $\vec{u}$ et $\vec{v}$.**

On cherche un réel $\lambda$ tel que $\vec{u} = \lambda\vec{v}$ :

$$
2 = \lambda \times (-1) \Rightarrow \lambda = -2, \qquad 4 = \lambda \times (-2) \Rightarrow \lambda = -2, \qquad 6 = \lambda \times (-3) \Rightarrow \lambda = -2.
$$

Le même $\lambda = -2$ convient aux trois coordonnées : $\vec{u} = -2\vec{v}$, donc $\boxed{\vec{u} \parallel \vec{v}}$ (vecteurs colinéaires de sens contraires).

**3. Alignement de $A$, $B$, $C$.**

On prend les vecteurs de même origine $A$ :

$$
\overrightarrow{AB} = (3\,;\,-2\,;\,2), \qquad \overrightarrow{AC} = (3 - 1\,;\,6 - 2\,;\,9 - 3) = (2\,;\,4\,;\,6).
$$

Les rapports : $\dfrac{2}{3} \neq \dfrac{4}{-2}$ : les coordonnées ne sont **pas** proportionnelles. Autrement dit, $\overrightarrow{AC}$ n'est pas multiple de $\overrightarrow{AB}$ : $\boxed{A, B, C \text{ ne sont pas alignés}}$ (ils forment un triangle).

**4. Coplanarité de $P$, $Q$, $R$, $S$ puis de $P$, $Q$, $R$, $S'$.**

Les points $P$, $Q$, $R$ ne sont pas alignés ($\overrightarrow{PQ} = (1\,;\,0\,;\,0)$ et $\overrightarrow{PR} = (0\,;\,1\,;\,0)$ ne sont pas colinéaires). On cherche $\alpha$, $\beta$ tels que $\overrightarrow{PS} = \alpha\,\overrightarrow{PQ} + \beta\,\overrightarrow{PR}$ :

$$
(2\,;\,3\,;\,1) = \alpha(1\,;\,0\,;\,0) + \beta(0\,;\,1\,;\,0) = (\alpha\,;\,\beta\,;\,0).
$$

En coordonnée $z$ : $1 = 0$, ce qui est impossible. Le système n'admet aucune solution : $\boxed{P, Q, R, S \text{ ne sont pas coplanaires}}$.

Pour $S'(2\,;\,3\,;\,0)$ : la même identification donne $\alpha = 2$, $\beta = 3$ et la coordonnée $z$ ($0 = 0$) est vérifiée. Comme $\overrightarrow{PS'} = 2\,\overrightarrow{PQ} + 3\,\overrightarrow{PR}$ est bien une combinaison linéaire : $\boxed{P, Q, R, S' \text{ sont coplanaires}}$ (ils appartiennent tous au plan $z = 0$).

**5. Base et longueur.**

*Base.* Cherchons $\alpha$, $\beta$, $\gamma$ tels que $\alpha\,\overrightarrow{OU} + \beta\,\overrightarrow{OV} + \gamma\,\overrightarrow{OW} = \vec{0}$ :

$$
\alpha(1\,;\,0\,;\,0) + \beta(0\,;\,1\,;\,0) + \gamma(1\,;\,1\,;\,1) = (\alpha + \gamma\,;\,\beta + \gamma\,;\,\gamma) = (0\,;\,0\,;\,0).
$$

La coordonnée $z$ donne $\gamma = 0$, puis $y$ donne $\beta = 0$, puis $x$ donne $\alpha = 0$. La seule combinaison linéaire nulle est la combinaison triviale : les trois vecteurs sont **non coplanaires**, donc $\boxed{(\overrightarrow{OU}\,;\,\overrightarrow{OV}\,;\,\overrightarrow{OW}) \text{ est une base de l'espace}}$.

*Longueur.* D'après le théorème de Pythagore dans le repère orthonormé :

$$
\overline{AB} = \sqrt{3^2 + (-2)^2 + 2^2} = \sqrt{9 + 4 + 4} = \boxed{\sqrt{17}} \approx 4,12.
$$

:::remarque Vérification
Réponses attendues : $\overrightarrow{AB} = (3\,;\,-2\,;\,2)$ et $M\left(\frac{5}{2}\,;\,1\,;\,4\right)$ ; $\vec{u} = -2\vec{v}$ donc colinéaires ; $A$, $B$, $C$ non alignés ; $P$, $Q$, $R$, $S$ non coplanaires mais $P$, $Q$, $R$, $S'$ coplanaires ; base vérifiée et $\overline{AB} = \sqrt{17}$.
:::
