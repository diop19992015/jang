---
titre: Sujet type BAC — Transformations et composition
difficulte: 3
type: bac
annee: 2023
indices:
  - Applique les transformations point par point avant de raisonner sur la figure.
  - Pour une composition, respecte l'ordre : d'abord la première transformation.
  - Utilise les propriétés (parallélisme, longueurs) pour justifier sans calcul inutile.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère le rectangle $ABCD$ avec $A(0\,;0)$, $B(6\,;0)$, $C(6\,;4)$, $D(0\,;4)$.

**Partie A — Transformations simples**

1. Donner les images du rectangle $ABCD$ par la symétrie axiale d’axe $(Oy)$ : on note le rectangle obtenu $A_1B_1C_1D_1$.
2. Donner les images par l’homothétie de centre $O$ et de rapport $k=\dfrac{1}{2}$ : rectangle $A_2B_2C_2D_2$.
3. Donner les images par la rotation de centre $O$ et d’angle $90°$ : rectangle $A_3B_3C_3D_3$.

**Partie B — Propriétés conservées**

4. Calculer l’aire du rectangle $ABCD$ puis celle du rectangle $A_2B_2C_2D_2$. Vérifier la relation entre les aires et le rapport $k$.
5. Calculer la longueur $AC$ puis $A_1C_1$ et $A_2C_2$. Que peut-on dire de ces trois longueurs ?

**Partie C — Composition**

6. Soit $t_1$ la translation de vecteur $\vec{v}=(0\,;4)$ et $t_2$ la symétrie axiale d’axe $(Ox)$. Déterminer les images de $B(6\,;0)$ par $t_1$ puis $t_2$, et identifier la transformation $t_2\circ t_1$.
7. Soit $h_1$ l’homothétie de centre $O$ de rapport 2 et $h_2$ celle de rapport 3. Identifier la transformation $h_2\circ h_1$ et donner l’image de $D(0\,;4)$ par cette composition.

## Solution

**Partie A**

**1.** Symétrie axiale d’axe $(Oy)$ : on change le signe de l’abscisse :

$$
A_1(0\,;0), \qquad B_1(-6\,;0), \qquad C_1(-6\,;4), \qquad D_1(0\,;4).
$$

Le rectangle image est à gauche de l’axe des ordonnées (le côté $[AD]$ est commun aux deux rectangles, porté par $(Oy)$).

**2.** Homothétie de centre $O$ et de rapport $k=\dfrac{1}{2}$ : on divise les coordonnées par 2 :

$$
A_2(0\,;0), \qquad B_2(3\,;0), \qquad C_2(3\,;2), \qquad D_2(0\,;2).
$$

C’est un demi-rectangle, réduit au centre $O$.

**3.** Rotation de $90°$ avec $(x\,;y)\mapsto(-y\,;x)$ :

$$
A_3(0\,;0), \qquad B_3(0\,;6), \qquad C_3(-4\,;6), \qquad D_3(-4\,;0).
$$

**Partie B**

**4.** Aire du rectangle $ABCD$ :

$$
S=AB\times AD=6\times4=24 \text{ unités d'aire}.
$$

Aire du rectangle $A_2B_2C_2D_2$ : côté $A_2B_2=3$ et $A_2D_2=2$, donc

$$
S_2=3\times2=6.
$$

Or $k=\dfrac{1}{2}$ et $k^2=\dfrac{1}{4}$. On vérifie bien :

$$
S_2=24\times\frac{1}{4}=6=k^2\times S. \checkmark
$$

L’homothétie multiplie les aires par $k^2$.

**5.** Diagonale $AC$ :

$$
AC=\sqrt{(6-0)^2+(4-0)^2}=\sqrt{36+16}=\sqrt{52}=2\sqrt{13}.
$$

$A_1C_1$ : $A_1(0\,;0)$ et $C_1(-6\,;4)$ :

$$
A_1C_1=\sqrt{36+16}=\sqrt{52}=2\sqrt{13}=AC.
$$

$A_2C_2$ : $A_2(0\,;0)$ et $C_2(3\,;2)$ :

$$
A_2C_2=\sqrt{9+4}=\sqrt{13}=\frac{1}{2}AC.
$$

Conclusion : la **symétrie axiale conserve les longueurs** ($A_1C_1=AC$), tandis que l’**homothétie de rapport $1/2$ multiplie les longueurs par $|k|=1/2$**.

**Partie C**

**6.** Image de $B(6\,;0)$ par $t_1$ (translation de vecteur $(0\,;4)$) :

$$
B'(6\,;0+4)=(6\,;4).
$$

Puis image de $B'(6\,;4)$ par $t_2$ (symétrie d’axe $(Ox)$) :

$$
B''(6\,;-4).
$$

Donc $(t_2\circ t_1)(B)=(6\,;-4)$. Vérifions sur un point général : $t_1(x\,;y)=(x\,;y+4)$ puis $t_2(x\,;y+4)=(x\,;-y-4)$, soit $(t_2\circ t_1)(x\,;y)=(x\,;-y-4)$.

Ce n’est ni une translation ni une symétrie axiale simple : c’est la composition d’une translation et d’une symétrie, qui équivaut à une **symétrie axiale d’axe $y=-2$**. En effet $x$ est conservé et $y\mapsto-y-4$ est bien la symétrie par rapport à la droite horizontale d’équation $y=-2$ (le point $(0\,;0)$ devient $(0\,;-4)$, de part et d’autre de $y=-2$). ✔

**7.** Deux homothéties de même centre $O$ se composent en multipliant les rapports : $k_1\times k_2=2\times3=6$. La composition $h_2\circ h_1$ est l’homothétie de centre $O$ et de rapport **6**.

Image de $D(0\,;4)$ :

$$
D''=(6\times0\,;6\times4)=(0\,;24).
$$

:::remarque Ce que le correcteur attend
- Images correctes pour les trois transformations (2 points).
- Aire multipliée par $k^2$ et longueurs par $|k|$ (1,5 points).
- Comparaison justifiée des trois diagonales (1 point).
- Composition traitée dans l’ordre avec identification de la transformation finale (1,5 points).
:::
