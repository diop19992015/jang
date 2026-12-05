---
titre: Distance d’un point à une droite et projeté orthogonal
difficulte: 1
type: entrainement
indices:
  - Trouve d’abord un vecteur directeur de (AB), puis déduis-en un vecteur normal.
  - Ramène l’équation de (AB) sous la forme ax + by + c = 0 avant d’appliquer la formule.
  - Pour H, écris M + t·n et cherche t en résolvant l’équation de (AB).
---

## Énoncé

On donne les points $A(1\,;\,2)$, $B(3\,;\,6)$ et $M(0\,;\,1)$.

1. Déterminer un vecteur directeur de la droite $(AB)$.
2. Déterminer l’équation cartésienne de la droite $(AB)$.
3. Calculer la distance $d\big(M\,;(AB)\big)$.
4. Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $(AB)$, puis vérifier que $\|MH\|$ coïncide avec la distance obtenue à la question 3.

## Solution

**1. Vecteur directeur de $(AB)$.**

$$
\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A) = (3 - 1\,;\,6 - 2) = (2\,;\,4).
$$

Un vecteur directeur de $(AB)$ est donc $\vec{d}(2\,;\,4)$, ou plus simplement $\vec{d}(1\,;\,2)$ (on peut diviser par un réel non nul).

**2. Équation cartésienne de $(AB)$.**

Un vecteur normal à $(AB)$ est obtenu en permutant les coordonnées et en changeant le signe de l’une d’elles :

$$
\vec{n}(2\,;\,-1) \qquad \text{(car } \vec{n}\cdot\vec{d} = 1\times 2 + 2\times(-1) = 0\text{)}.
$$

La droite passant par $A(1\,;\,2)$ avec le vecteur normal $\vec{n}(2\,;\,-1)$ a pour équation

$$
2(x - 1) - 1(y - 2) = 0 \iff 2x - 2 - y + 2 = 0 \iff \boxed{2x - y = 0}.
$$

**Vérification :** $B(3\,;\,6)$ vérifie bien $2\times 3 - 6 = 0$.

**3. Distance de $M$ à $(AB)$.**

La droite s’écrit $2x - y + 0 = 0$, donc $a = 2$, $b = -1$, $c = 0$. Avec $M(0\,;\,1)$ :

$$
d\big(M\,;(AB)\big) = \frac{|2\times 0 + (-1)\times 1 + 0|}{\sqrt{2^2 + (-1)^2}} = \frac{|-1|}{\sqrt{5}} = \frac{1}{\sqrt{5}} = \boxed{\frac{\sqrt{5}}{5}}.
$$

La distance est strictement positive : $M$ n’appartient pas à $(AB)$ (indeed $2\times 0 - 1 = -1 \neq 0$).

**4. Projeté orthogonal $H$.**

$H$ est le point de $(AB)$ tel que $\overrightarrow{MH}$ soit orthogonal à $(AB)$, donc parallèle au vecteur normal $\vec{n}(2\,;\,-1)$. On écrit :

$$
H = M + t\vec{n} \quad\text{soit}\quad H(0 + 2t\,;\,1 - t).
$$

$H$ appartient à $(AB)$, donc $2x_H - y_H = 0$ :

$$
2(2t) - (1 - t) = 0 \iff 4t - 1 + t = 0 \iff 5t = 1 \iff t = \frac{1}{5}.
$$

D’où

$$
H\left(\frac{2}{5}\,;\,\frac{4}{5}\right).
$$

$H$ vérifie bien $2\times \dfrac{2}{5} - \dfrac{4}{5} = 0$ : il appartient à $(AB)$.

**Vérification de la longueur :**

$$
\overrightarrow{MH}\left(\frac{2}{5} - 0\,;\,\frac{4}{5} - 1\right) = \left(\frac{2}{5}\,;\,-\frac{1}{5}\right),
$$

$$
\|MH\| = \sqrt{\left(\frac{2}{5}\right)^2 + \left(-\frac{1}{5}\right)^2} = \sqrt{\frac{4}{25} + \frac{1}{25}} = \sqrt{\frac{5}{25}} = \frac{\sqrt{5}}{5}.
$$

C’est exactement la distance calculée à la question 3 : les deux méthodes sont cohérentes.

:::remarque Ce qu’il faut retenir
La formule cartésienne est plus rapide, mais le projeté orthogonal reste indispensable quand la question demande les coordonnées de $H$ ou la longueur d’un segment construit sur la perpendiculaire.
:::
