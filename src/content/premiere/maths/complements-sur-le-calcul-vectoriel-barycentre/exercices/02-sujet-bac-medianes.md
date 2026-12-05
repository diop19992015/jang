---
titre: Sujet type BAC — Centre de gravité et médianes
difficulte: 3
type: bac
annee: 2023
indices:
  - Le milieu de [BC] est la moyenne des coordonnées de B et C.
  - Le centre de gravité est le barycentre de poids (1 ; 1 ; 1) : somme = 3.
  - Pour montrer que G appartient à une droite, écris l’équation paramétrique de cette droite et cherche la valeur du paramètre.
  - Utilise l’écriture de G comme barycentre de {(M ; 2) ; (A ; 1)} pour la relation vectorielle.
---

## Énoncé

On donne le triangle $ABC$ d’vertices $A(0\,;\,0)$, $B(6\,;\,0)$ et $C(2\,;\,4)$.

**Partie A — Le centre de gravité (7 points)**

1. Déterminer les coordonnées du milieu $M$ du segment $[BC]$.
2. Déterminer les coordonnées du centre de gravité $G$ du triangle $ABC$.
3. Écrire une équation paramétrique de la médiane $(AM)$, puis vérifier que $G$ appartient à $(AM)$.
4. En déduire la relation $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AM}$ en faisant intervenir le barycentre.

**Partie B — Concours des médianes (3 points)**

5. Déterminer les coordonnées du milieu $N$ du segment $[AC]$, puis une équation paramétrique de la médiane $(BN)$.
6. Vérifier que $G$ appartient à $(BN)$ et conclure sur la position des médianes $(AM)$ et $(BN)$.

## Solution

**Partie A**

**1. Milieu $M$ de $[BC]$.**

$$
M\left(\frac{x_B + x_C}{2}\,;\,\frac{y_B + y_C}{2}\right) = \left(\frac{6 + 2}{2}\,;\,\frac{0 + 4}{2}\right) = \boxed{(4\,;\,2)}.
$$

*(1 point)*

**2. Centre de gravité $G$.**

$G$ est le barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$, somme des poids $= 3$ :

$$
x_G = \frac{0 + 6 + 2}{3} = \frac{8}{3}, \qquad y_G = \frac{0 + 0 + 4}{3} = \frac{4}{3}.
$$

Donc

$$
\boxed{G\left(\frac{8}{3}\,;\,\frac{4}{3}\right)}.
$$

*(1 point)*

**3. Médiane $(AM)$ et appartenance de $G$.**

La médiane $(AM)$ passe par $A(0\,;\,0)$ avec le vecteur directeur $\overrightarrow{AM}(4\,;\,2)$, ou $\vec{d}(2\,;\,1)$ :

$$
\boxed{\begin{cases} x = 2t \\ y = t \end{cases} \qquad t \in \mathbb{R}}.
$$

$G$ appartient-il à $(AM)$ ? Il faut $t$ tel que $2t = \dfrac{8}{3}$ et $t = \dfrac{4}{3}$. La première équation donne $t = \dfrac{4}{3}$, ce qui vérifie la seconde : **le même paramètre convient**, donc

$$
G \in (AM). \quad \checkmark
$$

*(2 points : 1 point pour la paramétrique, 1 point pour la vérification du paramètre)*

**4. Relation $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$.**

On écrit $G$ comme barycentre d’un système à deux points. Comme $M = \dfrac{B + C}{2}$, on a $B + C = 2M$, donc

$$
G = \frac{A + B + C}{3} = \frac{A + 2M}{3},
$$

ce qui montre que $G$ est le barycentre du système $\{(A\,;\,1)\,;\,(M\,;\,2)\}$ (somme des poids $= 3$). Par la propriété du barycentre de deux points :

$$
\overrightarrow{AG} = \frac{2}{1 + 2}\,\overrightarrow{AM} = \boxed{\frac{2}{3}\,\overrightarrow{AM}}.
$$

**Vérification numérique :** $\overrightarrow{AG}\left(\dfrac{8}{3}\,;\,\dfrac{4}{3}\right)$ et $\dfrac{2}{3}\overrightarrow{AM} = \dfrac{2}{3}(4\,;\,2) = \left(\dfrac{8}{3}\,;\,\dfrac{4}{3}\right)$. ✓

*(3 points : 1 point pour l’écriture de $G$ en fonction de $A$ et $M$, 1 point pour le barycentre $\{(A\,;\,1)\,;\,(M\,;\,2)\}$, 1 point pour la relation vectorielle et sa vérification)*

**Partie B**

**5. Milieu $N$ et médiane $(BN)$.**

$$
N\left(\frac{0 + 2}{2}\,;\,\frac{0 + 4}{2}\right) = (1\,;\,2).
$$

Vecteur directeur de $(BN)$ : $\overrightarrow{BN}(1 - 6\,;\,2 - 0) = (-5\,;\,2)$. Donc

$$
\boxed{\begin{cases} x = 6 - 5s \\ y = 2s \end{cases} \qquad s \in \mathbb{R}}.
$$

*(1 point)*

**6. $G \in (BN)$ et conclusion.**

Il faut $s$ tel que $6 - 5s = \dfrac{8}{3}$ et $2s = \dfrac{4}{3}$. La seconde équation donne $s = \dfrac{2}{3}$, et $6 - 5 \times \dfrac{2}{3} = 6 - \dfrac{10}{3} = \dfrac{18 - 10}{3} = \dfrac{8}{3}$ : elle vérifie la première.

Donc $G \in (BN)$ : les deux médianes $(AM)$ et $(BN)$ passent par $G$.

**Conclusion :** les médianes d’un triangle sont **concourantes** ; leur point de concours est le centre de gravité $G$, qui les partage chacune dans le rapport $2\,;\,1$ (puisque $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AM}$).

*(2 points : 1 point pour l’appartenance de $G$ à $(BN)$, 1 point pour la conclusion « médianes concourantes en $G$, rapport $2\,;\,1$ »)*

:::methode Ce que le correcteur attend
- Chaque barycentre annoncé avec la **somme des poids** (vérification $\neq 0$).
- L’équation paramétrique complète : **point de départ + vecteur directeur**, avec $t \in \mathbb{R}$.
- L’appartenance démontrée par l’existence d’une **même valeur** du paramètre, pas par « on voit que ».
- La relation vectorielle passant par l’écriture $G = \dfrac{A + 2M}{3}$ : c’est le point de vue du barycentre que le correcteur cherche.
:::
