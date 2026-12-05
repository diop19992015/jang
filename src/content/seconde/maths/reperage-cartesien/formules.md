## Repère et coordonnées

:::formule Définition
$\overrightarrow{OM}=x\vec{i}+y\vec{j} \iff M(x\,;y)$ dans le repère $(O\,;\vec{i},\vec{j})$.
:::

| Élément | Signification |
| --- | --- |
| Abscisse $x$ | distance signée sur $(Ox)$ |
| Ordonnée $y$ | distance signée sur $(Oy)$ |
| Quadrant I | $x>0$, $y>0$ |
| Quadrant II | $x<0$, $y>0$ |

## Distances et milieux

:::formule Distance entre deux points
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}
$$
:::

:::formule Milieu
$$
M\left(\frac{x_A+x_B}{2}\,;\frac{y_A+y_B}{2}\right)
$$
:::

:::formule Mesure algébrique
$$
\overrightarrow{AB}(x)=x_B-x_A
$$

Positive : $B$ à droite de $A$ ; négative : $B$ à gauche de $A$.
:::

:::remarque Triplets remarquables
- $A(x_A\,;y)$, $B(x_B\,;y)$ : droite horizontale, $AB=|x_B-x_A|$.
- $A(x\,;y_A)$, $B(x\,;y_B)$ : droite verticale, $AB=|y_B-y_A|$.
:::

## Colinéarité

:::formule Critères équivalents
Pour $A$, $B$, $C$ distincts :
1. $\overrightarrow{AB}=k\overrightarrow{AC}$
2. $\dfrac{x_B-x_A}{x_C-x_A}=\dfrac{y_B-y_A}{y_C-y_A}$
3. $(x_B-x_A)(y_C-y_A)=(x_C-x_A)(y_B-y_A)$
:::

:::remarque Forme du déterminant
Le critère 3 s’écrit aussi :
$$
x_A(y_B-y_C)+x_B(y_C-y_A)+x_C(y_A-y_B)=0
$$
Pratique quand aucun dénominateur n’est nul.
:::

## Équations de droites

:::formule Tableau récapitulatif
| Situation | Équation |
| --- | --- |
| Passant par $(x_0\,;y_0)$ de pente $a$ | $y=a(x-x_0)+y_0$ |
| Passant par $A$ et $B$ | $y=a(x-x_A)+y_A$ avec $a=\dfrac{y_B-y_A}{x_B-x_A}$ |
| Horizontale passant par $y_0$ | $y=y_0$ |
| Verticale passant par $x_0$ | $x=x_0$ |
| Forme implicite $Ax+By+C=0$ | $a=-\dfrac{A}{B}$, $b=-\dfrac{C}{B}$ |
:::

:::remarque Parallélisme et perpendicularité (rappel)
- $(a_1=a_2)$ : droites parallèles (ou confondues).
- $a_1a_2=-1$ : droites perpendiculaires (hors verticales).
:::

## Positions relatives

:::formule Cas particuliers
- $x_A=x_B$ et $y_A=y_B$ : $A$ et $B$ sont confondus.
- $A$, $B$, $C$ alignés si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont proportionnels.
- Si $x_C=x_A$ et $x_B\neq x_A$, traiter le cas vertical séparément (ne jamais diviser par $0$).
:::

:::remarque Erreur classique
Avant d’écrire $\dfrac{y_B-y_A}{x_B-x_A}$, vérifie que $x_B\neq x_A$. Sinon, la droite est verticale : son équation est $x=x_A$.
:::
