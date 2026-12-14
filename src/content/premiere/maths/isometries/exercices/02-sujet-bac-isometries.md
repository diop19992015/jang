---
titre: "Sujet type BAC — Isométries : reconnaissance et composition"
description: Sujet d’examen — isométries du plan, points invariants et composition.
difficulte: 3
type: bac
indices:
  - Identifie la transformation à partir de ses points invariants : aucun → translation (ou symétrie glissée), un → rotation ou symétrie centrale, une droite → symétrie orthogonale.
  - Écris toujours la formule de conservation des longueurs avant de conclure.
  - Pour composer, donne d’abord la nature du résultat, puis ses paramètres (2d ou 2α).
---

## Énoncé

**Partie A — Propriétés et reconnaissance (5 points)**

On donne le triangle $ABC$ d’images $A'$, $B'$, $C'$ par une transformation $T$ du plan : $A'B' = 6$, $B'C' = 8$, $A'C' = 10$, et $\widehat{A'B'C'} = 90°$.

1. Que peut-on dire de $\widehat{ABC}$ ? Justifier. (2 pts)
2. On suppose de plus que $A(1\,;\,2)$ et $A'(5\,;\,5)$. Si $T$ est une translation, quel est son vecteur ? Cette translation a-t-elle des points invariants ? (1,5 pt)
3. Si $T$ est une symétrie orthogonale, quels sont ses points invariants ? (1,5 pt)

**Partie B — Composition (5 points)**

4. Déterminer la nature de la composée d’une rotation et d’une symétrie orthogonale, et justifier par le sens de parcours. (2 pts)
5. Soient $(\Delta_1)$ et $(\Delta_2)$ deux droites parallèles à distance $d = 5$, et $S_1$, $S_2$ les symétries orthogonales correspondantes. Déterminer la nature et les paramètres de $S_1 \circ S_2$. (3 pts)

## Solution

**1. Comparaison des angles (2 pts).**

Une isométrie conserve les angles : puisque $T$ transforme $ABC$ en $A'B'C'$ en conservant toutes les longueurs (ici les trois côtés sont conservés : $6$, $8$, $10$), on a
$$
\widehat{ABC} = \widehat{A'B'C'} = 90°.
$$
Autre justification possible : par la **réciproque du théorème de Pythagore**, $6^2 + 8^2 = 36 + 64 = 100 = 10^2$ : le triangle $A'B'C'$ est rectangle en $B'$, donc $ABC$ l’est aussi en $B$ si $T$ est une isométrie.

**2. Vecteur de translation et points invariants (1,5 pt).**

Si $T$ est une translation, son vecteur est $\vec{v} = \overrightarrow{AA'} = (5 - 1\,;\,5 - 2) = \boxed{(4\,;\,3)}$. Comme $\vec{v} \neq \vec{0}$, cette translation **n’a aucun point invariant** : $T(M) = M + \vec{v} = M$ serait contradictoire. C’est d’ailleurs le moyen de reconnaître une translation : absence totale de points fixes.

**3. Points invariants d’une symétrie orthogonale (1,5 pt).**

Si $T$ est la symétrie orthogonale d’axe $(\Delta)$, ses points invariants sont **exactement les points de $(\Delta)$** : $T(M) = M \iff M \in (\Delta)$. L’axe est la perpendiculaire au milieu de $[AA']$, de $[BB']$ ou de $[CC']$ — ces trois droites sont confondues, ce qui vérifie la cohérence de l’hypothèse.

**4. Nature de $S \circ R$ (2 pts).**

$R$ (rotation) est **directe** : elle conserve le sens de parcours. $S$ (symétrie orthogonale) est **indirecte** : elle inverse le sens de parcours. La composée $S \circ R$ comporte **une seule** transformation indirecte : le nombre d’indirectes est **impair**, donc le résultat est **indirect** : c’est une **symétrie orthogonale** si le centre de $R$ est sur l’axe de $S$, une **symétrie glissée** sinon. Ce n’est en aucun cas une translation ni une rotation.

**5. Composition de deux axes parallèles (3 pts).**

$(\Delta_1) \parallel (\Delta_2)$ à distance $d = 5$ : d’après la règle de composition, $S_1 \circ S_2$ est une **translation** (deux symétries à axes parallèles). Sa norme vaut
$$
2d = 2 \times 5 = \boxed{10},
$$
et sa direction est **perpendiculaire** aux deux axes. Précisons le vecteur : si $S_2$ s’applique d’abord, un point de $(\Delta_1)$ est envoyé à distance $2 \times 5 = 10$ en direction perpendiculaire ; le vecteur est donc $\vec{w}$ de norme $10$, orthogonal aux axes (sens fixé par l’ordre : $\vec{w}$ pour $S_1 \circ S_2$, $-\vec{w}$ pour $S_2 \circ S_1$).

:::erreur Les erreurs qui coûtent des points
1. Conclure « $T$ est une translation » **sans examiner les points invariants**.
2. Oublier le facteur **2** : axes à distance $d$ → translation de norme $2d$.
3. Donner « tous les points du plan » comme points invariants d’une translation (c’est l’identité seulement).
4. Ne pas justifier le type (direct/indirect) lors d’une composition.
5. Écrire une conclusion sans **formule de conservation** ($AB = A'B'$ ou $\widehat{ABC} = \widehat{A'B'C'}$).
:::
