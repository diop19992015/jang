---
titre: Produit scalaire dans l’espace
accroche: Orthogonalité · Expression analytique
series: S1, S3, STIDD
ordre: 19
duree: 45
demo: false
statut: publie
objectifs:
  - Orthogonalité
  - Expression analytique
partie: Géométrie dans l’espace
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Définition
$$
\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert\,\lVert\vec{v}\rVert \cos\theta \qquad \theta = \widehat{(\vec{u}\,;\,\vec{v})}
$$

Démontrée par la loi des cosinus. Propriétés : commutativité, distributivité, $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$.
:::

:::formule Expression analytique (repère orthonormé)
$$
\boxed{\vec{u}(x_1\,;\,y_1\,;\,z_1) \cdot \vec{v}(x_2\,;\,y_2\,;\,z_2) = x_1x_2 + y_1y_2 + z_1z_2}
$$

$$
\lVert\vec{u}\rVert = \sqrt{x_1^2 + y_1^2 + z_1^2} \qquad \cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert}
$$
:::

:::formule Orthogonalité
$$
\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0 \iff x_1x_2 + y_1y_2 + z_1z_2 = 0
$$

Pour un angle droit : toujours prendre deux vecteurs **de même origine** (le sommet de l'angle).
:::

:::formule Projection et distance
$$
\text{proj}_{\vec{v}}\,\vec{u} = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert^2}\vec{v} \qquad d\big(M\,;\,(\Delta)\big) = \sqrt{\lVert\overrightarrow{AM}\rVert^2 - \left(\frac{\overrightarrow{AM} \cdot \vec{v}}{\lVert\vec{v}\rVert}\right)^2}
$$
:::

:::formule Sphère
$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2 \qquad \text{centre } C(a\,;\,b\,;\,c), \text{ rayon } r
$$
:::

## Méthode express

1. **Produit scalaire** : coordonnées $\to x_1x_2 + y_1y_2 + z_1z_2$.
2. **Angle** : $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\lVert\vec{v}\rVert}$, puis $\theta = \arccos(\dots)$ si besoin.
3. **Angle droit** : vecteurs de même origine $\to$ produit scalaire $= 0$ $\to$ perpendicularité.
4. **Distance point-droite** : composante $c = \dfrac{\overrightarrow{AM} \cdot \vec{v}}{\lVert\vec{v}\rVert}$, puis Pythagore : $\sqrt{\lVert\overrightarrow{AM}\rVert^2 - c^2}$.
5. **Sphère** : compléter les carrés en $x$, $y$ et $z$, isoler $r^2$, vérifier $r^2 > 0$.

:::erreur Les erreurs qui coûtent des points
1. Oublier une des trois coordonnées dans le produit scalaire de l'espace.
2. Prendre deux vecteurs de sommets différents pour prouver un angle droit.
3. Écrire la distance comme $\lVert\overrightarrow{AM}\rVert - c$ (il faut la racine de la différence des carrés).
4. Lire le centre de la sphère avec le mauvais signe ou donner $r^2$ au lieu de $r$.
:::

## Vocabulaire

- **Produit scalaire dans l'espace** : $\lVert\vec{u}\rVert\lVert\vec{v}\rVert\cos\theta$, égal à $x_1x_2 + y_1y_2 + z_1z_2$.
- **Repère orthonormé** : repère dont la base est formée de vecteurs unitaires et orthogonaux deux à deux.
- **Vecteurs orthogonaux** : de produit scalaire nul ; droites perpendiculaires si leurs directeurs le sont.
- **Projection orthogonale** : composante d'un vecteur le long d'une direction.
- **Composante scalaire** : $\dfrac{\vec{u} \cdot \vec{v}}{\lVert\vec{v}\rVert}$ (nombre, peut être négatif).
- **Sphère** : lieu des points à distance constante d'un centre, dans l'espace.
- **Complétion de carrés** : méthode pour passer d'une équation développée au centre et au rayon.
