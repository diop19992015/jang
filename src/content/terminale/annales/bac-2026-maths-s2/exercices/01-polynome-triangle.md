---
titre: Sujet type BAC — Polynôme complexe, triangle et valeurs trigonométriques (d'après BAC 2026)
difficulte: 3
type: bac
annee: 2026
indices:
  - Un produit de trois facteurs du type (z − a) donne directement les racines : développe par étapes.
  - Pour la nature d'un triangle, calcule d'abord les trois distances, puis applique Pythagore.
  - Le quotient (z_B − z_C)/(z_B − z_A) donne à la fois le rapport et l'angle en B.
---

## Énoncé

**Sujet type BAC — Exercice 1 (5 points).**

Pour tout nombre complexe $z$, on pose :

$$
P(z) = z^{3} - (2 + 8i)z^{2} + (-20 + 12i)z + 16 + 16i.
$$

1. a) Calculer $P(2i)$. — **0,25 pt**
   b) Déterminer $g(z)$ tel que $P(z) = (z - 2i)g(z)$. — **0,75 pt**
   c) Trouver les racines de $g$. — **0,75 pt**
2. Le plan est muni d'un repère orthonormé direct. Les points $A$, $B$ et $C$ ont pour affixes respectives $z_A = 2 + 2i$, $z_B = 2i$ et $z_C = 4i$. Soit $D$ le barycentre du système $\{(A\,;\,1),\,(B\,;\,-1),\,(C\,;\,1)\}$.
   a) Calculer les distances $AB$, $AC$ et $BC$, puis en déduire la nature du triangle $ABC$. — **1 pt**
   b) Vérifier que $z_D = 2 + 4i$. — **0,25 pt**
   c) Déterminer le module et un argument de $\dfrac{z_A - z_D}{z_C - z_D}$, puis en déduire la nature du triangle $DAC$. — **0,75 pt**
3. Montrer que les points $A$, $B$, $C$ et $D$ appartiennent à un même cercle dont on précisera le centre et le rayon. — **0,5 pt**
4. On pose $W = \dfrac{z_C(1 + i)}{1 + i\sqrt{3}}$.
   a) Déterminer le module et un argument de chacun des nombres complexes $z_C(1 + i)$ et $1 + i\sqrt{3}$. — **0,25 pt**
   b) En déduire le module et un argument de $W$, puis les valeurs exactes de $\cos\left(\dfrac{5\pi}{12}\right)$ et $\sin\left(\dfrac{5\pi}{12}\right)$. — **0,5 pt**

## Solution

**1. a)**

$$
P(2i) = (2i)^{3} - (2 + 8i)(2i)^{2} + (-20 + 12i)(2i) + 16 + 16i
$$

$$
= -8i - (2 + 8i)(-4) + (-40i + 24i^{2}) + 16 + 16i
$$

$$
= -8i + 8 + 32i - 40i - 24 + 16 + 16i = 0
$$

$$
\boxed{P(2i) = 0}
$$

Donc $2i$ est bien une racine de $P$.

**b)** Division euclidienne de $P(z)$ par $(z - 2i)$ :

$$
\begin{array}{r|r|r|r}
1 & -2 - 8i & -20 + 12i & 16 + 16i \\ \hline
& 2i & 4 - 12i & -16 - 16i \\ \hline
1 & -2 - 6i & -16 & 0
\end{array}
$$

Vérification des étapes : $-2 - 8i + 2i = -2 - 6i$ ; $2i(-2 - 6i) = -4i - 12i^{2} = 12 - 4i$, et $-20 + 12i + 12 - 4i = -8 + 8i$... *(on réécrit le schéma proprement)* :

Reprenons la division euclidienne :

$$
\begin{array}{r|r|r|r}
1 & -2 - 8i & -20 + 12i & 16 + 16i \\ \hline
& 2i & 12 - 4i & -16 - 16i \\ \hline
1 & -2 - 6i & -8 + 8i & 0
\end{array}
$$

*(étapes : $-2 - 8i + 2i = -2 - 6i$ ; $2i(-2 - 6i) = 12 - 4i$ puis $-20 + 12i + 12 - 4i = -8 + 8i$ ; $2i(-8 + 8i) = -16i - 16 = -16 - 16i$ puis $16 + 16i - 16 - 16i = 0$)*

$$
\boxed{g(z) = z^{2} + (-2 - 6i)z - 8 + 8i}
$$

**c)** Discriminant réduit de $g$ :

$$
\Delta' = (-1 - 3i)^{2} - (-8 + 8i) = 1 + 6i - 9 + 8 - 8i = -2i
$$

Cherchons $\sqrt{-2i}$ sous la forme $a + bi$ : $(a + bi)^{2} = -2i$ donne $a^{2} - b^{2} = 0$ et $2ab = -2$, soit $a = 1$ et $b = -1$ car $(1 - i)^{2} = -2i$.

Les racines de $g$ sont donc :

$$
z = \frac{(1 + 3i) \pm (1 - i)}{1} \;\\Longrightarrow\\; z_1 = 2 + 2i \quad \text{et} \quad z_2 = 4i
$$

