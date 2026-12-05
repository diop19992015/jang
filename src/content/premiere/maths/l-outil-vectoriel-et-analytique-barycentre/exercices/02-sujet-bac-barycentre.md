---
titre: "Sujet type BAC — Barycentre et concours"
description: Sujet d’examen — barycentres, médianes, alignement et coplanarité.
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris toujours la définition du barycentre (somme des coefficients non nulle) avant de calculer.
  - Pour le concours, exprime le même point comme barycentre de deux droites différentes.
  - Pour la coplanarité, identifie les coordonnées une par une et vérifie toutes les équations.
---

## Énoncé

**Partie A — Barycentres et coordonnées (5 points)**

On donne les points $A(0\,;\,0)$, $B(8\,;\,0)$, $C(0\,;\,6)$ du plan.

1. Calculer le centre de gravité $G$ du triangle $ABC$. (1,5 pts)
2. Calculer le milieu $M$ de $[BC]$ puis vérifier que $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$. (2 pts)
3. Calculer le barycentre $I$ des points $A$, $B$, $C$ affectés des coefficients $2$, $1$ et $1$. (1,5 pts)

**Partie B — Concours, alignement et coplanarité (5 points)**

4. Soient $N$ le milieu de $[AC]$ et $P$ le milieu de $[AB]$. Justifier le fait que les médianes $(AM)$, $(BN)$ et $(CP)$ sont concourantes en $G$. (2 pts)

5. Déterminer si les points $A(1\,;\,2)$, $B(3\,;\,6)$ et $C'(5\,;\,8)$ sont alignés. (1,5 pts)

6. Dans l'espace, $O(0\,;\,0\,;\,0)$, $U(1\,;\,0\,;\,0)$, $V(0\,;\,1\,;\,0)$, $W(1\,;\,1\,;\,1)$. Les quatre points sont-ils coplanaires ? Justifier. (1,5 pts)

## Solution

**1. Centre de gravité (1,5 pt).**

La somme des coefficients vaut $1 + 1 + 1 = 3 \neq 0$, donc le barycentre existe et est unique :
$$
G = \frac{A + B + C}{3} = \left(\frac{0 + 8 + 0}{3}\,;\,\frac{0 + 0 + 6}{3}\right) = \boxed{\left(\frac{8}{3}\,;\,2\right)}.
$$

**2. Médiane et vérification (2 pts).**

Milieu de $[BC]$ : $M\left(\dfrac{8 + 0}{2}\,;\,\dfrac{0 + 6}{2}\right) = (4\,;\,3)$.

On calcule : $\overrightarrow{AG} = \left(\dfrac{8}{3}\,;\,2\right)$ et $\overrightarrow{AM} = (4\,;\,3)$, donc
$$
\frac{2}{3}\,\overrightarrow{AM} = \frac{2}{3}\,(4\,;\,3) = \left(\frac{8}{3}\,;\,2\right) = \overrightarrow{AG} \ \checkmark
$$

La propriété est donc vérifiée. Justification générale : comme $M = \dfrac{B + C}{2}$, on a $B + C = 2M$, d'où
$$
G = \frac{A + B + C}{3} = \frac{A + 2M}{3},
$$
ce qui exprime $G$ comme barycentre de $A$ et $M$ affectés des coefficients $1$ et $2$ : $G$ appartient donc à la médiane $(AM)$, et $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$ (2 pts).

**3. Barycentre de poids différents (1,5 pt).**

Somme des coefficients : $2 + 1 + 1 = 4 \neq 0$ :
$$
I = \frac{2A + 1 \cdot B + 1 \cdot C}{4} = \left(\frac{0 + 8 + 0}{4}\,;\,\frac{0 + 0 + 6}{4}\right) = \boxed{\left(2\,;\,\frac{3}{2}\right)}.
$$

**4. Concours des médianes (2 pts).**

$M$ milieu de $[BC]$, $N$ milieu de $[AC]$ et $P$ milieu de $[AB]$, donc $2M = B + C$, $2N = A + C$ et $2P = A + B$.

- Comme $B + C = 2M$ : $G = \dfrac{A + B + C}{3} = \dfrac{A + 2M}{3}$. $G$ est donc le barycentre de $A$ et $M$ affectés des coefficients $1$ et $2$ ; or un barycentre de deux points d'une droite appartient à cette droite : $G \in (AM)$.
- Comme $A + C = 2N$ : $G = \dfrac{B + 2N}{3}$, barycentre de $B$ et $N$ : $G \in (BN)$.
- Comme $A + B = 2P$ : $G = \dfrac{C + 2P}{3}$, barycentre de $C$ et $P$ : $G \in (CP)$.

Les trois médianes passent donc par $G$ : elles sont **concourantes en $G$**, et cela par **unicité** du barycentre (il n'existe qu'un tel point) (2 pts).

**5. Alignement (1,5 pt).**

$\overrightarrow{AB} = (2\,;\,4)$ et $\overrightarrow{AC'} = (4\,;\,6)$. Les rapports : $\dfrac{4}{2} = 2$ mais $\dfrac{6}{4} = 1{,}5$ : les coordonnées ne sont **pas** proportionnelles.

Autre vérification : $(x_B - x_A)(y_{C'} - y_A) = 2 \times 6 = 12$ et $(x_{C'} - x_A)(y_B - y_A) = 4 \times 4 = 16$.

$12 \neq 16$, donc $\boxed{A, B, C' \text{ ne sont pas alignés}}$.

**6. Coplanarité (1,5 pt).**

$\overrightarrow{OU} = (1\,;\,0\,;\,0)$, $\overrightarrow{OV} = (0\,;\,1\,;\,0)$, $\overrightarrow{OW} = (1\,;\,1\,;\,1)$.

Cherchons $\alpha$, $\beta$ tels que $\overrightarrow{OW} = \alpha\,\overrightarrow{OV} + \beta\,\overrightarrow{OU}$. En coordonnée $z$ :
$$
1 = \alpha \times 0 + \beta \times 0 = 0,
$$

ce qui est impossible : le système n'admet pas de solution. Donc $\boxed{O, U, V, W \text{ ne sont pas coplanaires}}$ (le plan $(OUV)$ est le plan $z = 0$ et $W$ a pour ordonnée $z = 1$).

:::erreur Les erreurs qui coûtent des points
1. Oublier de diviser par la somme des coefficients dans le barycentre.
2. Conclure un concours sans invoquer l'**unicité** du barycentre.
3. Vérifier l'alignement sur une seule coordonnée au lieu de la proportionnalité complète.
4. Dans la coplanarité, oublier la troisième coordonnée : c'est elle qui décide dans l'exemple 6.
:::
