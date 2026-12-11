---
titre: Géométrie dans l’espace
accroche: Perspective cavalière · Positions relatives de droites et de plans · Orthogonalité dans l’espace
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 45
demo: false
statut: publie
objectifs:
  - Perspective cavalière
  - Positions relatives de droites et de plans
  - Orthogonalité dans l’espace
partie: "Activités géométriques : géométrie dans l’espace"
source: https://samacours.com/programmes/seconde/mathematiques
---

## L’essentiel du chapitre

:::formule Perspective cavalière
- $(Ox)$ horizontal, $(Oz)$ vertical, $(Oy)$ oblique.
- Longueurs sur $(Ox)$ et $(Oz)$ : telles quelles ; sur $(Oy)$ : divisées par 2 environ.
- Parallélismes conservés ; angles **non** conservés.
:::

:::formule Positions relatives
- **Deux droites** : sécantes / parallèles / gauches (non coplanaires).
- **Droite et plan** : contenue / sécante / parallèle.
- **Deux plans** : sécants (intersection = droite) / parallèles / confondus.
:::

:::formule Critères d’orthogonalité
$$
D\perp(P) \iff D \text{ perpendiculaire à deux droites concourantes de } (P)
$$

En coordonnées : $\vec{u}\cdot\vec{v}=0$ et $\vec{u}\cdot\vec{w}=0$.
:::

:::formule Critère de parallélisme
$$
D \parallel (P) \iff \vec{u}\cdot\vec{n}=0 \ (\vec{u} \text{ directeur de } D,\ \vec{n} \text{ normal de } (P))
$$

(ou $D$ parallèle à une droite du plan, sans être contenue.)
:::

## Méthode express

1. Lire la perspective : axes, coordonnées, parallélismes ; ne pas juger les angles.
2. Deux droites : chercher les vecteurs directeurs (proportionnels = parallèles ; aucun point commun = gauches).
3. Droite/plan : chercher une droite du plan parallèle à la droite donnée.
4. Intersection de plans : trouver deux points appartenant aux deux plans.
5. Perpendicularité : trouver deux droites concourantes du plan, perpendiculaires à la droite.
6. En coordonnées : poser les deux produits scalaires nuls.

:::erreur Les erreurs qui coûtent des points
1. Conclure à la perpendicularité avec une seule droite du plan (il en faut **deux concourantes**).
2. Confondre droites parallèles et droites gauches.
3. Se fier aux angles dessinés dans une perspective.
4. Oublier de vérifier que les droites ne sont pas confondues lors du parallélisme.
5. Donner l’intersection de deux plans sans produire deux points communs.
:::

## Vocabulaire

- **Perspective cavalière** : dessin de l’espace.
- **Droites gauches** : non coplanaires.
- **Vecteur normal** : perpendiculaire au plan.
- **Intersection** : ensemble des points communs.
- **Projection orthogonale** : chute perpendiculaire sur un plan.
- **Critère de perpendicularité** : deux droites concourantes.
