---
titre: Barycentres, alignement et coplanarité
difficulte: 1
type: entrainement
indices:
  - Liste les points et leurs coefficients, vérifie que la somme des coefficients est non nulle.
  - Coordonnées du barycentre : moyenne pondérée, puis division par la somme des coefficients.
  - Pour l'alignement, calcule deux vecteurs de même origine et vérifie la proportionnalité des coordonnées.
---

## Énoncé

On donne les points $A(0\,;\,0)$, $B(6\,;\,0)$, $C(0\,;\,6)$, $D(2\,;\,4)$ du plan.

1. Calculer le milieu $M$ du segment $[BC]$.
2. Calculer le centre de gravité $G$ du triangle $ABC$, puis vérifier que $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$.
3. Calculer le barycentre $H$ des points $A$, $B$, $C$ affectés des coefficients $1$, $1$ et $4$.
4. Déterminer si les points $A(1\,;\,2)$, $E(3\,;\,6)$ et $F(4\,;\,8)$ sont alignés.
5. Dans l'espace, on donne $P(0\,;\,0\,;\,0)$, $Q(1\,;\,0\,;\,0)$, $R(0\,;\,1\,;\,0)$ et $S(1\,;\,1\,;\,2)$. Montrer que $P$, $Q$, $R$, $S$ ne sont pas coplanaires.

## Solution

**1. Milieu de $[BC]$.**

$B(6\,;\,0)$ et $C(0\,;\,6)$ :
$$
M\left(\frac{6 + 0}{2}\,;\,\frac{0 + 6}{2}\right) = \boxed{(3\,;\,3)}.
$$

**2. Centre de gravité et vérification.**

$$
G = \frac{A + B + C}{3} = \left(\frac{0 + 6 + 0}{3}\,;\,\frac{0 + 0 + 6}{3}\right) = \boxed{(2\,;\,2)}.
$$

On calcule les vecteurs : $\overrightarrow{AG} = (2\,;\,2)$ et $\overrightarrow{AM} = (3\,;\,3)$. Or
$$
\frac{2}{3}\,\overrightarrow{AM} = \frac{2}{3}\,(3\,;\,3) = (2\,;\,2) = \overrightarrow{AG} \ \checkmark
$$

La propriété $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$ est donc bien vérifiée : $G$ appartient à la médiane issue de $A$.

**3. Barycentre de poids différents.**

La somme des coefficients vaut $1 + 1 + 4 = 6 \neq 0$, le barycentre existe :
$$
H = \frac{1 \cdot A + 1 \cdot B + 4 \cdot C}{6} = \left(\frac{0 + 6 + 0}{6}\,;\,\frac{0 + 0 + 24}{6}\right) = \boxed{(1\,;\,4)}.
$$

Vérification : $1 \cdot \overrightarrow{HA} + 1 \cdot \overrightarrow{HB} + 4 \cdot \overrightarrow{HC} = (-1\,;\,-4) + (5\,;\,-4) + 4(-1\,;\,2) = (0\,;\,0)$ ✓.

**4. Alignement de $A$, $E$, $F$.**

$\overrightarrow{AE} = (3 - 1\,;\,6 - 2) = (2\,;\,4)$ et $\overrightarrow{AF} = (4 - 1\,;\,8 - 2) = (3\,;\,6)$.

Les rapports : $\dfrac{3}{2} = 1{,}5$ et $\dfrac{6}{4} = 1{,}5$ : les coordonnées sont proportionnelles, donc $\overrightarrow{AF} = 1{,}5\,\overrightarrow{AE}$. Les deux vecteurs sont colinéaires et ont le point commun $A$ : $\boxed{A, E, F \text{ sont alignés}}$.

Vérification par le critère : $(x_E - x_A)(y_F - y_A) = 2 \times 6 = 12$ et $(x_F - x_A)(y_E - y_A) = 3 \times 4 = 12$ ✓.

**5. Non-coplanarité de $P$, $Q$, $R$, $S$.**

On cherche $\alpha$ et $\beta$ tels que $\overrightarrow{PS} = \alpha\,\overrightarrow{PR} + \beta\,\overrightarrow{PQ}$. Ici
$$
\overrightarrow{PQ} = (1\,;\,0\,;\,0), \qquad \overrightarrow{PR} = (0\,;\,1\,;\,0), \qquad \overrightarrow{PS} = (1\,;\,1\,;\,2).
$$

En coordonnée $z$ : l'égalité demanderait
$$
2 = \alpha \times 0 + \beta \times 0 = 0,
$$

ce qui est **impossible**. Le système n'admet aucune solution : $\boxed{P, Q, R, S \text{ ne sont pas coplanaires}}$. Le point $S$ est bien hors du plan $(PQR)$, qui est le plan $z = 0$.

:::remarque Vérification
Réponses attendues : $M(3\,;\,3)$ ; $G(2\,;\,2)$ avec $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AM}$ ; $H(1\,;\,4)$ ; $A$, $E$, $F$ alignés ; $P$, $Q$, $R$, $S$ non coplanaires (incompatibilité en $z$).
:::
