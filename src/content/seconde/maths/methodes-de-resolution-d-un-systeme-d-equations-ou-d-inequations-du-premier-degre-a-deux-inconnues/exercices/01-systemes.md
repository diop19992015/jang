---
titre: Résoudre un système par substitution et addition
difficulte: 1
type: entrainement
indices:
  - Choisis la méthode la plus simple : équation déjà isolée = substitution.
  - Pour l'addition, cherche le coefficient commun qui permet d'éliminer une inconnue.
  - Vérifie toujours ton couple de solutions dans les deux équations.
---

## Énoncé

**1.** Résoudre le système suivant par la méthode de substitution :

$$
\begin{cases} y=2x-1 \\ 3x+y=14 \end{cases}
$$

**2.** Résoudre le système suivant par la méthode d’addition :

$$
\begin{cases} 4x+3y=25 \\ 4x-3y=7 \end{cases}
$$

**3.** Résoudre le système :

$$
\begin{cases} 2x+5y=16 \\ 3x-y=5 \end{cases}
$$

**4.** Dire ce qu’il advient du système suivant, sans calcul lourd :

$$
\begin{cases} x+y=6 \\ 2x+2y=15 \end{cases}
$$

**5.** Représenter graphiquement l’ensemble des points vérifiant simultanément $x\geq0$, $y\geq0$ et $x+y\leq4$.

## Solution

**1.** La première équation donne déjà $y=2x-1$. On substitue dans la seconde :

$$
3x+(2x-1)=14 \iff 5x-1=14 \iff 5x=15 \iff x=3.
$$

Puis $y=2\times3-1=5$.

**Solution : $(3\,;5)$.** Vérification : $3\times3+5=9+5=14$. ✔

**2.** Les coefficients de $y$ sont opposés ($+3$ et $-3$) : on additionne directement :

$$
(4x+3y)+(4x-3y)=25+7 \iff 8x=32 \iff x=4.
$$

En reportant dans $4x+3y=25$ :

$$
16+3y=25 \iff 3y=9 \iff y=3.
$$

**Solution : $(4\,;3)$.** Vérification dans la seconde équation : $4\times4-3\times3=16-9=7$. ✔

**3.** On multiplie la seconde équation par 5 pour éliminer $y$ :

$$
15x-5y=25.
$$

On additionne à la première équation :

$$
(2x+5y)+(15x-5y)=16+25 \iff 17x=41 \iff x=\frac{41}{17}.
$$

Puis $y=3x-5=3\times\dfrac{41}{17}-5=\dfrac{123-85}{17}=\dfrac{38}{17}$.

**Solution : $\left(\dfrac{41}{17}\,;\dfrac{38}{17}\right)$.**

Vérification dans la première équation : $2\times\dfrac{41}{17}+5\times\dfrac{38}{17}=\dfrac{82+190}{17}=\dfrac{272}{17}=16$. ✔

**4.** La seconde équation est $2(x+y)=15$, soit $x+y=7{,}5$, alors que la première donne $x+y=6$. Les deux équations demandent simultanément des sommes différentes : c’est impossible. Le système est **incompatible** (les droites sont parallèles distinctes, elles ne se croisent jamais).

**5.** On trace :

- la droite $x+y=4$ en **ligne pleine** (car $\leq$) ;
- l’axe des $x$ ($y=0$) et l’axe des $y$ ($x=0$), également inclus ($\geq$).

Test de l’origine : $0+0=0\leq4$ est vrai, donc la zone inclut l’origine. Avec $x\geq0$ et $y\geq0$, on reste dans le premier quadrant : la solution est le **triangle de sommets $(0\,;0)$, $(4\,;0)$ et $(0\,;4)$**, y compris ses côtés.
