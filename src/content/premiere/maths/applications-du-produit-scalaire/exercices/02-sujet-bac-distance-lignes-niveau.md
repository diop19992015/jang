---
titre: Sujet type BAC — Distance et lignes de niveau
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour (AB), cherche un vecteur normal en permutant les coordonnées d’un vecteur directeur.
  - L’aire d’un triangle vaut 1/2 × base × hauteur : la hauteur est la distance du troisième sommet à la base.
  - Pour minimiser x² + y² sous x + y = 20, cherche la ligne de niveau (cercle) tangente à la droite de contrainte : c’est le cercle de rayon minimal.
---

## Énoncé

**Partie A — Géométrie (6 points)**

On donne les points $A(1\,;\,1)$, $B(5\,;\,3)$ et $M(2\,;\,5)$.

1. Déterminer un vecteur directeur, puis un vecteur normal non nul de la droite $(AB)$.
2. Déterminer l’équation cartésienne de la droite $(AB)$.
3. Calculer la distance $d\big(M\,;(AB)\big)$.
4. Déterminer la longueur $\|AB\|$, puis en déduire l’aire du triangle $ABM$.

**Partie B — Lignes de niveau et optimisation (4 points)**

On considère la fonction $f$ définie sur le quadrant $Q$ par $f(x\,;\,y) = x^2 + y^2$, et la droite $(C)$ d’équation $x + y = 20$.

5. Décrire la ligne de niveau d’ordre $k$ de $f$ quand $k > 0$, puis donner son ordre $k = 4$.
6. Déterminer, par une méthode géométrique faisant intervenir la distance d’un point à une droite, le minimum de $f$ sur la droite $(C)$, et le point où il est atteint.

## Solution

**Partie A**

**1. Vecteurs directeur et normal de $(AB)$.**

$$
\overrightarrow{AB}(5 - 1\,;\,3 - 1) = (4\,;\,2).
$$

Un vecteur directeur est $\vec{d}(4\,;\,2)$, ou $\vec{d}(2\,;\,1)$ après simplification.

Un vecteur normal non nul s’obtient en permutant et en changeant un signe :

$$
\vec{n}(1\,;\,-2) \qquad \text{car } \vec{n}\cdot\vec{d} = 1\times 2 + (-2)\times 1 = 0.
$$

*(1 point : 0,5 pour $\vec{d}$, 0,5 pour $\vec{n}$)*

**2. Équation de $(AB)$.**

En passant par $A(1\,;\,1)$ avec $\vec{n}(1\,;\,-2)$ :

$$
1(x - 1) - 2(y - 1) = 0 \iff x - 1 - 2y + 2 = 0 \iff \boxed{x - 2y + 1 = 0}.
$$

**Vérification :** $B(5\,;\,3)$ : $5 - 6 + 1 = 0$. ✓

*(1 point)*

**3. Distance de $M$ à $(AB)$.**

Avec $a = 1$, $b = -2$, $c = 1$ et $M(2\,;\,5)$ :

$$
d\big(M\,;(AB)\big) = \frac{|1\times 2 + (-2)\times 5 + 1|}{\sqrt{1^2 + (-2)^2}} = \frac{|2 - 10 + 1|}{\sqrt{5}} = \frac{|-7|}{\sqrt{5}} = \boxed{\frac{7}{\sqrt{5}} = \frac{7\sqrt{5}}{5}}.
$$

*(1 point : 0,5 pour la formule avec valeur absolue, 0,5 pour le résultat)*

**4. Longueur $\|AB\|$ et aire du triangle $ABM$.**

$$
\|AB\| = \sqrt{4^2 + 2^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}.
$$

L’aire du triangle est $\dfrac{1}{2} \times \text{base} \times \text{hauteur}$, la hauteur étant la distance du troisième sommet $M$ à la droite $(AB)$ :

$$
\text{Aire} = \frac{1}{2} \times 2\sqrt{5} \times \frac{7}{\sqrt{5}} = \boxed{7}.
$$

*(2 points : 1 point pour $\|AB\| = 2\sqrt{5}$, 1 point pour l’aire et son unité carrée)*

**Partie B**

**5. Lignes de niveau de $f$.**

La ligne de niveau d’ordre $k$ est l’ensemble des points où $f(x\,;\,y) = k$, c’est-à-dire

$$
x^2 + y^2 = k.
$$

Pour $k > 0$, c’est le **cercle de centre $O$ et de rayon $\sqrt{k}$** (pour $k = 0$, le seul point $O$ ; pour $k < 0$, l’ensemble est vide).

Pour $k = 4$ : cercle de centre $O$ et de rayon $2$.

*(1 point)*

**6. Minimum de $f$ sur $(C)$.**

Minimiser $f(x\,;\,y) = x^2 + y^2$, c’est minimiser le **carré de la distance** $OM$. Geométriquement, on cherche le plus petit cercle de centre $O$ qui rencontre la droite $(C)$ : c’est le cercle qui est **tangent** à $(C)$, et le point de tangence est le projeté orthogonal $H$ de $O$ sur $(C)$.

La distance du point $O(0\,;\,0)$ à la droite $(C) : x + y - 20 = 0$ vaut :

$$
d\big(O\,;(C)\big) = \frac{|0 + 0 - 20|}{\sqrt{1^2 + 1^2}} = \frac{20}{\sqrt{2}} = 10\sqrt{2}.
$$

Donc le minimum de $f$ sur $(C)$ est

$$
f_{\min} = \big(d(O\,;(C))\big)^2 = \big(10\sqrt{2}\big)^2 = \boxed{200}.
$$

**Point où le minimum est atteint :** $H$ est le point de $(C)$ tel que $\overrightarrow{OH}$ soit parallèle à $\vec{n}(1\,;\,1)$, donc $H(t\,;\,t)$. Comme $H \in (C)$ :

$$
t + t = 20 \iff t = 10,
$$

soit $H(10\,;\,10)$, et $f(10\,;\,10) = 100 + 100 = 200$. ✓

*(3 points : 1 point pour l’interprétation géométrique (cercle tangent / distance minimale), 1 point pour le calcul de $d(O\,;(C))$ et $f_{\min} = 200$, 1 point pour le point $(10\,;\,10)$)*

:::methode Ce que le correcteur attend
- Les formules **écrites** avant tout calcul numérique : vecteur normal, distance point–droite, aire de triangle.
- La **valeur absolue** dans la distance et la rationalisation du dénominateur.
- En partie B, le raisonnement géométrique : minimiser $x^2+y^2$ revient à minimiser $OM$, donc à projeter orthogonalement $O$ sur la droite de contrainte.
- Une conclusion finale avec les **unités** et une phrase de réponse.
:::
