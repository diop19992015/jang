---
titre: Appliquer les transformations du plan
difficulte: 1
type: entrainement
indices:
  - Identifie la transformation et ses paramètres (vecteur, centre, rapport, angle).
  - Applique la règle aux coordonnées de chaque sommet.
  - Vérifie en comparant les longueurs avant et après transformation.
---

## Énoncé

Soit le triangle $ABC$ de sommets $A(1\,;1)$, $B(5\,;1)$, $C(3\,;4)$.

**1.** Donner les images $A'$, $B'$, $C'$ du triangle $ABC$ par la translation de vecteur $\vec{v}=(-2\,;3)$, puis tracer (ou décrire) le triangle image.

**2.** Donner les images $A''$, $B''$, $C''$ par la symétrie axiale d’axe des abscisses.

**3.** Donner les images $A'''$, $B'''$, $C'''$ par la symétrie centrale de centre $O(0\,;0)$.

**4.** Donner les images $A_1$, $B_1$, $C_1$ par l’homothétie de centre $O$ et de rapport $k=2$.

**5.** Donner les images $A_2$, $B_2$, $C_2$ par la rotation de centre $O$ et d’angle $90°$.

**6.** Calculer les longueurs $AB$ et $A_1B_1$ : vérifier que le rapport des longueurs correspond bien à $|k|$.

## Solution

**1.** Translation de vecteur $(-2\,;3)$ : on ajoute $-2$ aux abscisses et $+3$ aux ordonnées :

$$
A'(1-2\,;1+3)=(-1\,;4), \qquad B'(5-2\,;1+3)=(3\,;4), \qquad C'(3-2\,;4+3)=(1\,;7).
$$

Le triangle image a les mêmes dimensions que $ABC$, simplement déplacé vers le haut-gauche.

**2.** Symétrie axiale d’axe des abscisses : on change le signe de l’ordonnée :

$$
A''(1\,;-1), \qquad B''(5\,;-1), \qquad C''(3\,;-4).
$$

Le triangle image est le reflet de $ABC$ en dessous de l’axe horizontal.

**3.** Symétrie centrale de centre $O$ : on change le signe des deux coordonnées :

$$
A'''(-1\,;-1), \qquad B'''(-5\,;-1), \qquad C'''(-3\,;-4).
$$

**4.** Homothétie de centre $O$ et de rapport $k=2$ : on multiplie les coordonnées par 2 :

$$
A_1(2\,;2), \qquad B_1(10\,;2), \qquad C_1(6\,;8).
$$

Le triangle image est agrandi par un facteur 2, avec le même centre $O$.

**5.** Rotation de centre $O$ et d’angle $90°$ : règle $(x\,;y)\mapsto(-y\,;x)$ :

$$
A_2(-1\,;1), \qquad B_2(-1\,;5), \qquad C_2(-4\,;3).
$$

**6.** Longueurs :

$$
AB=|5-1|=4 \quad (\text{les deux points ont la même ordonnée}).
$$

$$
A_1B_1=|10-2|=8.
$$

Rapport :

$$
\frac{A_1B_1}{AB}=\frac{8}{4}=2=|k|. \checkmark
$$

L’homothétie de rapport 2 multiplie bien toutes les longueurs par $|k|=2$, conformément à la propriété.
