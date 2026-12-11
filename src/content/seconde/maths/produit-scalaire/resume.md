---
titre: Produit scalaire
accroche: Définition et propriétés · Norme et orthogonalité · Expressions analytiques · Relations métriques
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 45
demo: false
statut: publie
objectifs:
  - Définition et propriétés
  - Norme et orthogonalité
  - Expressions analytiques
  - Relations métriques
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

## L’essentiel du chapitre

:::formule Définitions
$$
\vec{u}\cdot\vec{v}=\|\vec{u}\|\,\|\vec{v}\|\cos\theta, \qquad
\vec{u}\cdot\vec{v}=x_1x_2+y_1y_2, \qquad
\|\vec{u}\|=\sqrt{x_1^2+y_1^2}
$$
:::

:::formule Orthogonalité
$\vec{u}\perp\vec{v}$ (non nuls) $\iff \vec{u}\cdot\vec{v}=0 \iff x_1x_2+y_1y_2=0$.
:::

:::formule Angle
$$
\cos\theta=\frac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}
$$
:::

:::formule Relation métrique
$$
\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2+2\vec{u}\cdot\vec{v}
$$

Si $\vec{u}\perp\vec{v}$ : $\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2$ (Pythagore).
:::

:::formule Relation d’Al-Khachi
$$
a^2=b^2+c^2-2bc\cos A
$$
:::

## Méthode express

1. Écrire les coordonnées des vecteurs concernés.
2. Calculer le produit scalaire : $x_1x_2+y_1y_2$.
3. Calculer les normes $\sqrt{x^2+y^2}$.
4. Pour un angle : cosinus = produit scalaire / (produit des normes).
5. Pour prouver la perpendicularité : montrer que le produit scalaire vaut 0.
6. Pour une longueur : utiliser la relation métrique et conclure avec la racine.

:::erreur Les erreurs qui coûtent des points
1. Oublier le cosinus dans $\vec{u}\cdot\vec{v}=\|\vec{u}\|\|\vec{v}\|\cos\theta$.
2. Donner le produit scalaire comme vecteur.
3. Prendre $\cos\theta=\vec{u}\cdot\vec{v}$ sans diviser par les normes.
4. Oublier le signe moins de $2bc\cos A$ dans la relation d’Al-Khachi.
5. Résoudre $\vec{u}\cdot\vec{v}=0$ avec un vecteur nul et conclure à tort à la perpendicularité.
:::

## Vocabulaire

- **Produit scalaire** : nombre réel associé à deux vecteurs.
- **Norme** : longueur d’un vecteur.
- **Vecteurs orthogonaux** : perpendiculaires.
- **Angle entre vecteurs** : compris entre $0°$ et $180°$.
- **Relation métrique** : expansion du carré d’une somme de vecteurs.
