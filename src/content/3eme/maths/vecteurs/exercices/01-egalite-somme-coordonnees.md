---
titre: Vecteurs : égalité, somme et coordonnées
difficulte: 1
type: entrainement
indices:
  - Pour comparer deux vecteurs, vérifie toujours les trois : direction, sens, norme.
  - En coordonnées, la somme s’ajoute composante par composante.
  - Les coordonnées d’un vecteur s’obtiennent en faisant arrivée − départ.
---

## Énoncé

**A.** Dans un repère, on donne $A(1\,; 2)$, $B(4\,; 6)$, $C(5\,; 0)$ et $D(2\,; -4)$.

1. Calculer les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{CD}$ et $\overrightarrow{BA}$.
2. Que dire de $\overrightarrow{AB}$ et $\overrightarrow{CD}$ ? Justifier.
3. Calculer $\overrightarrow{AB} + \overrightarrow{CD}$.

**B.** $M$ est le milieu de $[AB]$ avec $A(-2\,; 5)$ et $B(6\,; 1)$.

1. Donner les coordonnées de $M$.
2. Vérifier que $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$.

**C.** Sur une figure, $\overrightarrow{u} = \overrightarrow{AB}$, $\overrightarrow{v} = \overrightarrow{BC}$ avec
$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. On donne $\|\overrightarrow{u}\| = 3$ cm
et $\overrightarrow{w} = -2\overrightarrow{u}$.

1. Construire $\overrightarrow{u} + \overrightarrow{v}$ (règle du triangle).
2. Calculer $\|\overrightarrow{w}\|$ et indiquer son sens par rapport à $\overrightarrow{u}$.

## Solution

**A. 1.** Les coordonnées s’obtiennent en soustrayant les composantes :

- $\overrightarrow{AB} = (4 - 1\,;\; 6 - 2) = (3\,;\; 4)$
- $\overrightarrow{CD} = (2 - 5\,;\; -4 - 0) = (-3\,;\; -4)$
- $\overrightarrow{BA} = (1 - 4\,;\; 2 - 6) = (-3\,;\; -4)$

**A. 2.** $\overrightarrow{CD}$ et $\overrightarrow{AB}$ ont des coordonnées opposées :
$\overrightarrow{CD} = (-3\,;\; -4) = -\overrightarrow{AB}$. Ils ont donc la même direction et la même
norme, mais des **sens opposés** : ils ne sont **pas égaux**, ils sont **opposés**. On remarque
aussi que $\overrightarrow{CD} = \overrightarrow{BA}$ (mêmes coordonnées).

**A. 3.** $\overrightarrow{AB} + \overrightarrow{CD} = (3 + (-3)\,;\; 4 + (-4)) = (0\,;\; 0) = \vec{0}$.
C’est normal : additionner un vecteur à son opposé donne le vecteur nul.

**B. 1.** Le milieu est la moyenne des coordonnées des extrémités :
$M\left(\dfrac{-2 + 6}{2}\,;\; \dfrac{5 + 1}{2}\right) = (2\,;\; 3)$.

**B. 2.** $\overrightarrow{AM} = (2 - (-2)\,;\; 3 - 5) = (4\,;\; -2)$ et
$\overrightarrow{AB} = (6 - (-2)\,;\; 1 - 5) = (8\,;\; -4)$. Or $2 \times (4\,;\; -2) = (8\,;\; -4)$,
donc $\overrightarrow{AB} = 2\overrightarrow{AM}$, c’est-à-dire $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$ : la
relation du milieu est vérifiée.

**C. 1.** On place l’origine de $\overrightarrow{v}$ au bout de $\overrightarrow{u}$ : le point de départ
de $\overrightarrow{u} + \overrightarrow{v}$ est celui de $\overrightarrow{u}$, et son point d’arrivée est celui
de $\overrightarrow{v}$. La somme est donc $\overrightarrow{AC}$ (règle du triangle).

**C. 2.** $\|\overrightarrow{w}\| = |-2| \times \|\overrightarrow{u}\| = 2 \times 3 = 6$ cm. Le coefficient est
négatif : $\overrightarrow{w}$ a la **même direction** que $\overrightarrow{u}$ mais le **sens opposé**.

:::remarque Vérification
Si tu trouves $\overrightarrow{AB} = (-3\,;\; -4)$, tu as calculé départ − arrivée : tu as obtenu
$\overrightarrow{BA}$ au lieu de $\overrightarrow{AB}$. Avec cette erreur, tu conclurais à tort que
$\overrightarrow{AB} = \overrightarrow{CD}$. Toujours **arrivée − départ** : $\overrightarrow{AB}$ va de $A$ en $B$.
:::
