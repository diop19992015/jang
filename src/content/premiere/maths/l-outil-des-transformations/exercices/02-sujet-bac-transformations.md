---
titre: "Sujet type BAC — Transformations du plan"
description: Sujet d’examen — translations, homothéties, symétries et compositions.
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour chaque image, écris la formule analytique de la transformation avant de calculer.
  - Pour les points invariants, rappelle la définition : $T(M) = M$.
  - Pour la composition de deux symétries, calcule d'abord la distance entre les axes, puis applique la règle $2d$.
---

## Énoncé

**Partie A — Images et points invariants (5 points)**

Soient $T$ la translation de vecteur $\vec{v}(3\,;\,-2)$, $H$ l'homothétie d'origine $O(0\,;\,0)$ et de rapport $k = -3$, et $S$ la symétrie orthogonale d'axe $(Oy)$.

1. Calculer $T(A)$ et $T(B)$ où $A(-1\,;\,4)$ et $B(2\,;\,0)$. (1,5 pt)
2. Calculer $H(C)$ où $C(2\,;\,-5)$, puis dire combien $H$ admet de points invariants et lesquels. (1,5 pt)
3. Calculer $S(D)$ où $D(-4\,;\,3)$, puis décrire l'ensemble des points invariants de $S$. (2 pts)

**Partie B — Composition et démonstration (5 points)**

4. Soient $(\Delta_1)$ la droite d'équation $y = 1$ et $(\Delta_2)$ la droite d'équation $y = 5$, et soient $S_1$, $S_2$ les symétries orthogonales de ces axes. Déterminer la nature de la composée $S_2 \circ S_1$ et donner son vecteur. (2,5 pts)

5. La transformation $G$ du plan est définie par $G(x\,;\,y) = (2x + 1\,;\,2y - 3)$. Montrer que $G$ est une homothétie et en donner le centre et le rapport. (2,5 pts)

## Solution

**1. Images par la translation (1,5 pt).**

On ajoute $\vec{v}(3\,;\,-2)$ aux coordonnées de chaque point :
$$
T(A) = (-1 + 3\,;\,4 + (-2)) = \boxed{(2\,;\,2)}, \qquad T(B) = (2 + 3\,;\,0 + (-2)) = \boxed{(5\,;\,-2)}.
$$

Justification : $\overrightarrow{AT(A)} = \vec{v}$ et $\overrightarrow{BT(B)} = \vec{v}$, ce qui est bien la définition de la translation (1,5 pt).

**2. Image par l'homothétie et points invariants (1,5 pt).**

Le centre étant l'origine, $H(x\,;\,y) = (kx\,;\,ky)$ avec $k = -3$ :
$$
H(C) = (-3 \times 2\,;\,-3 \times (-5)) = \boxed{(-6\,;\,15)}.
$$

Comme $k = -3 \neq 1$, $H$ admet **un seul point invariant : l'origine $O(0\,;\,0)$**. En effet, $H(M) = M$ équivaut à $(k-1)M = \vec{0}$, donc $M = O$ puisque $k \neq 1$ (1,5 pt).

**3. Image par la symétrie et points invariants (2 pts).**

L'axe est $(Oy)$ (l'axe des ordonnées), donc on change le signe de l'abscisse :
$$
S(D) = \boxed{(4\,;\,3)}.
$$

Les points invariants de $S$ sont **exactement les points de l'axe $(Oy)$**, c'est-à-dire les points de coordonnées $(0\,;\,y)$ : pour ces points, la perpendiculaire au milieu de $[MM']$ est de longueur nulle (2 pts).

**4. Composition de deux symétries à axes parallèles (2,5 pts).**

Les droites $(\Delta_1) : y = 1$ et $(\Delta_2) : y = 5$ sont **parallèles** (toutes deux horizontales), à distance
$$
d = 5 - 1 = 4.
$$

D'après la règle de composition, $S_2 \circ S_1$ est une **translation de norme** $2d = 2 \times 4 = \boxed{8}$, de direction **perpendiculaire** aux axes, donc verticale.

Précisons le vecteur en calculant l'image d'un point : pour $M(x\,;\,y)$,
$$
S_1(M) = (x\,;\,2 - y), \qquad S_2\big(S_1(M)\big) = \big(x\,;\,10 - (2 - y)\big) = (x\,;\,y + 8).
$$

Donc $S_2 \circ S_1$ est la translation de vecteur $\boxed{(0\,;\,8)}$, de norme $8$ ✓ (2,5 pts).

**5. Reconnaître une homothétie (2,5 pts).**

Cherchons un point $O(a\,;\,b)$ tel que $G(M) = O + 2(M - O)$ pour tout $M(x\,;\,y)$ :
$$
O + 2(M - O) = (2x - a\,;\,2y - b).
$$

En identifiant avec $G(x\,;\,y) = (2x + 1\,;\,2y - 3)$, il faut
$$
-a = 1 \quad \text{et} \quad -b = -3, \quad \text{soit} \quad a = -1 \ \text{et} \ b = 3.
$$

Le centre est donc $O(-1\,;\,3)$ et le rapport est $k = 2$. Vérification : $G(-1\,;\,3) = (-2 + 1\,;\,6 - 3) = (-1\,;\,3)$, le centre est bien invariant, et pour $M(x\,;\,y)$, $\overrightarrow{OM'} = (2x+1+1\,;\,2y-3-3) = (2(x+1)\,;\,2(y-3)) = 2\,\overrightarrow{OM}$ ✓ (2,5 pts).

:::erreur Les erreurs qui coûtent des points
1. Donner $T(A) = (2\,;\,6)$ en ajoutant la valeur absolue du vecteur au lieu du signe.
2. Affirmer que $H$ a « aucun point invariant » : le centre est toujours invariant quand $k \neq 1$.
3. Calculer la distance entre $y = 1$ et $y = 5$ comme $5$ (elle vaut $4$), puis oublier le facteur $2$ de la norme $2d$.
4. Conclure « $G$ est une homothétie » sans donner ni centre, ni rapport, ni vérification.
:::
