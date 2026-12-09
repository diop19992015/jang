---
titre: Sujet type BAC — Nombres complexes et similitude (d'après BAC 2025)
difficulte: 2
type: bac
annee: 2025
indices:
  - Pour une racine imaginaire pure, remplace z par ix, puis sépare la partie réelle et la partie imaginaire.
  - Le quotient d'affixes donne à la fois le rapport et l'angle d'une similitude directe.
  - L'image d'un cercle par une similitude a pour centre l'image du centre et pour rayon le rapport multiplié par le rayon.
---

## Énoncé

**Sujet type BAC — Exercice 1 (5 points).**

**A.** Soient $z_1$ et $z_2$ deux nombres complexes non nuls. Rappeler $\left|\dfrac{z_1}{z_2}\right|$ et $\arg(z_1 z_2)$. — **0,5 pt**

**B.** On considère le polynôme $P$ défini par :

$$
P(z) = z^{3} - (3 + i)z^{2} + (3 + 4i)z + 1 - 3i \qquad (z \in \mathbb{C}).
$$

1. Vérifier que $i$ est une racine de $P$. — **0,5 pt**
2. a) Déterminer le polynôme $g$ tel que $P(z) = (z - i)g(z)$. — **1 pt**
   b) Factoriser $P$ sur $\mathbb{C}$. — **0,5 pt**

**C.** Le plan est muni d'un repère orthonormé direct $(O\,;\;\vec{u},\;\vec{v})$ d'unité **1 cm**. On considère les points $A(0\,;\;0)$, $B(4\,;\;0)$ et $C(0\,;\;-2)$.

1. Soit $S$ la similitude plane directe qui laisse invariant $A$ et transforme $B$ en $C$. Déterminer l'écriture complexe de $S$. — **1 pt**
2. Donner les éléments caractéristiques de $S$ : centre, rapport $k$ et angle $\theta$. — **0,5 pt**
3. Soit $(\mathcal{C})$ le cercle de centre $B$ et de rayon 3. Déterminer le centre, le rayon puis une équation de $(\mathcal{C}')$, image de $(\mathcal{C})$ par $S$. — **1 pt**

## Solution

**A. Propriétés rappelées.**

$$
\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad \arg(z_1 z_2) = \arg(z_1) + \arg(z_2) \;[2\pi]
$$

**B. 1. Vérification de la racine $i$.**

$$
P(i) = i^{3} - (3 + i)i^{2} + (3 + 4i)i + 1 - 3i
$$

$$
= -i - (3 + i)(-1) + 3i + 4i^{2} + 1 - 3i = -i + 3 + i + 3i - 4 + 1 - 3i
$$

$$
\boxed{P(i) = 0}
$$

Donc $i$ est bien une racine de $P$.

**B. 2. a) Polynôme $g$.**

Cherchons $g(z) = z^{2} + az + b$ tel que $P(z) = (z - i)g(z)$ :

$$
(z - i)(z^{2} + az + b) = z^{3} + (a - i)z^{2} + (b - ai)z - bi
$$

En identifiant les coefficients :

$$
a - i = -(3 + i) \;\Longrightarrow\; \boxed{a = -3}
$$

$$
-bi = 1 - 3i \;\Longrightarrow\; b = -\frac{1 - 3i}{i} = -(1 - 3i)(-i) = i - 3i^{2} = \boxed{3 + i}
$$

Vérification du coefficient de $z$ : $b - ai = (3 + i) - (-3)i = 3 + 4i$ ✓

$$
\boxed{g(z) = z^{2} - 3z + (3 + i)}
$$

**b) Factorisation de $P$.**

Discriminant réduit de $g$ :

$$
\Delta' = \left(-\frac{3}{2}\right)^{2} - (3 + i) = \frac{9}{4} - 3 - i = -\frac{3}{4} - i
$$

On cherche $\sqrt{\Delta'}$ sous la forme $a + bi$ avec $(a + bi)^{2} = -3 - 4i$ (on travaille avec $4\Delta' = -3 - 4i$) :

$$
\begin{cases} a^{2} - b^{2} = -3 \\ 2ab = -4 \end{cases} \;\Longrightarrow\; a = 1,\; b = -2 \;\text{ car } 1 - 4 = -3 \text{ et } 2 \times 1 \times (-2) = -4
$$

Donc $\sqrt{4\Delta'} = \pm(1 - 2i)$, soit $\sqrt{\Delta'} = \pm\dfrac{1 - 2i}{2}$, et les racines de $g$ sont :

$$
z = \frac{3 \pm (1 - 2i)}{2} \;\Longrightarrow\; z_1 = 2 - i \quad \text{et} \quad z_2 = 1 + i
$$

$$
\boxed{g(z) = (z - 1 - i)(z - 2 + i)}
$$

$$
\boxed{P(z) = (z - i)(z - 1 - i)(z - 2 + i)}
$$

**C. 1. Écriture complexe de $S$.**

Soit $h(z) = az + b$ l'application associée à $S$.

$S$ laisse $A$ invariant : $h(0) = 0$, donc $b = 0$.

$S$ transforme $B$ en $C$ : $h(4) = -2i$, donc $4a = -2i$ et :

$$
\boxed{h(z) = -\frac{i}{2}\,z}
$$

**C. 2. Eléments caractéristiques de $S$.**

$$
k = |a| = \left|-\frac{i}{2}\right| = \boxed{\frac{1}{2}}
$$

$$
\theta = \arg(a) = \arg\left(-\frac{i}{2}\right) = \boxed{-\frac{\pi}{2} \;[2\pi]}
$$

Le centre est le point invariant : $\boxed{O(0\,;\;0)}$.

**C. 3. Image du cercle $(\mathcal{C})$.**

Le centre de $(\mathcal{C})$ est $B(4\,;\;0)$, donc le centre de $(\mathcal{C}')$ est :

$$
S(B) = -\frac{i}{2} \times 4 = -2i \;\Longrightarrow\; \boxed{\text{centre } C(0\,;\;-2)}
$$

Le rayon est multiplié par le rapport $k = \dfrac{1}{2}$ :

$$
\boxed{r' = \frac{1}{2} \times 3 = \frac{3}{2}}
$$

Une équation de $(\mathcal{C}')$ est donc :

$$
\boxed{x^{2} + (y + 2)^{2} = \frac{9}{4}}
$$

*(Vérification : l'image de $B$ est bien le point $C(0\,;\;-2)$, et le rayon $\dfrac{3}{2} = 1{,}5\text{ cm}$ vaut $1{,}5$ unité graphique.)*
