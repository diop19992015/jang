---
titre: Points invariants, images et composition d’isométries
difficulte: 1
type: entrainement
indices:
  - Liste d’abord les points invariants de chaque transformation avant de composer.
  - Pour calculer une image, applique les transformations dans l’ordre donné.
  - Rappelle-toi : deux axes parallèles à distance d donnent une translation de norme 2d.
---

## Énoncé

On donne le point $A(2\,;\,1)$, le point $O(0\,;\,0)$, la droite $(\Delta)$ d’équation $y = 0$ (l’axe des abscisses) et le vecteur $\vec{v}(3\,;\,4)$.

1. Donner les points invariants de la translation $T$ de vecteur $\vec{v}$, puis calculer $T(A)$.
2. Donner les points invariants de la symétrie orthogonale $S$ d’axe $(\Delta)$, puis calculer $S(A)$.
3. Soit $R$ la rotation de centre $O$ d’angle $90°$ (sens direct). Donner ses points invariants et calculer $R(A)$.
4. Déterminer la nature de la transformation $S \circ T$ (translation suivie de symétrie) et justifier.
5. Soient $(\Delta_1) : y = 0$ et $(\Delta_2) : y = 4$ deux axes parallèles. Déterminer la nature et les paramètres de $S_1 \circ S_2$ (symétries orthogonales respectives).

## Solution

**1.** La translation de vecteur $\vec{v} \neq \vec{0}$ **n’a aucun point invariant** : en effet, $T(M) = M + \vec{v} = M$ impliquerait $\vec{v} = \vec{0}$, ce qui est exclu.

$$
T(A) = A + \vec{v} = (2 + 3\,;\,1 + 4) = \boxed{(5\,;\,5)}.
$$

**2.** La symétrie orthogonale d’axe $(\Delta)$ a pour points invariants **tous les points de $(\Delta)$**, c’est-à-dire tous les points de coordonnées $(x\,;\,0)$.

Pour $A(2\,;\,1)$, le projeté orthogonal sur $(\Delta)$ est $H(2\,;\,0)$ ; comme $AH = HA'$, on obtient
$$
S(A) = \boxed{(2\,;\,-1)}.
$$
Vérification : $S$ conserve les distances, $OA = \sqrt{5} = OS(A)$ ✓.

**3.** La rotation de centre $O$ a pour unique point invariant **le centre $O$ lui-même** (tout point distinct de $O$ est déplacé).

La rotation directe de $90°$ envoie $(x\,;\,y)$ sur $(-y\,;\,x)$, donc
$$
R(A) = \boxed{(-1\,;\,2)}.
$$
Vérification : $OA = \sqrt{2^2 + 1^2} = \sqrt{5}$ et $OR(A) = \sqrt{(-1)^2 + 2^2} = \sqrt{5}$ : la distance est conservée ✓.

**4.** $S \circ T$ est la composée d’une transformation **directe** (translation) et d’une transformation **indirecte** (symétrie) : le résultat est donc **indirect**. Calculons-le : $T$ envoie $(x\,;\,y)$ sur $(x + 3\,;\,y + 4)$, puis $S$ envoie ce point sur $(x + 3\,;\,-y - 4)$. Cette transformation n’a **aucun point invariant** (il faudrait $x + 3 = x$) : ce n’est donc pas une symétrie orthogonale. C’est une **symétrie glissée** : la symétrie d’axe $y = -2$ suivie de la translation de vecteur $(3\,;\,0)$, parallèle à cet axe. On n’obtiendrait une symétrie orthogonale que si $\vec{v}$ était **perpendiculaire** à $(\Delta)$.

**5.** $(\Delta_1)$ et $(\Delta_2)$ sont **parallèles**, à distance $d = 4$. D’après la règle, $S_1 \circ S_2$ est une **translation** de norme
$$
2d = 2 \times 4 = \boxed{8},
$$
direction **perpendiculaire** aux axes, c’est-à-dire verticale. Précisons : pour $x' = S_1(S_2(x))$, un point $(x\,;\,y)$ devient d’abord $(x\,;\,8-y)$ par $S_2$, puis $(x\,;\,y-8)$ par $S_1$ : c’est la translation de vecteur $\vec{w}(0\,;\,-8)$. L’ordre inverse donnerait $\vec{w}(0\,;\,+8)$.

:::remarque Vérification
Ta réponse est complète si elle donne : **aucun** point invariant pour la translation, **l’axe** pour la symétrie, **le centre** pour la rotation, $T(A) = (5\,;\,5)$, $S(A) = (2\,;\,-1)$, $R(A) = (-1\,;\,2)$, et une translation de norme **8** pour la composition des deux axes parallèles.
:::
