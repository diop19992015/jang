---
titre: "Quiz — Géométrie dans l’espace"
demo: false
---

## Question

Que vaut $\vec{u} \wedge \vec{v}$ si $\vec{u}$ et $\vec{v}$ sont colinéaires ?

- [x] Le vecteur nul $\vec{0}$
- [ ] Un vecteur de norme $\|\vec{u}\| \|\vec{v}\|$
- [ ] Un vecteur orthogonal à $\vec{u}$ de norme 1
- [ ] Cela dépend de l'angle entre $\vec{u}$ et $\vec{v}$

> Le produit vectoriel est nul si et seulement si les deux vecteurs sont colinéaires (sinon $\sin \theta \neq 0$ et le produit a pour norme $\|\vec{u}\|\|\vec{v}\||\sin\theta|$).

## Question

Quelle est la norme du produit vectoriel $\vec{u} \wedge \vec{v}$ ?

- [x] $\|\vec{u}\| \|\vec{v}\| |\sin \theta|$
- [ ] $\|\vec{u}\| \|\vec{v}\| \cos \theta$
- [ ] $\|\vec{u}\| + \|\vec{v}\|$
- [ ] $\|\vec{u}\| \|\vec{v}\|$

> La norme de $\vec{u} \wedge \vec{v}$ vaut $\|\vec{u}\|\|\vec{v}\||\sin\theta|$ : c'est l'aire du parallélogramme construit sur $\vec{u}$ et $\vec{v}$. Le produit scalaire, lui, utilise le cosinus.

## Question

Que signifie $[\vec{AB}, \vec{AC}, \vec{AD}] = 0$ ?

- [ ] Le tétraèdre $ABCD$ a un volume nul
- [ ] Les vecteurs sont deux à deux orthogonaux
- [x] Les points $A$, $B$, $C$, $D$ sont coplanaires
- [ ] $ABCD$ est un rectangle

> Le produit mixte vaut le volume signé du parallélépipède ; il est nul si et seulement si les trois vecteurs sont coplanaires, c'est-à-dire si les quatre points appartiennent à un même plan (cas limites : alignements inclus).

## Question

Deux symétries orthogonales de plans **parallèles** composées donnent :

- [x] Une translation
- [ ] Une rotation
- [ ] Une symétrie centrale
- [ ] Une homothétie

> La composition de deux symétries de plans parallèles est une translation de vecteur perpendiculaire aux plans, de norme le double de la distance entre eux. Ce n'est une rotation que si les plans sont sécants (axe = intersection).

## Question

Dans un repère orthonormé direct, que vaut $\vec{i} \wedge \vec{j}$ ?

- [ ] $\vec{0}$
- [x] $\vec{k}$
- [ ] $-\vec{k}$
- [ ] $\vec{i}$

> C'est la définition d'un repère direct.

## Question

Que vaut $\vec{u} \wedge \vec{v}$ pour $\vec{u}(1\,;\,2\,;\,0)$ et $\vec{v}(0\,;\,1\,;\,3)$ ?

- [ ] $(6\,;\,3\,;\,1)$
- [x] $(6\,;\,-3\,;\,1)$
- [ ] $(0\,;\,2\,;\,0)$
- [ ] $(-6\,;\,3\,;\,-1)$

> $(2 \times 3 - 0 \times 1\,;\,0 \times 0 - 1 \times 3\,;\,1 \times 1 - 2 \times 0)$.

## Question

Avec $\overrightarrow{AB}(2\,;\,0\,;\,0)$ et $\overrightarrow{AC}(0\,;\,3\,;\,0)$, quelle est l'aire du triangle $ABC$ ?

- [ ] $6$
- [x] $3$
- [ ] $5$
- [ ] $1{,}5$

> $\dfrac{1}{2}\|\overrightarrow{AB} \wedge \overrightarrow{AC}\| = \dfrac{1}{2} \times 6$.

## Question

Quelle est une équation du plan passant par $A(1\,;\,2\,;\,3)$ et de vecteur normal $\vec{n}(1\,;\,1\,;\,1)$ ?

- [ ] $x + y + z = 0$
- [x] $x + y + z - 6 = 0$
- [ ] $x + 2y + 3z = 0$
- [ ] $x + y + z + 6 = 0$

> $1(x - 1) + 1(y - 2) + 1(z - 3) = 0$.

## Question

Quelle est la distance de l'origine au plan $x + y + z - 6 = 0$ ?

- [ ] $6$
- [x] $2\sqrt{3}$
- [ ] $\sqrt{6}$
- [ ] $3$

> $d = \dfrac{|0 + 0 + 0 - 6|}{\sqrt{1 + 1 + 1}} = \dfrac{6}{\sqrt{3}}$.

## Question

Quel est le volume du tétraèdre $ABCD$ avec $\overrightarrow{AB}(1\,;\,0\,;\,0)$, $\overrightarrow{AC}(0\,;\,1\,;\,0)$ et $\overrightarrow{AD}(0\,;\,0\,;\,1)$ ?

