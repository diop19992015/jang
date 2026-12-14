---
titre: Isométries
accroche: Définition et propriétés · Points invariants · Composition de deux isométries
series: S1, S3, STIDD
ordre: 17
duree: 45
demo: false
statut: publie
objectifs:
  - Définition et propriétés
  - Points invariants
  - Composition de deux isométries
partie: Géométrie plane
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Définition
Une **isométrie** transforme chaque segment en un segment de **même longueur** :
$$
AB = A'B' \qquad \text{pour tout couple de points } A,\ B.
$$

:::

:::formule Ce qu’une isométrie conserve
Longueurs · angles · aires · alignement · parallélisme.

:::

:::formule Les trois familles
| Type | Sens conservé ? | Points invariants |
| --- | --- | --- |
| **Translation** de vecteur $\vec{v}$ | oui (directe) | **aucun** (si $\vec{v} \neq \vec{0}$) |
| **Rotation** de centre $O$, d’angle $\alpha$ | oui (directe) | $O$ **seul** |
| **Symétrie centrale** de centre $O$ | oui (directe : rotation d’angle $\pi$) | $O$ **seul** |
| **Symétrie orthogonale** d’axe $(\Delta)$ | non (indirecte) | tous les points de $(\Delta)$ |

:::

:::formule Composition de deux isométries
La composée de deux isométries est **toujours une isométrie**.

| $T_1$ \ $T_2$ | Translation | Rotation | Symétrie orthog. |
| --- | --- | --- | --- |
| Translation | Translation | Rotation | Symétrie orthog. ou glissée |
| Rotation | Rotation | Rotation ou translation | Symétrie orthog. ou glissée |
| Symétrie orthog. | Symétrie orthog. ou glissée | Symétrie orthog. ou glissée | Translation ou rotation |

:::

:::formule Les deux cas à connaître par cœur
- Deux axes **parallèles**, distance $d$ → **translation**, norme $2d$, direction **perpendiculaire** aux axes.
- Deux axes **croisés** d’angle $\alpha$ → **rotation** de centre le point d’intersection, d’angle $2\alpha$.

:::

## Méthode express

1. **Reconnaître** la transformation : vecteur ? axe ? centre et angle ?
2. **Dire si elle est directe ou indirecte** (sens conservé ou inversé).
3. **Points invariants** : aucun / l’axe / le centre.
4. **Composer** : nature d’abord (tableau), puis paramètres ($2d$, $2\alpha$, $\vec{v}$).
5. **Calculer une image** en appliquant les transformations **dans l’ordre**.
6. **Vérifier** : les distances aux centres et les longueurs sont conservées.
7. **Conclure** : deux figures isométriques ont mêmes longueurs, angles et aires.

:::erreur Les erreurs qui coûtent des points
1. Dire qu’une **translation** a un point invariant (elle n’en a **aucun**).
2. Confondre **symétrie orthogonale** (axe → infinité de points fixes) et **symétrie centrale** (centre seul).
3. Inverser l’**ordre** de composition : $T_2 \circ T_1$ s’applique $T_1$ **d’abord**.
4. Oublier que deux axes parallèles à distance $d$ donnent une translation de norme **$2d$**, pas $d$.
5. Utiliser la mauvaise famille (translation au lieu de rotation) sans justifier.
:::

## Vocabulaire

- **Isométrie** : transformation conservant toutes les distances.
- **Point invariant** (ou point fixe) : point tel que $T(M) = M$.
- **Ensemble des points invariants** : l’axe pour une symétrie orthogonale, le centre pour une rotation ou une symétrie centrale, vide pour une translation.
- **Transformation directe** : conserve le sens de parcours (translation, rotation, symétrie centrale).
- **Transformation indirecte** : inverse le sens de parcours (symétrie orthogonale, symétrie glissée).
- **Symétrie glissée** : symétrie orthogonale suivie d’une translation de vecteur non nul parallèle à son axe ; aucun point invariant.
- **Composition** : application d’une transformation après une autre ($T_2 \circ T_1$).
- **Vecteur de translation** : déplacement commun à tous les points.
- **Centre et angle de rotation** : point fixe et amplitude du tour.
