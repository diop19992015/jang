---
titre: Quiz — Compléments sur le calcul vectoriel : barycentre
demo: false
---

## Question

Soient $A(1\,;\,2)$, $B(4\,;\,8)$ et $C(0\,;\,0)$. Quel est le barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ ?

- [ ] $(5\,;\,10)$
- [x] $\left(\dfrac{5}{3}\,;\,\dfrac{10}{3}\right)$
- [ ] $(2\,;\,5)$
- [ ] $(1\,;\,2)$

> Les poids sont égaux à $1$, somme $3$ : c’est le centre de gravité $\left(\dfrac{1+4+0}{3}\,;\,\dfrac{2+8+0}{3}\right) = \left(\dfrac{5}{3}\,;\,\dfrac{10}{3}\right)$.

## Question

Que se passe-t-il si l’on multiplie tous les poids du système $\{(A\,;\,1)\,;\,(B\,;\,2)\,;\,(C\,;\,3)\}$ par $5$ ?

- [ ] Le barycentre est multiplié par $5$
- [x] Le barycentre ne change pas du tout
- [ ] Le barycentre devient le centre de gravité
- [ ] Le barycentre n’existe plus

> Propriété d’homogénéité : multiplier tous les poids par un même réel non nul ne change pas le barycentre. Seuls les **rapports** des poids importent.

## Question

La droite $(D)$ passe par $A(1\,;\,2)$ avec vecteur directeur $\vec{d}(2\,;\,-1)$. Quelle est son équation paramétrique ?

- [ ] $\begin{cases} x = 2t \\ y = -t \end{cases}$
- [ ] $\begin{cases} x = 2 + t \\ y = -1 + t \end{cases}$
- [x] $\begin{cases} x = 1 + 2t \\ y = 2 - t \end{cases}$
- [ ] $\begin{cases} x = 1 + t \\ y = 2 + t \end{cases}$

> Il faut partir du point $A(1\,;\,2)$ et ajouter $t$ fois les coordonnées du vecteur directeur : $x = 1 + 2t$, $y = 2 + (-1)t$.

## Question

$G$ est le barycentre du système $\{(A\,;\,1)\,;\,(B\,;\,1)\,;\,(C\,;\,1)\}$ d’un triangle $ABC$, et $M$ est le milieu de $[BC]$. Quelle relation est vraie ?

- [ ] $\overrightarrow{AG} = \dfrac{1}{3}\overrightarrow{AM}$
- [x] $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$
- [ ] $\overrightarrow{AG} = \overrightarrow{AM}$
- [ ] $\overrightarrow{GA} = 2\,\overrightarrow{GM}$

> $G = \dfrac{A + B + C}{3}$ et $M = \dfrac{B + C}{2}$, donc $B + C = 2M$ et $G = \dfrac{A + 2M}{3}$, soit le barycentre de $\{(M\,;\,2)\,;\,(A\,;\,1)\}$. D’où $\overrightarrow{AG} = \frac{2}{3}\overrightarrow{AM}$ : $G$ divise la médiane en $2\,;\,1$.
