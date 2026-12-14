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

:::remarque À quoi ça sert au BAC ?
Les isométries sont le **langage des transformations** : symétries, translations, rotations. Au BAC, on te demande de **reconnaître** une isométrie sur un schéma, de **justifier** qu’un quadrilatère est un parallélogramme par une symétrie centrale, de **trouver les points invariants** et de **composer** deux transformations. C’est aussi un excellent moyen de **démontrer** des configurations sans calcul : si deux figures sont isométriques, leurs longueurs et angles sont égaux. Les séries S1 et S3 travaillent le même chapitre.

:::

## Définition et propriétés

:::definition Isométrie
Une **isométrie** (ou transformation isométrique) du plan est une application qui **transforme chaque segment en un segment de même longueur** : elle conserve les distances entre deux points quelconques.

Pour toute paire de points $A$, $B$ et pour la transformation $T$ :
$$
A'B' = AB \qquad \text{avec } A' = T(A),\ B' = T(B).
$$

:::

:::formule Les propriétés d’une isométrie
Une isométrie du plan **conserve** :

| Grandeur conservée | Conséquence |
| --- | --- |
| les **longueurs** | $AB = A'B'$ |
| les **angles** | $\widehat{ABC} = \widehat{A'B'C'}$ |
| les **aires** | aire de $ABC$ = aire de $A'B'C'$ |
| l’**alignement** | trois points alignés restent alignés |
| le **parallélisme** | deux droites parallèles restent parallèles |

:::

:::formule Les trois familles d’isométries du plan
| Type | Transformation | Points invariants |
| --- | --- | --- |
| **Translation** | glissement d’un vecteur $\vec{v}$ | **aucun** (sauf si $\vec{v} = \vec{0}$) |
| **Symétrie orthogonale** | réflexion rapport à une droite | les points de **l’axe** |
| **Symétrie centrale** | demi-tour autour d’un point (rotation d’angle $\pi$) | le **centre** seul |
| **Rotation** | rotation d’angle $\alpha$ autour d’un point | le **centre** seul |

:::

:::remarque Orientation et isométries
- Les **isométries directes** (translations, rotations, donc aussi la symétrie centrale, rotation d’angle $\pi$) **conservent le sens** de parcours : un triangle parcouru $ABC$ reste parcouru dans le même sens.
- Les **isométries indirectes** (symétries orthogonales, symétries glissées) **changent le sens** : $ABC$ devient $ACB$.
- Toute isométrie du plan est une translation, une rotation, une symétrie orthogonale ou une symétrie glissée (symétrie orthogonale suivie d’une translation parallèle à son axe).

:::

:::exemple Reconnaître une isométrie
Dans un **parallélogramme** $ABCD$, le sommet $D$ est l’image de $B$ par la **symétrie centrale** de centre $O$, le point milieu de $[BD]$ (qui est aussi le milieu de $[AC]$). Les longueurs $AB = CD$ et l’égalité des angles opposés découlent de cette isométrie, qui conserve toutes les distances.

:::

:::methode Prouver que deux figures sont isométriques
1. **Décrire** la transformation qui envoie l’une sur l’autre (translation ? symétrie ? rotation ?).
2. **Justifier** : montrer que cette transformation est bien une isométrie (elle conserve les distances).
3. **Conclure** : les longueurs, angles et aires sont égaux.

:::

## Points invariants : le cœur de l’exercice

:::definition Point invariant
Un point $M$ est **invariant** par la transformation $T$ si $T(M) = M$ : il ne bouge pas. L’ensemble des points invariants est l’**ensemble des points fixes** de $T$.

:::

:::formule Points invariants selon la transformation
| Transformation | Points invariants |
| --- | --- |
| **Translation** de vecteur $\vec{v} \neq \vec{0}$ | **aucun** |
| **Symétrie orthogonale** d’axe $(\Delta)$ | tous les points de $(\Delta)$ |
| **Symétrie centrale** de centre $O$ | $O$ **seul** |
| **Rotation** de centre $O$ d’angle $\alpha \neq 2k\pi$ | $O$ **seul** |
| **Rotation** de centre $O$ d’angle $2k\pi$ | tous les points (c’est l’identité) |

:::

:::erreur Attention à ne pas confondre
- La **translation** n’a **aucun** point invariant (sauf $\vec{v} = \vec{0}$) : même l’origine bouge !
- La **symétrie orthogonale** a une **droite entière** de points fixes, pas un seul point.
- La **symétrie centrale** et la **rotation** n’ont qu’**un seul** point fixe : leur centre.

:::

:::exemple Trouver les points invariants d’une composition
Soit $T$ la symétrie orthogonale d’axe $(\Delta)$ suivie de la translation de vecteur $\vec{v} \neq \vec{0}$ **parallèle** à $(\Delta)$. Un point de $(\Delta)$ reste en place par la symétrie, puis la translation le déplace : il n’est pas invariant. Un point hors de $(\Delta)$ passe de l’autre côté de l’axe, et la translation, parallèle à l’axe, ne l’y ramène pas : il n’est pas invariant non plus. **Aucun point n’est invariant** : $T$ est une **symétrie glissée**.

:::

:::methode Calculer l’image d’un point
1. **Appliquer** les transformations **dans l’ordre** donné (attention : de droite à gauche dans la notation, ou mot à mot dans l’énoncé).
2. Pour une **translation** : $M' = M + \vec{v}$.
3. Pour une **symétrie d’axe** $(\Delta)$ : tracer la perpendiculaire, reporter la distance.
4. Pour une **rotation** : tourner le segment $[OM]$ de l’angle $\alpha$ autour de $O$.
5. **Vérifier** : $OM' = OM$ (les distances au centre sont conservées).

:::

## Composition de deux isométries

:::formule Le théorème de composition
La **composée** de deux isométries est une **isométrie** : si $T_1$ et $T_2$ sont des isométries, alors $T_2 \circ T_1$ l’est aussi.

:::

:::formule Tableau de composition des isométries
| $T_1$ \ $T_2$ | Translation | Rotation | Symétrie orthogonale |
| --- | --- | --- | --- |
| **Translation** | **Translation** | **Rotation** | **Symétrie orthogonale** ou **symétrie glissée** |
| **Rotation** | **Rotation** | **Rotation** ou **translation** | **Symétrie orthogonale** ou **symétrie glissée** |
| **Symétrie orthogonale** | **Symétrie orthogonale** ou **symétrie glissée** | **Symétrie orthogonale** ou **symétrie glissée** | **Translation** ou **rotation** |

:::

:::remarque Comment lire le tableau
- **Deux transformations directes** (translation + translation, ou rotation + rotation, ou translation + rotation) → toujours une transformation **directe** (translation ou rotation).
- **Une directe et une indirecte** (ou deux indirectes) → le résultat est **indirect** si le nombre d’indirectes est **impair**, **direct** s’il est **pair**.
- **Deux symétries orthogonales** composées : si les axes sont **parallèles**, on obtient une **translation** ; s’ils se **croisent**, on obtient une **rotation** (une **symétrie centrale** si les axes sont perpendiculaires).
- **Deux rotations** d’angles $\alpha$ et $\beta$ donnent une rotation d’angle $\alpha + \beta$, ou une **translation** si $\alpha + \beta$ est un multiple de $2\pi$.
- Une translation ou une rotation composée avec une symétrie orthogonale donne une **symétrie orthogonale** dans les cas particuliers (vecteur perpendiculaire à l’axe, centre sur l’axe), une **symétrie glissée** sinon.

:::

:::exemple Deux symétries successives
Soient $S_1$ la symétrie d’axe $(\Delta_1)$ et $S_2$ celle d’axe $(\Delta_2)$, avec $(\Delta_1) \parallel (\Delta_2)$ et $d\big((\Delta_1),(\Delta_2)\big) = 5$.
- $S_1 \circ S_2$ (ou $S_2 \circ S_1$) est une **translation** de vecteur de norme $2 \times 5 = 10$, **perpendiculaire** aux axes.
Si au contraire $(\Delta_1)$ et $(\Delta_2)$ se croisent en $O$ avec un angle $\alpha$ :
- $S_1 \circ S_2$ est une **rotation** de centre $O$ et d’angle $2\alpha$.

:::

:::methode Composer deux transformations : la méthode
1. **Reconnaître** chaque transformation et ses paramètres (vecteur, axe, centre, angle).
2. Appliquer le **tableau de composition** pour connaître la **nature** du résultat.
3. **Calculer** les paramètres du résultat :
   - deux axes parallèles à distance $d$ → translation de norme $2d$, direction perpendiculaire ;
   - deux axes croisés d’angle $\alpha$ → rotation d’angle $2\alpha$ autour du point d’intersection ;
   - translation puis rotation → rotation de **même centre** et **même angle**.
4. **Vérifier** sur un point de test (prendre un point simple et comparer).

:::

:::piege Attention à l’ordre de composition
En général, $T_2 \circ T_1 \neq T_1 \circ T_2$ : la composition n’est **pas commutative**. Deux symétries orthogonales à axes **parallèles** commutent bien (on obtient une translation dans les deux cas), mais le **vecteur de translation** change de sens selon l’ordre choisi ; et pour des transformations de types différents, l’ordre change tout.

:::

## Ce qu’il faut retenir

- Une **isométrie** conserve **longueurs, angles, aires, alignement et parallélisme**.
- Trois familles : **translation**, **rotation**, **symétrie** (orthogonale ou centrale).
- **Points invariants** : translation → **aucun** ; symétrie orthogonale → **l’axe** ; rotation et symétrie centrale → **le centre** seul.
- Une isométrie est **directe** (translation, rotation, symétrie centrale : sens conservé) ou **indirecte** (symétrie orthogonale, symétrie glissée : sens inversé).
- La **composée de deux isométries est une isométrie** ; son type se lit dans le tableau de composition.
- Deux axes **parallèles** → **translation** (norme $2d$) ; deux axes **croisés** d’angle $\alpha$ → **rotation** d’angle $2\alpha$.
- La composition **n’est pas commutative** : toujours préciser l’ordre.
