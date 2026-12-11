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

## L’essentiel du chapitre

:::formule Coordonnées et distance
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}, \qquad
M\left(\frac{x_A+x_B}{2}\,;\frac{y_A+y_B}{2}\right)
$$
:::

:::formule Mesure algébrique
$$
\overrightarrow{AB}(x)=x_B-x_A, \qquad \overrightarrow{AB}(x)=-\overrightarrow{BA}(x)
$$
:::

:::formule Colinéarité
$A$, $B$, $C$ alignés $\iff \overrightarrow{AB}=k\overrightarrow{AC}$
$$
\iff (x_B-x_A)(y_C-y_A)=(x_C-x_A)(y_B-y_A)
$$
:::

:::formule Équation de droite
$$
a=\frac{y_B-y_A}{x_B-x_A}, \qquad y=a(x-x_0)+y_0, \qquad y=ax+b
$$

Droite verticale : $x=x_0$ (pas de coefficient directeur).
:::

## Méthode express

1. Placer les points dans le repère et lire leurs coordonnées.
2. Calculer une mesure algébrique : $x_B-x_A$ (signée) ; distance : valeur absolue.
3. Pour l’alignement : calculer deux vecteurs issus d’un point, vérifier la proportionnalité.
4. Pour une équation de droite : coefficient directeur puis un point.
5. Convertir $Ax+By+C=0$ en $y=-\dfrac{A}{B}x-\dfrac{C}{B}$ si $B\neq0$.
6. Traiter à part les cas $x_A=x_B$ (droite verticale) et $y_A=y_B$ (droite horizontale).

:::erreur Les erreurs qui coûtent des points
1. Inverser $x_A-x_B$ et $x_B-x_A$ dans la mesure algébrique.
2. Oublier la racine carrée ou le module dans la distance.
3. Diviser par $x_C-x_A$ sans vérifier qu’il n’est pas nul.
4. Donner $y=ax+b$ pour une droite verticale.
5. Oublier de vérifier la solution avec le second point donné.
:::

## Vocabulaire

- **Repère orthonormé** : base orthonormée + origine.
- **Abscisse** : coordonnée horizontale ; **ordonnée** : verticale.
- **Mesure algébrique** : différence de coordonnées, signée.
- **Alignement** : points situés sur une même droite.
- **Coefficient directeur** : tangente de l’angle d’inclinaison.
- **Ordonnée à l’origine** : point de croisement avec l’axe $(Oy)$.
