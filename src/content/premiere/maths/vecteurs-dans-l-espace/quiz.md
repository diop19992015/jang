---
titre: "Quiz — Vecteurs dans l’espace"
demo: false
---

## Question

Quelles sont les coordonnées du vecteur $\overrightarrow{AB}$ avec $A(1\,;\,2\,;\,3)$ et $B(4\,;\,6\,;\,1)$ ?

- [ ] $(5\,;\,8\,;\,4)$
- [ ] $(-3\,;\,-4\,;\,2)$
- [ ] $(3\,;\,-4\,;\,2)$
- [x] $(3\,;\,4\,;\,-2)$

> $\overrightarrow{AB} = B - A = (4 - 1\,;\,6 - 2\,;\,1 - 3) = (3\,;\,4\,;\,-2)$. On retranche toujours le point de départ du point d'arrivée, coordonnée par coordonnée.

## Question

Que peut-on dire des points $A(1\,;\,2\,;\,3)$, $B(2\,;\,4\,;\,6)$ et $C(3\,;\,6\,;\,9)$ ?

- [ ] Ils sont les sommets d'un triangle rectangle
- [ ] Ils ne sont pas alignés
- [x] Ils sont alignés, car $\overrightarrow{AC} = 2\,\overrightarrow{AB}$
- [ ] Rien ne peut être conclu sans calculer les longueurs

> $\overrightarrow{AB} = (1\,;\,2\,;\,3)$ et $\overrightarrow{AC} = (2\,;\,4\,;\,6) = 2\,\overrightarrow{AB}$ : les vecteurs ont la même origine $A$ et sont colinéaires, donc les trois points sont alignés.

## Question

Laquelle des familles suivantes est une base de l'espace ?

- [ ] $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ avec $\vec{u}(1\,;\,0\,;\,0)$, $\vec{v}(2\,;\,0\,;\,0)$, $\vec{w}(0\,;\,1\,;\,0)$
- [ ] $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ avec $\vec{u}(1\,;\,0\,;\,0)$, $\vec{v}(0\,;\,1\,;\,0)$, $\vec{w}(1\,;\,1\,;\,0)$
- [x] $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ avec $\vec{u}(1\,;\,0\,;\,0)$, $\vec{v}(0\,;\,1\,;\,0)$, $\vec{w}(1\,;\,1\,;\,1)$
- [ ] $(\overrightarrow{AB}\,;\,\overrightarrow{AC}\,;\,\overrightarrow{AD})$ où $A$, $B$, $C$, $D$ sont alignés

> Une base de l'espace exige trois vecteurs **non coplanaires**. Dans la troisième famille, une combinaison $\alpha\vec{u} + \beta\vec{v}$ a toujours la coordonnée $z$ nulle, alors que $\vec{w}$ a $z = 1$ : $\vec{w}$ n'appartient pas au plan $(O\vec{u}\vec{v})$, la famille est bien une base. Les autres ont deux vecteurs colinéaires ou coplanaires.

## Question

Quelle est la longueur du vecteur $\vec{w}(2\,;\,-1\,;\,2)$ dans un repère orthonormé ?

- [ ] $5$
- [ ] $9$
- [ ] $\sqrt{3}$
- [x] $3$

> $\lVert\vec{w}\rVert = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3$. On additionne les **carrés** des trois coordonnées, puis on prend la racine.

## Question

Quel est le milieu de $[AB]$ avec $A(2\,;\,0\,;\,4)$ et $B(0\,;\,6\,;\,-2)$ ?

- [ ] $(2\,;\,6\,;\,2)$
- [x] $(1\,;\,3\,;\,1)$
- [ ] $(1\,;\,3\,;\,3)$
- [ ] $(-1\,;\,3\,;\,-3)$

> Moyenne de chaque coordonnée.

## Question

Les vecteurs $\vec{u}(1\,;\,-2\,;\,3)$ et $\vec{v}(-2\,;\,4\,;\,-6)$ sont-ils colinéaires ?

- [ ] Non
- [x] Oui, car $\vec{v} = -2\,\vec{u}$
- [ ] Oui, car $\vec{v} = 2\,\vec{u}$
- [ ] On ne peut pas savoir

> Les trois coordonnées sont dans le même rapport.

## Question

