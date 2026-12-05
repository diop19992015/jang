## Perspective cavalière

:::formule Règles de lecture
| Axe | Représentation | Mesure |
| --- | --- | --- |
| $(Ox)$ | horizontal | telle quelle |
| $(Oz)$ | vertical | telle quelle |
| $(Oy)$ | oblique (45°) | réduite d’environ la moitié |

Parallélismes conservés ; angles et longueurs obliques **non** fidèles.
:::

:::remarque Interdiction
Ne jamais conclure d’une perpendicularité ou d’une égalité d’angles « au crayon » : sur une perspective, un angle droit peut paraître aigu.
:::

## Positions relatives

:::formule Deux droites
| Situation | Critère |
| --- | --- |
| Sécantes | un point commun, vecteurs non proportionnels |
| Parallèles | vecteurs proportionnels, aucun point commun |
| Gauches | vecteurs non proportionnels, aucun point commun (non coplanaires) |
:::

:::formule Droite et plan
- Contenue : la droite est réduite à des points du plan.
- Sécante : un seul point commun.
- Parallèle : aucun point commun $\iff$ la droite est parallèle à une droite du plan (sans être contenue).
:::

:::formule Deux plans
- Sécants : intersection = une **droite** (2 points communs suffisent).
- Parallèles : aucun point commun.
- Confondus : mêmes points.
:::

:::remarque Intersection
Pour construire $(P)\cap(Q)$ : trouver deux points appartenant aux deux plans, tracer la droite passant par ces deux points.
:::

## Orthogonalité dans l’espace

:::formule Droite perpendiculaire à un plan
$$
D\perp(P) \iff D \perp D_1 \text{ et } D \perp D_2, \quad D_1, D_2 \subset (P), \ D_1 \cap D_2 \neq \varnothing
$$

**Deux droites concourantes** du plan sont nécessaires.
:::

:::formule Plan perpendiculaire à une droite
Si $(P)$ contient deux droites concourantes perpendiculaires à $D$, alors $(P)\perp D$.
:::

:::formule En coordonnées
| Problème | Condition |
| --- | --- |
| $D\perp(P)$ | $\vec{u}\cdot\vec{v}=0$ et $\vec{u}\cdot\vec{w}=0$ |
| $D\parallel(P)$ | $\vec{u}\cdot\vec{n}=0$ |
| $(P)\parallel(Q)$ | $\vec{n_1}$ et $\vec{n_2}$ proportionnels |
| $(P)\perp(Q)$ | $\vec{n_1}\cdot\vec{n_2}=0$ |
:::

:::remarque Vecteur normal
Un vecteur $\vec{n}=(a\,;b\,;c)$ est normal au plan d’équation $ax+by+cz+d=0$. Le produit scalaire avec un vecteur du plan est nul.
:::

## Récapitulatif des démonstrations

1. **Parallélisme de droites** : vecteurs proportionnels + un point hors de l’autre droite.
2. **Droite parallèle à un plan** : parallèle à une droite du plan, non contenue.
3. **Intersection de plans** : deux points communs.
4. **Perpendicularité droite/plan** : deux droites concourantes du plan.
5. **Preuve dans un cube/pavé** : les arêtes issues d’un sommet sont concourantes et perpendiculaires deux à deux.
