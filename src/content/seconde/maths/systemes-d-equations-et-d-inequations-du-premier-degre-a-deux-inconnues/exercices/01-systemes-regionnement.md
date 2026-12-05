---
titre: Résoudre un système et regionner le plan
difficulte: 1
type: entrainement
indices:
  - Isole une inconnue puis substitue dans la seconde équation.
  - Vérifie toujours ton couple dans les deux équations.
  - Pour la région, teste le point (0 ; 0) dans l'inéquation.
---

## Énoncé

**1.** Résoudre le système suivant par la méthode de substitution :

$$
\begin{cases}
x+y=7 \\
3x-y=5
\end{cases}
$$

**2.** Résoudre le système suivant par la méthode d’addition :

$$
\begin{cases}
2x+3y=12 \\
4x-3y=6
\end{cases}
$$

**3.** Donner le nombre de solutions de chacun des systèmes suivants (sans résoudre complètement) :

a) $\begin{cases} x+2y=6 \\ 2x+4y=12 \end{cases}$

b) $\begin{cases} x-y=3 \\ x-y=9 \end{cases}$

**4.** Résoudre graphiquement le système $\begin{cases} y=2x-1 \\ y=-x+5 \end{cases}$ en traçant les deux droites dans un repère.

**5.** Déterminer la région du plan définie par $2x+y\leq8$ et $x\geq0$, $y\geq0$. Donner les coordonnées des sommets de cette région.

## Solution

**1.** Dans la première équation, j’isole $y$ :

$$
y=7-x
$$

Je substitue dans la seconde :

$$
3x-(7-x)=5 \iff 3x-7+x=5 \iff 4x=12 \iff x=3
$$

Puis $y=7-3=4$.

Vérification : $3+4=7$ ✔ et $3\times3-4=5$ ✔.

$$
\text{Solution : } x=3,\ y=4
$$

**2.** J’additionne les deux équations membre à membre ($+3y$ et $-3y$ s’éliminent) :

$$
2x+4x=12+6 \iff 6x=18 \iff x=3
$$

Je substitue $x=3$ dans $2x+3y=12$ :

$$
6+3y=12 \iff 3y=6 \iff y=2
$$

Vérification : $2\times3+3\times2=12$ ✔ et $4\times3-3\times2=6$ ✔.

$$
\text{Solution : } x=3,\ y=2
$$

**3.** a) La seconde équation est le double exact de la première ($2x+4y=12$ est $2\times(x+2y=6)$) : les droites sont **confondues**, il y a une **infinité de solutions**.

b) Les deux équations ont la même partie gauche $x-y$ mais des seconds membres différents ($3\neq9$) : impossible. Les droites sont **parallèles**, **aucune solution**.

**4.** Première droite $y=2x-1$ : passe par $(0\,;-1)$ et $(1\,;1)$.

Seconde droite $y=-x+5$ : passe par $(0\,;5)$ et $(5\,;0)$.

En traçant, les deux droites se coupent en un point. Par le calcul (vérification) :

$$
2x-1=-x+5 \iff 3x=6 \iff x=2, \quad y=2\times2-1=3
$$

La solution lue graphiquement est :

$$
(x\,;y)=(2\,;3)
$$

**5.** Droite frontière : $2x+y=8$, qui passe par $(4\,;0)$ et $(0\,;8)$. L’inégalité est non stricte → **trait plein**.

Test de l’origine : $2\times0+0=0\leq8$ : vrai, donc la région contient $O$, du côté de l’origine.

Avec $x\geq0$ et $y\geq0$, la région admissible est le triangle limité par l’axe des abscisses, l’axe des ordonnées et la droite $2x+y=8$.

Sommets (intersections des frontières) :

- $O(0\,;0)$ (origine) ;
- $A(4\,;0)$ (droite et axe des abscisses : $y=0$ donne $2x=8$) ;
- $B(0\,;8)$ (droite et axe des ordonnées : $x=0$ donne $y=8$).

Les sommets sont donc $O(0\,;0)$, $A(4\,;0)$ et $B(0\,;8)$.
