## Définition et propriétés

:::formule Définition d’une isométrie
Une **isométrie** du plan est une transformation qui conserve les distances :
$$
A'B' = AB
\qquad \text{où } A' = T(A),\ B' = T(B).
$$
:::

:::formule Tableau des grandeurs conservées
| Grandeur | Conservée ? | Remarque |
| --- | --- | --- |
| Longueurs | **oui** | définition même de l’isométrie |
| Angles | **oui** | conséquence des longueurs (Al-Kashi) |
| Aires | **oui** | conséquence des angles et longueurs |
| Alignement | **oui** | les distances sont conservées |
| Parallélisme | **oui** | conséquence de la conservation des angles |
| Ordre de parcours | **directe** : oui / **indirecte** : non | orientation |

:::

:::formule Les quatre isométries élémentaires du plan
| Transformation | Données | Type |
| --- | --- | --- |
| **Translation** | vecteur $\vec{v}$ | directe |
| **Rotation** | centre $O$, angle $\alpha$ | directe |
| **Symétrie orthogonale** | axe $(\Delta)$ | indirecte |
| **Symétrie centrale** | centre $O$ | directe (rotation d’angle $\pi$) |

:::

:::remarque La symétrie centrale est une rotation
La **symétrie centrale** de centre $O$ est la **rotation** de centre $O$ d’angle $\pi$ ($180°$) : $M'$ est tel que $O$ est le milieu de $[MM']$. On peut donc la traiter comme un cas particulier de rotation.

:::

## Points invariants

:::formule Tableau des points invariants
| Transformation | Points invariants |
| --- | --- |
| Translation de vecteur $\vec{v} \neq \vec{0}$ | **aucun** |
| Translation de vecteur $\vec{0}$ (identité) | **tous** |
| Symétrie orthogonale d’axe $(\Delta)$ | tous les points de $(\Delta)$ |
| Symétrie centrale de centre $O$ | $O$ **seul** |
| Rotation de centre $O$, d’angle $\alpha \neq 2k\pi$ | $O$ **seul** |
| Rotation d’angle $2k\pi$ (identité) | **tous** |

:::

:::remarque Méthode pour trouver les points invariants
1. Écrire la condition $T(M) = M$.
2. Pour une translation : $M + \vec{v} = M \iff \vec{v} = \vec{0}$ → aucun point si $\vec{v} \neq \vec{0}$.
3. Pour une symétrie d’axe : $M$ est sur $(\Delta)$.
4. Pour une rotation : $M = O$ (un point distinct de $O$ tourne forcément).

:::

## Composition de deux isométries

:::formule Théorème
La composée de deux isométries est une **isométrie**.
:::

:::formule Tableau de composition
| $T_1$ \ $T_2$ | **Translation** | **Rotation** | **Symétrie orthogonale** |
| --- | --- | --- | --- |
| **Translation** | Translation | Rotation | Symétrie orthogonale ou symétrie glissée |
| **Rotation** | Rotation | Rotation ou translation | Symétrie orthogonale ou symétrie glissée |
| **Symétrie orthogonale** | Symétrie orthogonale ou symétrie glissée | Symétrie orthogonale ou symétrie glissée | Translation **ou** rotation |

:::

:::formule Règles de calcul des paramètres
- **2 axes parallèles**, distance $d$ → **translation** de norme $\boxed{2d}$, direction **perpendiculaire** aux axes.
- **2 axes croisés** d’angle $\alpha$ → **rotation** de centre le point d’intersection, d’angle $\boxed{2\alpha}$.
- **Translation** $\vec{v}$ puis **rotation** (ou inversement) → **rotation** de même angle (son centre change en général).
- **Deux axes perpendiculaires** → **symétrie centrale** de centre le point d’intersection (rotation d’angle $\pi$).
- **Deux translations** de $\vec{v}_1$ puis $\vec{v}_2$ → translation de $\vec{v}_1 + \vec{v}_2$.

:::

:::remarque Direct / indirect : le calcul du signe
- Composition de **0 ou 2** isométries **indirectes** → résultat **direct** (translation ou rotation).
- Composition de **1 ou 3** isométries **indirectes** → résultat **indirect** (symétrie orthogonale ou symétrie glissée).
On compte simplement le nombre de symétries orthogonales (la symétrie centrale, rotation d’angle $\pi$, est directe).

:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le facteur **2** : axes à distance $d$ → translation de norme $2d$.
2. Inverser l’ordre de composition : $T_2 \circ T_1$ signifie qu’on applique **$T_1$ d’abord**.
3. Donner un point invariant à une **translation**.
4. Confondre **symétrie orthogonale** (axe, infinité de points fixes) et **symétrie centrale** (un seul point fixe).
5. Conclure au type de transformation **sans justifier** par le tableau de composition.
:::