- [ ] $1$
- [x] $\dfrac{1}{6}$
- [ ] $\dfrac{1}{3}$
- [ ] $\dfrac{1}{2}$

> Le produit mixte vaut $1$, et $V = \dfrac{1}{6}|[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}]|$.

## Question

Quelle est une représentation paramétrique de la droite passant par $A(1\,;\,0\,;\,2)$ et dirigée par $\vec{u}(2\,;\,1\,;\,-1)$ ?

- [ ] $x = 2 + t$, $y = 1$, $z = -1 + 2t$
- [x] $x = 1 + 2t$, $y = t$, $z = 2 - t$, avec $t \in \mathbb{R}$
- [ ] $x = 1 + t$, $y = 2t$, $z = 2 + t$
- [ ] $x = 2t$, $y = t$, $z = -t$

> $M = A + t\,\vec{u}$.

## Question

Quelle est l'équation de la sphère de centre $\Omega(1\,;\,2\,;\,3)$ et de rayon $2$ ?

- [ ] $(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 2$
- [x] $(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 4$
- [ ] $(x + 1)^2 + (y + 2)^2 + (z + 3)^2 = 4$
- [ ] $x^2 + y^2 + z^2 = 4$

> $\Omega M^2 = R^2$.

## Question

Une droite de vecteur directeur $\vec{u}$ est parallèle à un plan de vecteur normal $\vec{n}$ si et seulement si…

- [ ] $\vec{u} \wedge \vec{n} = \vec{0}$
- [x] $\vec{u} \cdot \vec{n} = 0$
- [ ] $\vec{u} = \vec{n}$
- [ ] $\|\vec{u}\| = \|\vec{n}\|$

> $\vec{u}$ est alors orthogonal au vecteur normal.

## Question

À quelle condition deux plans de vecteurs normaux $\vec{n}$ et $\vec{n}'$ sont-ils perpendiculaires ?

- [ ] $\vec{n} \wedge \vec{n}' = \vec{0}$
- [x] $\vec{n} \cdot \vec{n}' = 0$
- [ ] $\vec{n} = 2\vec{n}'$
- [ ] Toujours

> Si les vecteurs normaux sont colinéaires, les plans sont parallèles.

## Question

Que vaut $\vec{v} \wedge \vec{u}$ en fonction de $\vec{u} \wedge \vec{v}$ ?

- [ ] $\vec{u} \wedge \vec{v}$
- [x] $-\,\vec{u} \wedge \vec{v}$
- [ ] $\vec{0}$
- [ ] $2\,\vec{u} \wedge \vec{v}$

> Le produit vectoriel est anticommutatif.

## Question

Par quel facteur une homothétie de rapport $2$ multiplie-t-elle les volumes ?

- [ ] $2$
- [ ] $4$
- [x] $8$
- [ ] $6$

> Les longueurs sont multipliées par $2$, les volumes par $2^3$.

## Question

Dans l'espace, quelle est la nature de la symétrie centrale de centre $O$ ?

- [ ] Une rotation d'angle $\pi$
- [x] Une isométrie indirecte
- [ ] Une translation
- [ ] Une homothétie de rapport $2$

> Dans le plan, la symétrie centrale est une rotation d'angle $\pi$ ; dans l'espace, elle change l'orientation (c'est l'homothétie de rapport $-1$) : ce n'est pas une rotation.

## Question

La droite $\mathcal{D}$ passe par $A(0\,;\,0\,;\,0)$ et est dirigée par $\vec{u}(0\,;\,0\,;\,1)$. Quelle est la distance du point $M(3\,;\,4\,;\,7)$ à $\mathcal{D}$ ?

- [ ] $7$
- [x] $5$
- [ ] $\sqrt{74}$
- [ ] $3$

> $\overrightarrow{AM} \wedge \vec{u} = (4\,;\,-3\,;\,0)$, de norme $5$, et $\|\vec{u}\| = 1$. C'est la distance de $M$ à l'axe $(Oz)$ : $\sqrt{3^2 + 4^2}$.

## Question

Une sphère de rayon $5$ et un plan situé à la distance $3$ de son centre se coupent selon…

- [ ] un point
- [ ] rien
- [x] un cercle de rayon $4$
- [ ] un cercle de rayon $5$

> $d = 3 < R = 5$ : l'intersection est un cercle de rayon $\sqrt{25 - 9} = 4$.

## Question

Quelle est l'aire du triangle $ABC$ si $\overrightarrow{AB} \wedge \overrightarrow{AC} = (2\,;\,-1\,;\,2)$ ?

- [ ] $3$
- [x] $\dfrac{3}{2}$
- [ ] $\dfrac{9}{2}$
- [ ] $9$

> $\|(2\,;\,-1\,;\,2)\| = \sqrt{4 + 1 + 4} = 3$, et l'aire du triangle est la moitié : $\dfrac32$.