$$
\boxed{\text{Les racines de } g \text{ sont } 2 + 2i \text{ et } 4i.}
$$

*(Conséquence : $P(z) = (z - 2i)(z - 2 - 2i)(z - 4i)$ ; ce sont les affixes de $B$, $A$ et $C$ de la question suivante.)*

**2. a)**

$$
AB = |z_B - z_A| = |2i - 2 - 2i| = |-2| = 2
$$

$$
AC = |z_C - z_A| = |4i - 2 - 2i| = |-2 + 2i| = \sqrt{4 + 4} = 2\sqrt{2}
$$

$$
BC = |z_C - z_B| = |4i - 2i| = |2i| = 2
$$

On a $AB = BC$, donc le triangle $ABC$ est **isocèle de sommet principal $B$**.

De plus :

$$
AB^{2} + BC^{2} = 4 + 4 = 8 = AC^{2}
$$

donc le triangle $ABC$ est **rectangle en $B$**.

**Conclusion : le triangle $ABC$ est rectangle et isocèle en $B$.**

**b)**

$$
z_D = \frac{z_A - z_B + z_C}{1 - 1 + 1} = (2 + 2i) - 2i + 4i = \boxed{2 + 4i}
$$

**c)**

$$
z_A - z_D = 2 + 2i - 2 - 4i = -2i, \qquad z_C - z_D = 4i - 2 - 4i = -2
$$

$$
\frac{z_A - z_D}{z_C - z_D} = \frac{-2i}{-2} = i
$$

Ainsi $\left|\dfrac{z_A - z_D}{z_C - z_D}\right| = 1$, soit $DA = DC$, et $\arg\left(\dfrac{z_A - z_D}{z_C - z_D}\right) = \dfrac{\pi}{2}\,[2\pi]$, soit $\left(\overrightarrow{DC}\,;\,\overrightarrow{DA}\right) = \dfrac{\pi}{2}\,[2\pi]$.

**Le triangle $DAC$ est rectangle et isocèle en $D$.**

**3)** Le triangle $ABC$ étant rectangle en $B$, son cercle circonscrit a pour centre le milieu $K$ de $[AC]$ et pour rayon la moitié de l'hypoténuse :

$$
z_K = \frac{z_A + z_C}{2} = \frac{2 + 2i + 4i}{2} = \boxed{1 + 3i}, \qquad r = \frac{AC}{2} = \frac{2\sqrt{2}}{2} = \boxed{\sqrt{2}}
$$

Or :

$$
KD = |z_D - z_K| = |2 + 4i - 1 - 3i| = |1 + i| = \sqrt{2} = r
$$

donc $D$ appartient à ce cercle.

**Les points $A$, $B$, $C$ et $D$ appartiennent au cercle de centre $K(1\,;\,3)$ et de rayon $\sqrt{2}$.**

**4. a)**

$$
z_C(1 + i) = 4i(1 + i) = 4i + 4i^{2} = -4 + 4i = 4\sqrt{2}\left(-\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}i\right) = 4\sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)
$$

Donc $\left|z_C(1 + i)\right| = 4\sqrt{2}$ et $\arg\left(z_C(1 + i)\right) = \dfrac{3\pi}{4}\,[2\pi]$.

$$
1 + i\sqrt{3} = 2\left(\frac{1}{2} + i\frac{\sqrt{3}}{2}\right) = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)
$$

Donc $\left|1 + i\sqrt{3}\right| = 2$ et $\arg\left(1 + i\sqrt{3}\right) = \dfrac{\pi}{3}\,[2\pi]$.

**b)**

$$
|W| = \frac{4\sqrt{2}}{2} = \boxed{2\sqrt{2}}, \qquad \arg(W) = \frac{3\pi}{4} - \frac{\pi}{3} = \boxed{\frac{5\pi}{12}\,[2\pi]}
$$

Forme algébrique :

$$
W = \frac{-4 + 4i}{1 + i\sqrt{3}} = \frac{(-4 + 4i)(1 - i\sqrt{3})}{4} = \frac{-4 + 4i\sqrt{3} + 4i - 4i^{2}\sqrt{3}}{4} = \frac{-4 + 4\sqrt{3}}{4} + \frac{4\sqrt{3} + 4}{4}\,i
$$

$$
W = (\sqrt{3} - 1) + (\sqrt{3} + 1)i
$$

Donc :

$$
\boxed{\cos\frac{5\pi}{12} = \frac{\sqrt{3} - 1}{2\sqrt{2}} = \frac{\sqrt{6} - \sqrt{2}}{4}}, \qquad \boxed{\sin\frac{5\pi}{12} = \frac{\sqrt{3} + 1}{2\sqrt{2}} = \frac{\sqrt{6} + \sqrt{2}}{4}}
$$

*(Vérification : $\cos\frac{5\pi}{12} \simeq 0{,}2588$ et $\frac{\sqrt{6} - \sqrt{2}}{4} \simeq 0{,}2588$ ✓)*
