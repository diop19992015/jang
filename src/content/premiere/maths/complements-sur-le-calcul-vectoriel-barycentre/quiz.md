---
titre: Quiz — Compléments sur le calcul vectoriel : barycentre
demo: false
---

## Question

Soient $A(1\,;\,2)$, $B(4\,;\,8)$ et $C(0\,;\,0)$. Quel est le barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ ?

- [ ] $(5\,;\,10)$
- [ ] $(2\,;\,5)$
- [x] $\left(\dfrac{5}{3}\,;\,\dfrac{10}{3}\right)$
- [ ] $(1\,;\,2)$

> Les poids sont égaux à $1$, somme $3$ : c’est le centre de gravité $\left(\dfrac{1+4+0}{3}\,;\,\dfrac{2+8+0}{3}\right) = \left(\dfrac{5}{3}\,;\,\dfrac{10}{3}\right)$.

## Question

Que se passe-t-il si l’on multiplie tous les poids du système $\{(A\,;\,1)\,;\,(B\,;\,2)\,;\,(C\,;\,3)\}$ par $5$ ?

- [ ] Le barycentre est multiplié par $5$
- [ ] Le barycentre devient le centre de gravité
- [ ] Le barycentre n’existe plus
- [x] Le barycentre ne change pas du tout

> Propriété d’homogénéité : multiplier tous les poids par un même réel non nul ne change pas le barycentre. Seuls les **rapports** des poids importent.

## Question

La droite $(D)$ passe par $A(1\,;\,2)$ avec vecteur directeur $\vec{d}(2\,;\,-1)$. Quelle est son équation paramétrique ?

- [x] $\begin{cases} x = 1 + 2t \\ y = 2 - t \end{cases}$
- [ ] $\begin{cases} x = 2t \\ y = -t \end{cases}$
- [ ] $\begin{cases} x = 2 + t \\ y = -1 + t \end{cases}$
- [ ] $\begin{cases} x = 1 + t \\ y = 2 + t \end{cases}$

> Il faut partir du point $A(1\,;\,2)$ et ajouter $t$ fois les coordonnées du vecteur directeur : $x = 1 + 2t$, $y = 2 + (-1)t$.

## Question

$G$ est le barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ d’un triangle $ABC$, et $M$ est le milieu de $[BC]$. Quelle relation est vraie ?

- [ ] $\overrightarrow{AG} = \dfrac{1}{3}\overrightarrow{AM}$
- [x] $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$
- [ ] $\overrightarrow{AG} = \overrightarrow{AM}$
- [ ] $\overrightarrow{GA} = 2\,\overrightarrow{GM}$

> $G = \dfrac{A + B + C}{3}$ et $M = \dfrac{B + C}{2}$, donc $B + C = 2M$ et $G = \dfrac{A + 2M}{3}$, soit le barycentre de $\{(M\,;\,2)\,;\,(A\,;\,1)\}$. D’où $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AM}$ : $G$ divise la médiane en $2\,;\,1$.

## Question

$G$ est le barycentre de $\{(A\,;\,1)\,;\,(B\,;\,3)\}$. Quelle relation est vraie ?

- [ ] $\overrightarrow{AG} = \dfrac{1}{4}\,\overrightarrow{AB}$
- [x] $\overrightarrow{AG} = \dfrac{3}{4}\,\overrightarrow{AB}$
- [ ] $\overrightarrow{AG} = 3\,\overrightarrow{AB}$
- [ ] $\overrightarrow{AG} = \dfrac{1}{3}\,\overrightarrow{AB}$

> $\overrightarrow{AG} = \dfrac{\beta}{\alpha + \beta}\,\overrightarrow{AB}$ avec $\beta = 3$.

## Question

$G$ est le barycentre de $\{(A\,;\,2)\,;\,(B\,;\,-1)\}$. Quelle relation est vraie ?

- [ ] $\overrightarrow{AG} = \overrightarrow{AB}$
- [x] $\overrightarrow{AG} = -\,\overrightarrow{AB}$
- [ ] $\overrightarrow{AG} = 2\,\overrightarrow{AB}$
- [ ] $\overrightarrow{AG} = \dfrac{1}{2}\,\overrightarrow{AB}$

> $\dfrac{-1}{2 - 1} = -1$ : $G$ est le symétrique de $B$ par rapport à $A$.

## Question

