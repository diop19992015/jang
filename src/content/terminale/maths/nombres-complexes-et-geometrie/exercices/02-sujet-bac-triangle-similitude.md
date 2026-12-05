---
titre: Sujet type BAC — Alignement, cercle et similitude directe
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris les affixes des points avant tout : M(x ; y) ↦ z_M = x + iy.
  - Pour l'alignement, calcule le quotient des affixes des vecteurs et montre qu'il est réel.
  - Dans f(z) = az + b, Arg(a) donne l'angle de rotation et |a| le rapport : ne les confonds pas.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(0\,;\,0)$, $B(4\,;\,2)$ et $C(2\,;\,6)$.

**Partie A — Nature du triangle $ABC$**

1. Donner les affixes des vecteurs $\vec{AB}$ et $\vec{AC}$, puis calculer le produit scalaire $\vec{AB} \cdot \vec{AC}$ à l'aide de ces affixes.
2. En déduire la nature du triangle $ABC$.
3. Déterminer l'affixe du milieu $H$ de $[BC]$ et calculer $AH$.

**Partie B — Lieu de points**

4. Soit $\gamma$ le lieu des points $M$ d'affixe $z$ vérifiant $|z - (2 + i)| = \sqrt{5}$. Écrire l'équation cartésienne de $\gamma$, puis vérifier que le point $B$ appartient à $\gamma$.

**Partie C — Similitude directe**

5. On considère la transformation $f$ définie par $f(z) = 2e^{i\pi/4}\,z + (1 + i)$.
   - Décomposer $f$ en rotation, homothétie et translation.
   - Donner l'image $A'$ du point $A$ et l'image $\mathcal{C}'$ du cercle $\gamma$ (centre et rayon).

## Solution

**Partie A**

**1.** Affixes : $z_A = 0$, $z_B = 4 + 2i$, $z_C = 2 + 6i$. Par « arrivée moins départ » :

$$
z_{\vec{AB}} = 4 + 2i, \qquad z_{\vec{AC}} = 2 + 6i.
$$

Le produit scalaire se lit dans la partie réelle du produit du premier par le conjugué du second :

$$
\vec{AB} \cdot \vec{AC} = \operatorname{Re}\big(z_{\vec{AB}} \times \overline{z_{\vec{AC}}}\big) = \operatorname{Re}\big((4 + 2i)(2 - 6i)\big).
$$

On développe : $(4 + 2i)(2 - 6i) = 8 - 24i + 4i - 12i^2 = 8 - 20i + 12 = 20 - 20i$. Donc

$$
\vec{AB} \cdot \vec{AC} = \operatorname{Re}(20 - 20i) = 20.
$$

(Contrôle avec les coordonnées : $4 \times 2 + 2 \times 6 = 8 + 12 = 20$ ✓.)

**2.** Le produit scalaire vaut $20 \neq 0$ : les vecteurs $\vec{AB}$ et $\vec{AC}$ ne sont pas orthogonaux, le triangle $ABC$ n'est **pas rectangle en $A$**.

Pour préciser la nature, calculons les côtés :

$$
AB = |4 + 2i| = \sqrt{16 + 4} = \sqrt{20}, \qquad AC = |2 + 6i| = \sqrt{4 + 36} = \sqrt{40},
$$

$$
BC = |z_C - z_B| = |(2 + 6i) - (4 + 2i)| = |-2 + 4i| = \sqrt{4 + 16} = \sqrt{20}.
$$

On a $AB = BC = \sqrt{20}$ : le triangle $ABC$ est **isocèle en $B$**. (Vérification par Pythagore inversé : $AB^2 + BC^2 = 20 + 20 = 40 = AC^2$ — c'est aussi un triangle **rectangle en $B$**, puisque $AC$ est bien l'hypoténuse. On peut donc conclure : $ABC$ est un triangle rectangle isocèle en $B$.)

**3.** L'affixe du milieu de $[BC]$ est la moyenne :

$$
z_H = \frac{z_B + z_C}{2} = \frac{(4 + 2i) + (2 + 6i)}{2} = \frac{6 + 8i}{2} = 3 + 4i,
$$

soit $H(3\,;\,4)$. Alors

$$
AH = |z_H - z_A| = |3 + 4i| = \sqrt{9 + 16} = 5.
$$

