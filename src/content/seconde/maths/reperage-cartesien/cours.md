---
titre: Repérage cartésien
accroche: Abscisse et mesure algébrique · Coordonnées et colinéarité · Équations de droites
series: S1, S2, S3, S4, S5, STIDD
ordre: 10
duree: 45
demo: false
statut: publie
objectifs:
  - Abscisse et mesure algébrique
  - Coordonnées et colinéarité
  - Équations de droites
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le repérage cartésien est le langage commun de toute la géométrie analytique au BAC : coordonnées de points, équations de droites, alignement, distances. Il intervient dans presque tous les exercices de spécialité maths, souvent combiné avec le calcul vectoriel.
:::

## Repère et coordonnées

:::definition Repère orthonormé
Un repère $(O\,;\vec{i},\vec{j})$ est **orthonormé** si $\vec{i}$ et $\vec{j}$ :
- ont la même norme (généralement $1$) ;
- sont perpendiculaires (produit scalaire nul).

$O$ est l’origine, $(Ox)$ est l’axe des abscisses, $(Oy)$ celui des ordonnées.
:::

:::definition Coordonnées d’un point
Les coordonnées d’un point $M$ sont les réels $(x\,;y)$ tels que $\overrightarrow{OM}=x\vec{i}+y\vec{j}$.

- $x$ : abscisse (projection sur $(Ox)$) ;
- $y$ : ordonnée (projection sur $(Oy)$).
:::

:::exemple
Dans le repère $(O\,;\vec{i},\vec{j})$, $A(3\,;-2)$ est à 3 unités à droite de $O$ et 2 unités en dessous de l’axe des abscisses.
:::

## Abscisse et mesure algébrique

:::definition Mesure algébrique
Sur l’axe $(Ox)$, la **mesure algébrique** $\overrightarrow{AB}(x)$ d’un segment $[AB]$ est le réel $x_B-x_A$.

- Positive si $B$ est à droite de $A$ ;
- Négative si $B$ est à gauche de $A$.
:::

:::formule Distance et milieu
$$
AB=|x_B-x_A|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}
$$

Milieu de $[AB]$ : $M\left(\dfrac{x_A+x_B}{2}\,;\dfrac{y_A+y_B}{2}\right)$
:::

:::exemple Mesure algébrique
$A(1\,;2)$, $B(5\,;2)$ : $\overrightarrow{AB}(x)=5-1=4$ (positif, $B$ est à droite de $A$) et $\overrightarrow{BA}(x)=1-5=-4$. Si $C(-3\,;0)$, alors $\overrightarrow{AC}(x)=-3-1=-4$ et $\overrightarrow{CA}(x)=1-(-3)=4$.
:::

:::erreur Attention
La mesure algébrique dépend de l’ordre des points : $\overrightarrow{AB}(x)=-\overrightarrow{BA}(x)$. La **distance** est toujours positive : c’est la valeur absolue de la mesure algébrique.
:::

## Colinéarité

:::formule Critère de colinéarité
Trois points $A(x_A\,;y_A)$, $B(x_B\,;y_B)$, $C(x_C\,;y_C)$ sont alignés si et seulement si :

$$
\overrightarrow{AB}=k\overrightarrow{AC} \iff \frac{x_B-x_A}{x_C-x_A}=\frac{y_B-y_A}{y_C-y_A}
$$

En forme entière : $(x_B-x_A)(y_C-y_A)=(x_C-x_A)(y_B-y_A)$.
:::

:::methode Démontrer l’alignement
1. Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Montrer qu’ils sont proportionnels (ou utiliser le critère en coordonnées).
3. Conclure : $A$, $B$, $C$ sont alignés.
:::

:::exemple
$A(1\,;1)$, $B(2\,;3)$, $C(4\,;7)$ :

$$
\overrightarrow{AB}=(1\,;2), \quad \overrightarrow{AC}=(3\,;6)=3\overrightarrow{AB}.
$$

Proportionnels : les points sont alignés.
:::

## Équations de droites

:::formule Formes d’équation
| Forme | Équation | Remarque |
| --- | --- | --- |
| Explicitée | $y=ax+b$ | $a$ coefficient directeur, $b$ ordonnée à l’origine |
| Point + pente | $y=a(x-x_0)+y_0$ | droite passant par $(x_0\,;y_0)$ |
| Implicite | $Ax+By+C=0$ | valable aussi pour les droites verticales |
| Verticale | $x=x_0$ | pas de coefficient directeur |
:::

:::methode Déterminer l’équation d’une droite
1. Calculer $a=\dfrac{y_B-y_A}{x_B-x_A}$ (si $x_B\neq x_A$).
2. Utiliser $y=a(x-x_A)+y_A$ avec l’un des points.
3. Développer et réduire pour obtenir $y=ax+b$.
4. Vérifier avec le second point.
:::

:::exemple Deux points
$A(1\,;2)$ et $B(3\,;8)$ : $a=\dfrac{8-2}{3-1}=3$, donc $y=3(x-1)+2=3x-1$.
:::

:::methode Équation par coefficients
Si la droite est donnée sous la forme $Ax+By+C=0$ avec $B\neq0$ :

$$
y=-\frac{A}{B}x-\frac{C}{B}, \quad \text{donc } a=-\frac{A}{B} \text{ et } b=-\frac{C}{B}.
$$
:::

:::piege Les droites verticales
Une droite d’équation $x=4$ n’est pas la courbe d’une fonction : tout point d’abscisse 4 est admis. On ne peut pas l’écrire $y=ax+b$. Vérifie toujours si $x_A=x_B$ avant de calculer $a$.
:::

## Vocabulaire du chapitre

- **Repère orthonormé** : origine + deux axes perpendiculaires de même unité.
- **Abscisse / ordonnée** : coordonnées $x$ et $y$.
- **Mesure algébrique** : $x_B-x_A$, signée.
- **Colinéarité** : vecteurs proportionnels.
- **Coefficient directeur** : pente $a$ de la droite.
- **Ordonnée à l’origine** : $b$.

## Ce qu’il faut retenir

- Coordonnées = coordonnées du vecteur $\overrightarrow{OM}$ dans la base $(\vec{i}\,;\vec{j})$.
- Mesure algébrique $=x_B-x_A$ ; distance $=|AB|$.
- Alignement = proportionnalité de deux vecteurs issus d’un même point.
- Équation de droite : $a=\dfrac{y_B-y_A}{x_B-x_A}$, puis $y=a(x-x_A)+y_A$.
- Les droites verticales s’écrivent $x=x_0$ : jamais $y=ax+b$.