Les vecteurs $\vec{u}(2\,;\,1\,;\,0)$ et $\vec{v}(4\,;\,2\,;\,1)$ sont-ils colinéaires ?

- [ ] Oui, car $\vec{v} = 2\,\vec{u}$
- [x] Non, car la troisième coordonnée ne suit pas le rapport $2$
- [ ] Oui, car ils ont deux coordonnées proportionnelles
- [ ] On ne peut pas savoir

> Il faut vérifier toutes les coordonnées.

## Question

Pour quelle valeur de $\lambda$ les vecteurs $\vec{u}(2\,;\,\lambda\,;\,4)$ et $\vec{v}(1\,;\,3\,;\,2)$ sont-ils colinéaires ?

- [ ] $\lambda = 3$
- [x] $\lambda = 6$
- [ ] $\lambda = \dfrac{3}{2}$
- [ ] $\lambda = 2$

> $\vec{u} = 2\,\vec{v}$ impose $\lambda = 2 \times 3$.

## Question

$A(0\,;\,1\,;\,2)$ et $B(3\,;\,1\,;\,-1)$. Quelles sont les coordonnées de $\overrightarrow{AB}$ ?

- [ ] $(3\,;\,2\,;\,1)$
- [x] $(3\,;\,0\,;\,-3)$
- [ ] $(-3\,;\,0\,;\,3)$
- [ ] $(3\,;\,1\,;\,-3)$

> $(x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$.

## Question

Avec les mêmes points, que vaut la longueur $AB$ dans un repère orthonormé ?

- [ ] $6$
- [x] $3\sqrt{2}$
- [ ] $18$
- [ ] $3$

> $\sqrt{9 + 0 + 9} = \sqrt{18}$.

## Question

Les vecteurs $\vec{u}(1\,;\,0\,;\,0)$, $\vec{v}(0\,;\,1\,;\,0)$ et $\vec{w}(2\,;\,3\,;\,0)$ sont-ils coplanaires ?

- [ ] Non, ils forment une base
- [x] Oui, car $\vec{w} = 2\,\vec{u} + 3\,\vec{v}$
- [ ] Non, car ils ne sont pas colinéaires
- [ ] On ne peut pas savoir

> Les trois vecteurs ont une troisième coordonnée nulle.

## Question

Quelle est la décomposition de $\vec{w}(2\,;\,3\,;\,5)$ dans la base $(\vec{i}\,;\,\vec{j}\,;\,\vec{k})$ ?

- [ ] $5\vec{i} + 3\vec{j} + 2\vec{k}$
- [x] $2\vec{i} + 3\vec{j} + 5\vec{k}$
- [ ] $\vec{i} + \vec{j} + \vec{k}$
- [ ] $10\,\vec{i}$

> Les coordonnées sont les coefficients de la décomposition.

## Question

Le point $D$ vérifie $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$. Quelle figure forment $A$, $B$, $D$, $C$ ?

- [ ] Un triangle
- [x] Un parallélogramme $ABDC$
- [ ] Un tétraèdre
- [ ] Un carré forcément

> Règle du parallélogramme.

## Question

Que vaut $\vec{u} + \vec{v}$ pour $\vec{u}(1\,;\,2\,;\,3)$ et $\vec{v}(-1\,;\,0\,;\,2)$ ?

- [ ] $(2\,;\,2\,;\,1)$
- [x] $(0\,;\,2\,;\,5)$
- [ ] $(0\,;\,2\,;\,6)$
- [ ] $(-1\,;\,0\,;\,6)$

> On additionne coordonnée par coordonnée.

## Question

Que vaut $3\,\vec{u}$ pour $\vec{u}(1\,;\,-1\,;\,2)$ ?

- [ ] $(3\,;\,-1\,;\,2)$
- [x] $(3\,;\,-3\,;\,6)$
- [ ] $(4\,;\,2\,;\,5)$
- [ ] $(3\,;\,3\,;\,6)$

> Chaque coordonnée est multipliée par $3$.

## Question

Deux vecteurs de l'espace sont-ils toujours coplanaires ?

- [ ] Non, jamais
- [x] Oui, toujours
- [ ] Seulement s'ils sont colinéaires
- [ ] Seulement s'ils sont orthogonaux

> Deux vecteurs ont toujours des représentants dans un même plan ; c'est avec trois vecteurs que la question se pose.
