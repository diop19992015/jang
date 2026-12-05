## Distance d’un point à une droite

:::formule Formule cartésienne
Pour $(D): ax+by+c=0$ et $M(x_M\,;\,y_M)$ :
$$
\boxed{d\big(M\,;(D)\big) = \frac{|a x_M + b y_M + c|}{\sqrt{a^2+b^2}}}
$$
:::

:::formule Formule vectorielle
Avec $A \in (D)$, $\vec{n}$ vecteur normal non nul :
$$
d\big(M\,;(D)\big) = \frac{|\vec{AM}\cdot\vec{n}|}{\|\vec{n}\|}
$$
:::

:::remarque Comment trouver $a$, $b$, $c$
- Droite donnée par équation : tout ramener à $ax+by+c=0$.
- Droite passant par $A(x_A\,;\,y_A)$ avec vecteur directeur $\vec{d}(u\,;\,v)$ : équation $v(x-x_A)-u(y-y_A)=0$, car $\vec{n}(v\,;\,-u)$.
- Droite parallèle à $ax+by+c=0$ : $ax+by+c'=0$.
:::

## Vecteurs et orthogonalité

:::formule Produit scalaire
$$
\vec{u}\cdot\vec{v} = x_u x_v + y_u y_v = \|\vec{u}\|\,\|\vec{v}\|\cos\theta
$$
:::

:::formule Critères
$$
\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v}=0 \qquad \vec{u} \parallel \vec{v} \iff x_u y_v - x_v y_u = 0
$$
:::

| Droite $ax+by+c=0$ | Vecteur associé | Rôle |
| --- | --- | --- |
| $\vec{n}(a\,;\,b)$ | normal | perpendiculaire à la droite |
| $\vec{d}(-b\,;\,a)$ | directeur | parallèle à la droite |

:::formule Longueur d’un vecteur et distance entre deux points
$$
\|\vec{AB}\| = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}
$$
:::

## Lignes de niveau

:::formule Définition
$$
\mathcal{C}_k = \big\{(x\,;\,y) \ : \ f(x\,;\,y) = k\big\}
$$
:::

| Fonction $f(x\,;\,y)$ | Équation de la ligne de niveau | Courbe |
| --- | --- | --- |
| $x^2+y^2$ | $x^2+y^2=k$ | cercle de centre $O$, rayon $\sqrt{k}$ ($k>0$) |
| $xy$ | $xy=k$ | hyperbole aux axes asymptotes ($k\neq 0$) |
| $ax+by$ | $ax+by=k$ | droite parallèle à $ax+by=0$ |
| $a x + b y + c$ (affine) | $ax+by+c=k$ | droite |
| $d\big(P\,;(D)\big)$ | $d=k$ | deux droites parallèles à $(D)$ |

:::remarque Optimisation par lignes de niveau
Problème type : maximiser $f(x\,;\,y)$ sous une contrainte $g(x\,;\,y)=0$.
1. tracer la ligne de niveau $f=k$ pour plusieurs $k$ ;
2. augmenter $k$ jusqu’au contact (tangence) avec la courbe de contrainte ;
3. le point de tangence donne l’extremum, souvent un point remarquable (symétrie : $x=y$).
:::

:::piege Pièges classiques
- $k$ doit être atteignable : sinon l’ensemble est vide.
- Une distance est toujours $\geq 0$ : garder la valeur absolue.
- Ne pas diviser par $0$ : vérifier que $(a\,;\,b)\neq(0\,;\,0)$.
:::
