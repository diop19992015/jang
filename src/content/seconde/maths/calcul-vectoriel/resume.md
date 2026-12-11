---
titre: Calcul vectoriel
accroche: Consolidation des acquis sur les vecteurs · Combinaisons linéaires · Barycentre de deux et de trois points
series: S1, S2, S3, S4, S5, STIDD
ordre: 9
duree: 45
demo: false
statut: publie
objectifs:
  - Consolidation des acquis sur les vecteurs
  - Combinaisons linéaires
  - Barycentre de deux et de trois points
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

## L’essentiel du chapitre

:::formule Relations fondamentales
- $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ (Chasles)
- $\overrightarrow{AB}+\overrightarrow{BA}=\vec{0}$
- $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$
- Si $M$ milieu de $[AB]$ : $\overrightarrow{AM}=\dfrac{1}{2}\overrightarrow{AB}$
:::

:::formule Colinéarité
$\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires $\iff$ il existe $\lambda$ tel que $\overrightarrow{AB}=\lambda\overrightarrow{AC}$
$\iff$ $A$, $B$, $C$ alignés.
:::

:::formule Barycentre de deux points
$$
\overrightarrow{OG}=\frac{a\overrightarrow{OA}+b\overrightarrow{OB}}{a+b}, \qquad
G\left(\frac{ax_A+bx_B}{a+b}\,;\frac{ay_A+by_B}{a+b}\right)
$$
:::

:::formule Barycentre de trois points
$$
\overrightarrow{OG}=\frac{a\overrightarrow{OA}+b\overrightarrow{OB}+c\overrightarrow{OC}}{a+b+c}
$$

Avec masses égales : $G\left(\dfrac{x_A+x_B+x_C}{3}\,;\dfrac{y_A+y_B+y_C}{3}\right)$ et $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.
:::

## Méthode express

1. Écrire $\overrightarrow{AB}=(x_B-x_A\,;y_B-y_A)$.
2. Utiliser Chasles pour enchaîner les vecteurs.
3. Pour l’alignement : montrer la proportionnalité de deux vecteurs issus d’un même point.
4. Pour une équation vectorielle : développer, regrouper, identifier les coefficients (vecteurs non colinéaires).
5. Pour un barycentre : appliquer la formule en $x$ puis en $y$ avec les masses.
6. Vérifier le résultat par une relation de type $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.

:::erreur Les erreurs qui coûtent des points
1. Confondre $\overrightarrow{AB}$ et $\overrightarrow{BA}$ : ils sont opposés.
2. Oublier le dénominateur (somme des masses) dans la formule du barycentre.
3. Conclure à l’alignement sans avoir montré la proportionnalité.
4. Inverser les coordonnées : $x_B-x_A$ et non $x_A-x_B$.
5. Traiter deux vecteurs libres comme colinéaires sans justification.
:::

## Vocabulaire

- **Vecteur libre** : classe d’équivalence de translations.
- **Combinaison linéaire** : $\lambda\vec{u}+\mu\vec{v}$.
- **Colinéaires** : même direction.
- **Barycentre** : point dont la somme des masses dirigées est nulle.
- **Masse** : coefficient pondérateur d’un point.
