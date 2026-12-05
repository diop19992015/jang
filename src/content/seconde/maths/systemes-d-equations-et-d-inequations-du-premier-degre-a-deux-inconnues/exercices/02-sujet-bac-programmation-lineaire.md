---
titre: Sujet type BAC — Programmation linéaire et système
difficulte: 3
type: bac
annee: 2023
indices:
  - Regionne chaque contrainte une par une, puis cherche l'intersection.
  - Calcule les sommets en résolvant les systèmes formés par les droites frontières.
  - Évalue la fonction objectif en chaque sommet et compare.
---

## Énoncé

Une coopérative agricole de Diourbel produit deux types d’engrais, notés $x$ et $y$ (en tonnes par semaine). La coopérative est soumise aux contraintes suivantes :

- $x\geq0$, $y\geq0$ ;
- $x+y\leq10$ (capacité de l’entrepôt) ;
- $2x+y\leq16$ (disponibilité de matière première).

Le profit hebdomadaire (en milliers de FCFA) est donné par :

$$
z=5x+3y
$$

**Partie A — Régionnement**

1. Tracer dans un repère orthonormé la région $R$ définie par l’ensemble des contraintes.
2. Déterminer les coordonnées des sommets du polygone admissible $R$.

**Partie B — Optimisation**

3. Construire un tableau indiquant la valeur de $z$ en chaque sommet de $R$.
4. Déterminer les quantités $x$ et $y$ à produire pour maximiser le profit, et donner ce profit maximal.
5. Que devient le profit si l’entrepôt ne peut contenir que 8 tonnes ($x+y\leq8$) ?

**Partie C — Système**

6. Résoudre le système $\begin{cases} 2x+y=16 \\ x+y=10 \end{cases}$, puis interpréter géométriquement ce résultat.

## Solution

**Partie A**

**1.** Chaque contrainte est un demi-plan :

- $x+y\leq10$ : droite passant par $(10\,;0)$ et $(0\,;10)$, trait plein, côté de l’origine (test : $0+0\leq10$ ✔) ;
- $2x+y\leq16$ : droite passant par $(8\,;0)$ et $(0\,;16)$, trait plein, côté de l’origine (test : $0+0\leq16$ ✔) ;
- $x\geq0$, $y\geq0$ : premier quadrant.

La région $R$ est l’intersection de ces demi-plans : un polygone (trapèze ou quadrilatère) contenant l’origine, borné par les deux droites et les deux axes.

**2.** Sommets de $R$ :

- $O(0\,;0)$ : intersection des axes ;
- $A(8\,;0)$ : $2x+y=16$ avec $y=0$ donne $x=8$ (car $8<10$, ce sommet est sur la contrainte de matière première) ;
- $B$ : intersection de $x+y=10$ et $2x+y=16$ (voir question 6 : $x=6$, $y=4$) ;
- $C(0\,;10)$ : $x+y=10$ avec $x=0$ (car $10<16$).

Les sommets sont donc :

$$
O(0\,;0),\quad A(8\,;0),\quad B(6\,;4),\quad C(0\,;10)
$$

**Partie B**

**3.** Calcul de $z=5x+3y$ en chaque sommet :

| Sommet | $z=5x+3y$ |
| --- | --- |
| $O(0\,;0)$ | $0$ |
| $A(8\,;0)$ | $40$ |
| $B(6\,;4)$ | $5\times6+3\times4=42$ |
| $C(0\,;10)$ | $30$ |

**4.** Le profit maximal est $z=42$, atteint au sommet $B(6\,;4)$.

**Réponse :** produire **6 tonnes d’engrais $x$** et **4 tonnes d’engrais $y$** par semaine pour un profit maximal de **42 000 FCFA**.

**5.** Avec $x+y\leq8$, la contrainte de capacité devient plus restrictive que la contrainte de matière première : si $x+y\leq8$ alors $2x+y=x+(x+y)\leq8+8=16$ (puisque $x\leq8$), donc $2x+y\leq16$ est toujours vérifiée dans la nouvelle région.

La région admissible devient le triangle des sommets :

- $O(0\,;0)$ ;
- $D(8\,;0)$ : $x+y=8$ avec $y=0$ (les deux droites frontières se rencontrent d’ailleurs en ce point, car $2\times8+0=16$) ;
- $F(0\,;8)$ : $x+y=8$ avec $x=0$.

Évaluation de $z=5x+3y$ :

| Sommet | $z$ |
| --- | --- |
| $O(0\,;0)$ | $0$ |
| $D(8\,;0)$ | $40$ |
| $F(0\,;8)$ | $24$ |

Le nouveau profit maximal est $z=40$, soit **40 000 FCFA** : la réduction de capacité de l’entrepôt fait perdre 2 000 FCFA par semaine.

**Partie C**

**6.** Soustraction membre à membre : $(2x+y)-(x+y)=16-10$, donc $x=6$, puis $y=4$.

Géométriquement, ce système correspond au point $B(6\,;4)$ : le point d’intersection des deux droites frontières $x+y=10$ et $2x+y=16$, c’est-à-dire le sommet où les deux contraintes sont **saturées** (l’entrepôt et la matière première sont utilisés au maximum).

:::remarque Ce que le correcteur attend
- Région tracée avec droites pleines et contraintes $x\geq0$, $y\geq0$ (1,5 point).
- Sommets justifiés par résolution de systèmes (1,5 points).
- Tableau de valeurs de $z$ complet (1 point).
- Conclusion avec quantités et unités du profit (1 point).
- Calcul du nouveau maximum avec la contrainte modifiée (1,5 points).
:::
