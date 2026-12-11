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

:::remarque À quoi ça sert au BAC ?
La géométrie dans l’espace est une spécialité des séries S : le BAC y consacre souvent un exercice entier (parallélisme, perpendicularité, projections). Savoir lire une perspective cavalière et maîtriser les critères de positions relatives permet de gagner des points méthodiques, même quand la figure est complexe.
:::

## Perspective cavalière

:::definition Perspective cavalière
C’est le dessin en 3D sur le plan : on représente les trois axes $(Ox)$, $(Oy)$, $(Oz)$ avec :

- $(Ox)$ horizontal ;
- $(Oz)$ vertical ;
- $(Oy)$ un axe oblique à 45° (ou 30°), qui « s’enfonce » dans le plan.
:::

:::formule Règles de la perspective
- Les longueurs portées par $(Ox)$ et $(Oz)$ se mesurent **telles quelles** (en gardant l’échelle).
- Les longueurs portées par $(Oy)$ se mesurent en réduisant d’environ **la moitié** (c’est une convention de dessin).
- Les segments parallèles dans l’espace restent parallèles sur le dessin.
- Les points d’une même droite verticale ont la même abscisse.
:::

:::methode Lire une perspective
1. Repérer les axes et le repère.
2. Identifier les points par leurs coordonnées.
3. Ne pas se fier aux angles « tels qu’ils paraissent » : un angle droit dans l’espace peut paraître aigu ou obtus sur le dessin.
:::

:::erreur Attention
Sur une perspective, on ne peut pas mesurer un angle avec un rapporteur ni déduire une perpendicularité « à l’œil ». Les propriétés perdues sur le dessin doivent être démontrées par des critères (parallélisme, orthogonalité).
:::

## Positions relatives de droites

:::formule Positions relatives de deux droites dans l’espace
Deux droites peuvent être :
- **sécantes** : elles se coupent en un point ;
- **parallèles** : même direction, pas de point commun ;
- **strictement parallèles** (coïncidentes) : mêmes points ;
- **non coplanaires** (gauches) : même direction différente, aucun point commun.
:::

:::methode Démontrer le parallélisme de deux droites
1. Trouver deux vecteurs directeurs $\vec{u}$ et $\vec{v}$.
2. Montrer que $\vec{u}=k\vec{v}$ (proportionnalité).
3. Vérifier que les droites ne sont pas confondues (un point d’une droite n’appartient pas à l’autre).
:::

:::remarque Vecteurs directeurs
Une droite est parallèle à un plan si elle ne rencontre jamais ce plan : il suffit de la rendre parallèle à une droite du plan.
:::

## Droites et plans

:::formule Positions relatives d’une droite et d’un plan
- La droite est **contenue** dans le plan ;
- La droite est **sécante** au plan (un point) ;
- La droite est **parallèle** au plan (aucun point).
:::

:::formule Positions relatives de deux plans
Deux plans peuvent être :
- **sécants** : leur intersection est une droite ;
- **parallèles** : aucun point commun ;
- **confondus**.
:::

:::methode Construire une droite d’intersection
L’intersection de deux plans est une droite : il suffit de trouver **deux points** appartenant aux deux plans, puis de tracer la droite passant par ces deux points.
:::

:::exemple
Le plan $(PQR)$ coupe le plan $(ABC)$ : on cherche deux points communs (par exemple un sommet commun à deux faces), puis on relie.
:::

:::piege Erreur fréquente
Deux droites non coplanaires ne sont **jamais** parallèles : elles n’ont même pas le même plan. Si le dessin les laisse croiser sans point commun, ce sont des droites gauches.
:::

## Orthogonalité dans l’espace

:::formule Droite perpendiculaire à un plan
Une droite $D$ est **perpendiculaire** à un plan $(P)$ si elle est perpendiculaire à **toutes** les droites du plan passant par le point d’intersection.

Conséquences :
- $D$ est perpendiculaire à toutes les droites de $(P)$ qu’elle rencontre ;
- $D$ ne peut pas être contenue dans $(P)$.
:::

:::formule Plan perpendiculaire à une droite
Si deux droites du plan $(P)$ passant par un point $M$ sont perpendiculaires à $D$, alors $(P)$ est perpendiculaire à $D$ (c’est le critère de construction).
:::

:::methode Démontrer qu’une droite est perpendiculaire à un plan
1. Montrer qu’elle est perpendiculaire à deux droites **concourantes** du plan.
2. Ces deux droites doivent se rencontrer (même point).
3. Conclure : $D\perp(P)$.
:::

:::formule Relation avec le produit scalaire
En coordonnées, si $\vec{u}$ est un vecteur directeur de la droite et $\vec{v}$, $\vec{w}$ deux vecteurs directeurs de deux droites concourantes du plan :

$$
\vec{u}\cdot\vec{v}=0 \quad \text{et} \quad \vec{u}\cdot\vec{w}=0 \implies D\perp(P)
$$
:::

:::remarque Droite parallèle à un plan
Si $\vec{u}$ est directeur de la droite et $\vec{n}$ est un **vecteur normal** du plan, la droite est parallèle au plan (ou contenue) si et seulement si $\vec{u}\cdot\vec{n}=0$.
:::

:::erreur Attention
Être perpendiculaire à **une seule** droite du plan ne suffit pas : il faut deux droites concourantes. C’est le point sur lequel le correcteur est le plus exigeant.
:::

## Vocabulaire du chapitre

- **Perspective cavalière** : représentation dessinée de l’espace.
- **Droites gauches** : droites non coplanaires.
- **Plan sécant** : intersection = droite.
- **Vecteur normal** : vecteur perpendiculaire à un plan.
- **Projection orthogonale** : image d’un point par une perpendiculaire au plan.
- **Perpendicularité droite/plan** : droite perpendiculaire à deux droites concourantes du plan.

## Ce qu’il faut retenir

- En perspective : les axes $(Ox)$ et $(Oz)$ se mesurent, $(Oy)$ est réduit ; on ne lit pas les angles à l’œil.
- Deux droites : sécantes, parallèles ou gauches.
- Une droite parallèle à un plan = parallèle à une droite du plan.
- Intersection de deux plans = droite passant par deux points communs.
- $D\perp(P)$ si $D$ est perpendiculaire à deux droites concourantes de $(P)$.
- En coordonnées : $\vec{u}\cdot\vec{v}=0$ et $\vec{u}\cdot\vec{w}=0$.
