---
titre: "L’outil métrique : produit scalaire"
accroche: Distance d’un point à une droite · Lignes de niveau · Cercle · Produit scalaire dans l’espace
series: S2, S4, S5
ordre: 46
duree: 45
demo: false
statut: publie
objectifs:
  - Distance d’un point à une droite
  - Lignes de niveau
  - Cercle
  - Produit scalaire dans l’espace
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Produit scalaire
$$
\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert\cos\theta = x_1x_2 + y_1y_2 \quad (\text{espace : } +\, z_1z_2)
$$

Propriétés : commutativité, distributivité, $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$.
:::

:::formule Angle et orthogonalité
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} \qquad \vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0
$$
:::

:::formule Distance d'un point à une droite
$$
d\big(M\,;\,(ax+by+c=0)\big) = \frac{\lvert ax_0 + by_0 + c \rvert}{\sqrt{a^2 + b^2}}
$$

Version vecteurs : $(\Delta)$ de vecteur directeur $\vec{u}$ passant par $A$ : $d = \dfrac{\lvert \overrightarrow{AM} \cdot \vec{u}^{\perp} \rvert}{\lVert\vec{u}\rVert}$ avec $\vec{u}^{\perp} = (-u_y\,;\,u_x)$.
:::

:::formule Cercle
$$
(x - a)^2 + (y - b)^2 = r^2 \qquad \text{centre } C(a\,;\,b), \text{ rayon } r
$$

Pour $x^2 + y^2 + Dx + Ey + F = 0$ : centre $\left(-\dfrac{D}{2}\,;\,-\dfrac{E}{2}\right)$, rayon $r = \sqrt{\dfrac{D^2}{4} + \dfrac{E^2}{4} - F}$ (vide si le radicand est négatif).
:::

:::formule Ligne de niveau
$$
\mathcal{L}_c = \big\{ (x\,;\,y) \ : \ f(x\,;\,y) = c \big\}
$$

$f = x^2+y^2$ : cercles concentriques. $f = ax+by$ : droites parallèles, orthogonales au vecteur $(a\,;\,b)$.
:::

## Méthode express

1. **Produit scalaire** : coordonnées $\to$ $x_1x_2+y_1y_2$ (espace : $+z_1z_2$), puis normes pour l'angle.
2. **Orthogonalité** : calculer $\vec{u} \cdot \vec{v}$ ; si $= 0$ (vecteurs non nuls), les vecteurs sont perpendiculaires.
3. **Distance point-droite** : mettre la droite sous la forme $ax+by+c=0$, appliquer $\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}$.
4. **Cercle** : regrouper en $x$ et en $y$, **compléter le carré**, lire centre et rayon, vérifier $r^2 > 0$.
5. **Ligne de niveau** : poser $f(x\,;\,y) = c$, simplifier, reconnaître la courbe (cercle, droite…).

:::erreur Les erreurs qui coûtent des points
1. Oublier la valeur absolue dans la distance : elle est toujours $\geq 0$.
2. Lire le centre avec le mauvais signe dans $(x-a)^2$.
3. Donner $r = r^2$ (oublier la racine carrée).
4. Diviser par $\sqrt{a^2+b^2}$ sans calculer la racine ($\sqrt{3^2+4^2} = 5$).
5. Conclure « $f$ a pour ligne de niveau un cercle » sans préciser le centre, le rayon, ou dire « vide » si $c < 0$.
:::

## Vocabulaire

- **Produit scalaire** : $\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta$.
- **Vecteurs orthogonaux** : de produit scalaire nul.
- **Projection orthogonale** : point $H$ de $(\Delta)$ tel que $(MH) \perp (\Delta)$.
- **Distance point-droite** : longueur du segment reliant le point à son projeté.
- **Ligne de niveau** : lieu des points où une fonction de deux variables prend une valeur donnée.
- **Cercle** : lieu des points situés à distance constante d'un centre.
- **Forme développée** : équation développée du second degré sans terme croisé $xy$.
- **Complétion de carré** : technique pour réécrire $x^2 + Dx$ sous la forme $(x + a)^2 + b$.