$A(0\,;\,0)$ et $B(6\,;\,3)$. Quelles sont les coordonnées du barycentre de $\{(A\,;\,2)\,;\,(B\,;\,1)\}$ ?

- [ ] $(4\,;\,2)$
- [x] $(2\,;\,1)$
- [ ] $(3\,;\,1{,}5)$
- [ ] $(6\,;\,3)$

> $G = \dfrac{2A + B}{3}$.

## Question

Le système $\{(A\,;\,1)\,;\,(B\,;\,-1)\}$ admet-il un barycentre ?

- [ ] Oui, le milieu de $[AB]$
- [x] Non, car la somme des poids est nulle
- [ ] Oui, le point $A$
- [ ] Oui, le point $B$

> Un barycentre n'existe que si la somme des poids est non nulle.

## Question

Quel est le centre de gravité du triangle $A(0\,;\,0)$, $B(3\,;\,0)$, $C(0\,;\,6)$ ?

- [ ] $(1{,}5\,;\,3)$
- [x] $(1\,;\,2)$
- [ ] $(3\,;\,6)$
- [ ] $(1\,;\,3)$

> Moyenne des coordonnées : $\left(\dfrac{3}{3}\,;\,\dfrac{6}{3}\right)$.

## Question

$G$ est le barycentre de $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,2)\}$ et $I$ le milieu de $[AB]$. Où se trouve $G$ ?

- [ ] En $I$
- [x] Au milieu de $[IC]$
- [ ] En $C$
- [ ] Au tiers de $[IC]$ en partant de $I$

> On regroupe $(A\,;\,1)$ et $(B\,;\,1)$ en $(I\,;\,2)$, puis $\{(I\,;\,2)\,;\,(C\,;\,2)\}$.

## Question

Quelle relation caractérise le barycentre $G$ de $\{(A\,;\,\alpha)\,;\,(B\,;\,\beta)\}$ ?

- [ ] $\alpha\,\overrightarrow{GA} - \beta\,\overrightarrow{GB} = \vec{0}$
- [x] $\alpha\,\overrightarrow{GA} + \beta\,\overrightarrow{GB} = \vec{0}$
- [ ] $\overrightarrow{GA} + \overrightarrow{GB} = \vec{0}$
- [ ] $\overrightarrow{GA} = \overrightarrow{GB}$

> C'est la définition du barycentre.

## Question

Pour tout point $M$, à quoi se réduit $\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC}$, où $G$ est le centre de gravité de $ABC$ ?

- [ ] $\overrightarrow{MG}$
- [x] $3\,\overrightarrow{MG}$
- [ ] $\vec{0}$
- [ ] $\dfrac{1}{3}\,\overrightarrow{MG}$

> Propriété caractéristique avec la somme des poids égale à $3$.

## Question

Le point $G = 0{,}3\,A + 0{,}7\,B$ est situé…

- [ ] En dehors du segment $[AB]$
- [x] Sur le segment $[AB]$, plus près de $B$
- [ ] Sur le segment $[AB]$, plus près de $A$
- [ ] Au milieu de $[AB]$

> Poids positifs de somme $1$ : $G$ est entre $A$ et $B$, du côté du poids le plus fort.

## Question

Quel est un vecteur directeur de la droite passant par $A(1\,;\,2)$ et $B(3\,;\,5)$ ?

- [ ] $\vec{d}(4\,;\,7)$
- [x] $\vec{d}(2\,;\,3)$
- [ ] $\vec{d}(3\,;\,-2)$
- [ ] $\vec{d}(1\,;\,2)$

> $\overrightarrow{AB} = (3 - 1\,;\,5 - 2)$.

## Question

La droite a pour représentation paramétrique $x = 1 + 2t$, $y = 3 - t$. Quelle est son équation cartésienne ?

- [ ] $2x + y - 5 = 0$
- [x] $x + 2y - 7 = 0$
- [ ] $x - 2y + 5 = 0$
- [ ] $x + y - 4 = 0$

> $t = 3 - y$, donc $x = 1 + 2(3 - y) = 7 - 2y$.

## Question

Le point $(5\,;\,0)$ appartient-il à la droite $x = 1 + 2t$, $y = 2 - t$ ?

- [ ] Non
- [x] Oui, pour $t = 2$
- [ ] Oui, pour $t = 5$
- [ ] Oui, pour $t = 0$

> $1 + 2 \times 2 = 5$ et $2 - 2 = 0$.