Remarque : on peut contrôler ce résultat par le théorème de la médiane dans le triangle $ABC$ : $AB^2 + AC^2 = 2\big(AH^2 + BH^2\big)$, avec $BH = \dfrac{BC}{2} = \dfrac{\sqrt{20}}{2} = \sqrt{5}$, soit $20 + 40 = 2(AH^2 + 5)$, d'où $AH^2 = 25$ et $AH = 5$ ✓.

**Partie B**

**4.** La relation $|z - (2 + i)| = \sqrt{5}$ exprime que la distance entre $M$ et le point d'affixe $2 + i$ est constante, égale à $\sqrt{5}$. C'est le cercle $\gamma$ de centre $P(2\,;\,1)$ et de rayon $\sqrt{5}$.

En coordonnées, avec $z = x + iy$ :

$$
|x + iy - (2 + i)| = \sqrt{5} \iff \sqrt{(x - 2)^2 + (y - 1)^2} = \sqrt{5} \iff (x - 2)^2 + (y - 1)^2 = 5.
$$

Vérification pour $B(4\,;\,2)$ : $(4 - 2)^2 + (2 - 1)^2 = 4 + 1 = 5$ ✓. Le point $B$ appartient bien à $\gamma$ — ce qui se voyait aussi directement : $PB = |z_B - (2+i)| = |2 + i| = \sqrt{5}$.

**Partie C**

**5.** On a $a = 2e^{i\pi/4}$, donc $|a| = 2$ et $\operatorname{Arg}(a) = \dfrac{\pi}{4}$ ; $b = 1 + i$.

Décomposition de $f(z) = az + b$ :
1. une **rotation d'angle $\dfrac{\pi}{4}$ autour de l'origine** (facteur $e^{i\pi/4}$) ;
2. une **homothétie de centre $O$ et de rapport $2$** (module $|a| = 2$) ;
3. une **translation du vecteur d'affixe $b = 1 + i$**.

C'est une **similitude directe** de rapport $2$ et d'angle $\dfrac{\pi}{4}$.

Image de $A$ : $z_A = 0$, donc

$$
f(0) = 2e^{i\pi/4} \times 0 + (1 + i) = 1 + i.
$$

L'image $A'$ de $A$ a pour affixe $1 + i$, soit $A'(1\,;\,1)$.

Image du cercle $\gamma$ : $\gamma$ a pour centre $P(2\,;\,1)$ (d'affixe $2 + i$) et pour rayon $\sqrt{5}$. L'image d'un cercle par $f(z) = az + b$ est un cercle de centre $f(P)$ et de rayon $|a| \times$ rayon :

$$
f(2 + i) = 2e^{i\pi/4}(2 + i) + (1 + i).
$$

Calculons $e^{i\pi/4}(2 + i) = \dfrac{\sqrt{2}}{2}(1 + i)(2 + i) = \dfrac{\sqrt{2}}{2}(2 + i + 2i + i^2) = \dfrac{\sqrt{2}}{2}(1 + 3i)$. Donc

$$
f(2 + i) = 2 \times \frac{\sqrt{2}}{2}(1 + 3i) + (1 + i) = \sqrt{2}(1 + 3i) + 1 + i = (1 + \sqrt{2}) + (1 + 3\sqrt{2})\,i.
$$

Le centre de $\mathcal{C}'$ a pour coordonnées $\left(1 + \sqrt{2}\,;\,1 + 3\sqrt{2}\right)$ et son rayon vaut $|a| \times \sqrt{5} = 2\sqrt{5}$.

Équation de $\mathcal{C}'$ :

$$
\left(x - 1 - \sqrt{2}\right)^2 + \left(y - 1 - 3\sqrt{2}\right)^2 = 20.
$$

:::remarque Barème indicatif (10 points)
Partie A : 5 points ($1{,}5 + 1{,}5 + 2$). Partie B : 2,5 points ($1{,}5 + 1$). Partie C : 2,5 points ($1{,}5$ pour la décomposition + $1$ pour le cercle image). Lire $|a|$ comme l'angle et $\operatorname{Arg}(a)$ comme le rapport annule la décomposition ; oublier de multiplier le rayon par $|a| = 2$ fait perdre la moitié de la question 5.
:::
