---
titre: "Quiz — Vecteurs dans l’espace"
demo: false
---

## Question

Quelles sont les coordonnées du vecteur $\overrightarrow{AB}$ avec $A(1\,;\,2\,;\,3)$ et $B(4\,;\,6\,;\,1)$ ?

- [ ] $(5\,;\,8\,;\,4)$
- [x] $(3\,;\,4\,;\,-2)$
- [ ] $(-3\,;\,-4\,;\,2)$
- [ ] $(3\,;\,-4\,;\,2)$

> $\overrightarrow{AB} = B - A = (4 - 1\,;\,6 - 2\,;\,1 - 3) = (3\,;\,4\,;\,-2)$. On retranche toujours le point de départ du point d'arrivée, coordonnée par coordonnée.

## Question

Que peut-on dire des points $A(1\,;\,2\,;\,3)$, $B(2\,;\,4\,;\,6)$ et $C(3\,;\,6\,;\,9)$ ?

- [ ] Ils sont les sommets d'un triangle rectangle
- [x] Ils sont alignés, car $\overrightarrow{AC} = 2\,\overrightarrow{AB}$
- [ ] Ils ne sont pas alignés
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
- [x] $3$
- [ ] $9$
- [ ] $\sqrt{3}$

> $\lVert\vec{w}\rVert = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = 3$. On additionne les **carrés** des trois coordonnées, puis on prend la racine.
