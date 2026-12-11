---
titre: Vecteurs dans l’espace
accroche: Colinéarité et coplanarité · Bases, repères et coordonnées
series: S1, S3, STIDD
ordre: 18
duree: 45
demo: false
statut: publie
objectifs:
  - Colinéarité et coplanarité
  - Bases, repères et coordonnées
partie: Géométrie dans l’espace
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Vecteurs et points
$$
\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A) \qquad M\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\,;\,\frac{z_A + z_B}{2}\right)
$$
:::

:::formule Colinéarité et alignement
$$
\vec{u} \parallel \vec{v} \iff \vec{u} = \lambda\vec{v} \ (\text{coordonnées proportionnelles})
$$

$A$, $B$, $C$ alignés $\iff \overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires (**même origine** $A$).
:::

:::formule Coplanarité
$A$, $B$, $C$ non alignés : $A$, $B$, $C$, $D$ coplanaires $\iff \exists\, \alpha, \beta : \overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$.

Vérifier **toutes** les coordonnées ; une seule incohérence prouve la non-coplanarité.
:::

:::formule Base de l'espace
$(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ base $\iff$ vecteurs **non coplanaires** $\iff$ toute décomposition $\overrightarrow{OM} = x\vec{u} + y\vec{v} + z\vec{w}$ est **unique**.
:::

:::formule Repère et distances
Repère $(O\,;\,\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ : origine + base. Repère **orthonormé** :
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}
$$
:::

## Méthode express

1. **Vecteur** : $\overrightarrow{AB} = B - A$, coordonnée par coordonnée.
2. **Alignement** : deux vecteurs de même origine, proportionnalité complète des coordonnées.
3. **Coplanarité** : points non alignés $\to$ système $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$ $\to$ vérifier la troisième coordonnée.
4. **Base** : montrer non coplanaires, puis décomposer (décomposition unique).
5. **Coordonnées** : $\overrightarrow{OM} = x\vec{u} + y\vec{v} + z\vec{w} \Rightarrow M(x\,;\,y\,;\,z)$.
6. **Distance** : racine de la somme des carrés des différences (repère orthonormé).

:::erreur Les erreurs qui coûtent des points
1. Utiliser des vecteurs d'origines différentes pour conclure sur un alignement.
2. Oublier une coordonnée dans la proportionnalité ou le système de coplanarité.
3. Conclure « c'est une base » sans justification de non-coplanarité.
4. Confondre coordonnées d'un point et coordonnées d'un vecteur.
5. Appliquer la distance en coordonnées dans un repère non orthonormé.
:::

## Vocabulaire

- **Colinéarité** : deux vecteurs parallèles (l'un multiple de l'autre).
- **Alignement** : points d'une même droite.
- **Coplanarité** : vecteurs (ou points) d'un même plan.
- **Combinaison linéaire** : $\alpha\vec{u} + \beta\vec{v}$, avec $\alpha$, $\beta$ des réels.
- **Base de l'espace** : famille de trois vecteurs non coplanaires.
- **Repère** : origine + base ; coordonnées = coefficients de la décomposition.
- **Repère orthonormé** : base de vecteurs unitaires et orthogonaux (distances en coordonnées).
- **Repère direct** : triplet de base de même sens que la main droite.
