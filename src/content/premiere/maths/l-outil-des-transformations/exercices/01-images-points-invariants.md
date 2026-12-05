---
titre: Images, points invariants et composition
difficulte: 1
type: entrainement
indices:
  - Applique la formule analytique de chaque transformation, coordonnée par coordonnée.
  - Pour les points invariants, pose la question « ce point est-il son propre image ? ».
  - Pour composer, travaille de droite à gauche : $S \circ T$ signifie $T$ d'abord, puis $S$.
---

## Énoncé

On donne le point $A(1\,;\,2)$, le point $B(4\,;\,6)$, l'origine $O(0\,;\,0)$, et les trois transformations suivantes du plan :

- $T$ : la translation de vecteur $\vec{v}(0\,;\,4)$ ;
- $H$ : l'homothétie de centre $O$ et de rapport $k = -\dfrac{1}{2}$ ;
- $S$ : la symétrie orthogonale d'axe $(Ox)$.

1. Calculer $T(A)$ et $T(B)$.
2. Calculer $H(A)$ et $H(B)$.
3. Calculer $S(A)$.
4. Donner, pour chacune des trois transformations, son ensemble de points invariants.
5. Déterminer la nature de la composée $S \circ T$, donner son expression analytique puis calculer $(S \circ T)(A)$.

## Solution

**1. Images par la translation.**

On ajoute le vecteur $\vec{v}(0\,;\,4)$ aux coordonnées de chaque point :
$$
T(A) = (1 + 0\,;\,2 + 4) = \boxed{(1\,;\,6)}, \qquad T(B) = (4 + 0\,;\,6 + 4) = \boxed{(4\,;\,10)}.
$$

Vérification de la propriété caractéristique : $\overrightarrow{AB} = (3\,;\,4)$ et $\overrightarrow{T(A)T(B)} = (4 - 1\,;\,10 - 6) = (3\,;\,4)$ : les deux vecteurs sont égaux, bien.

**2. Images par l'homothétie.**

Le centre est l'origine et le rapport vaut $-\dfrac{1}{2}$, donc $M(x\,;\,y) \mapsto M'\left(-\dfrac{x}{2}\,;\,-\dfrac{y}{2}\right)$ :
$$
H(A) = \left(-\frac{1}{2}\,;\,-1\right), \qquad H(B) = \left(-2\,;\,-3\right).
$$

Vérification : $\overrightarrow{OH(A)} = \left(-\dfrac{1}{2}\,;\,-1\right) = -\dfrac{1}{2}\,\overrightarrow{OA}$, comme demandé par la définition.

**3. Image par la symétrie.**

L'axe est $(Ox)$, donc on change le signe de l'ordonnée :
$$
S(A) = \boxed{(1\,;\,-2)}.
$$

Le point $A'(1\,;\,-2)$ est bien à égale distance de $(Ox)$ que $A$, de part et d'autre.

**4. Points invariants.**

- $T$ : **aucun point invariant**, car $\vec{v} \neq \vec{0}$ : $T(M) = M$ exigerait $\vec{v} = \vec{0}$.
- $H$ : **le centre $O$ seul**, car le rapport $k = -\dfrac{1}{2}$ est différent de $1$.
- $S$ : **tous les points de $(Ox)$**, c'est-à-dire les points de coordonnées $(x\,;\,0)$.

**5. Composée $S \circ T$.**

On applique d'abord $T$, puis $S$. Pour $M(x\,;\,y)$ :
$$
T(M) = (x\,;\,y+4), \qquad S\big(T(M)\big) = \big(x\,;\,-(y+4)\big) = (x\,;\,-y-4).
$$

Or la symétrie orthogonale d'axe la droite d'équation $y = -2$ a pour expression $M(x\,;\,y) \mapsto (x\,;\,2(-2) - y) = (x\,;\,-4 - y)$, qui coïncide avec la formule obtenue.

Donc $S \circ T$ est la **symétrie orthogonale d'axe la droite $y = -2$** (résultat indirect, cohérent : direct ◦ indirecte = indirecte). Son image de $A$ est
$$
(S \circ T)(A) = (1\,;\,-2 - 4) = \boxed{(1\,;\,-6)}.
$$

Vérification directe : $T(A) = (1\,;\,6)$ puis $S(1\,;\,6) = (1\,;\,-6)$ ✓.

:::remarque Vérification
Réponses attendues : $T(A) = (1\,;\,6)$, $T(B) = (4\,;\,10)$, $H(A) = \left(-\dfrac{1}{2}\,;\,-1\right)$, $H(B) = (-2\,;\,-3)$, $S(A) = (1\,;\,-2)$ ; points invariants : aucun / le centre / l'axe ; $S \circ T$ est la symétrie d'axe $y = -2$ envoyant $A$ en $(1\,;\,-6)$.
:::
