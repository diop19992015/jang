---
titre: Affixes, alignement et configurations du plan
difficulte: 1
type: entrainement
indices:
  - Affixe de AB⃗ = z_B − z_A ; distance AB = module de cette différence.
  - Pour l'alignement, calcule (z_C − z_A)/(z_B − z_A) et montre que la partie imaginaire est nulle.
  - |z − a| = r se lit directement comme un cercle : cherche à mettre le lieu sous cette forme.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(1\,;\,2)$, $B(5\,;\,4)$ et $C(7\,;\,5)$.

1. Donner les affixes $z_A$, $z_B$, $z_C$ de ces trois points.
2. Calculer l'affixe du vecteur $\vec{AB}$, puis la longueur $AB$.
3. Déterminer l'affixe du milieu $M$ du segment $[AB]$.
4. Déterminer l'affixe du point $N$ tel que $ABNM$ soit un parallélogramme (les sommets étant dans l'ordre $A \to B \to N \to M$).
5. Montrer que $A$, $B$ et $C$ sont alignés.
6. Le lieu des points $P$ d'affixe $z$ vérifiant $|z - (1 + 2i)| = 5$ est-il un cercle ? Si oui, en donner le centre, le rayon, et préciser si le point $B$ appartient à ce lieu.

## Solution

**1.** L'affixe d'un point est le complexe de ses coordonnées :

$$
z_A = 1 + 2i, \qquad z_B = 5 + 4i, \qquad z_C = 7 + 5i.
$$

**2.** Par « arrivée moins départ » :

$$
z_{\vec{AB}} = z_B - z_A = (5 + 4i) - (1 + 2i) = 4 + 2i.
$$

Longueur :

$$
AB = |4 + 2i| = \sqrt{4^2 + 2^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}.
$$

**3.** L'affixe du milieu est la moyenne des affixes des extrémités :

$$
z_M = \frac{z_A + z_B}{2} = \frac{(1 + 2i) + (5 + 4i)}{2} = \frac{6 + 6i}{2} = 3 + 3i,
$$

soit $M(3\,;\,3)$ — bien le milieu, car $\dfrac{1+5}{2} = 3$ et $\dfrac{2+4}{2} = 3$.

**4.** Dans le parallélogramme $ABNM$, on a $\vec{AB} = \vec{MN}$, donc $z_B - z_A = z_N - z_M$, d'où

$$
z_N = z_M + z_B - z_A = (3 + 3i) + (4 + 2i) = 7 + 5i.
$$

Le point $N$ a pour affixe $7 + 5i$, c'est-à-dire **le point $C$** : le parallélogramme demandé est en fait $ABCM$ — les quatre points $A$, $B$, $C$ étant alignés (question 5), il s'agit d'un parallélogramme **aplati** (les sommets sont tous sur la même droite, ce qui reste un parallélogramme au sens des vecteurs).

**5.** On calcule le quotient des affixes des vecteurs $\vec{AC}$ et $\vec{AB}$ :

$$
z_{\vec{AC}} = z_C - z_A = (7 + 5i) - (1 + 2i) = 6 + 3i.
$$

$$
\frac{z_{\vec{AC}}}{z_{\vec{AB}}} = \frac{6 + 3i}{4 + 2i}.
$$

On multiplie numérateur et dénominateur par le conjugué du dénominateur :

$$
\frac{6 + 3i}{4 + 2i} = \frac{(6 + 3i)(4 - 2i)}{(4 + 2i)(4 - 2i)} = \frac{24 - 12i + 12i - 6i^2}{16 + 4} = \frac{24 + 6}{20} = \frac{30}{20} = \frac{3}{2}.
$$

Le quotient $\dfrac{3}{2}$ est un **réel** : par le critère d'alignement, $A$, $B$ et $C$ sont alignés.

(On le vérifie aussi en coordonnées : $\vec{AB} = (4\,;\,2)$ et $\vec{AC} = (6\,;\,3)$, avec $(6\,;\,3) = \dfrac{3}{2}(4\,;\,2)$ : les vecteurs sont colinéaires.)

**6.** Le lieu s'écrit $|z - a| = r$ avec $a = 1 + 2i$ et $r = 5$ : c'est donc le **cercle** $\mathcal{C}$ de centre $C_0$ de coordonnées $(1\,;\,2)$ — c'est-à-dire le point $A$ — et de rayon $5$.

Le point $B$ appartient-il à $\mathcal{C}$ ? Il suffit de calculer $|z_B - z_A|$ :

$$
|z_B - z_A| = AB = 2\sqrt{5} \approx 4{,}47 \neq 5.
$$

Comme $AB < 5$, le point $B$ est **à l'intérieur** du cercle : $B \notin \mathcal{C}$. En revanche, on remarque que $AC = |6 + 3i| = \sqrt{36 + 9} = \sqrt{45} = 3\sqrt{5} \approx 6{,}71 > 5$, donc le point $C$ est à l'extérieur du cercle.
