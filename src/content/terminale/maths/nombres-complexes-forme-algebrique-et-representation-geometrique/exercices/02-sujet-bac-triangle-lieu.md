---
titre: Sujet type BAC — Triangle, quotients et lieu de points
difficulte: 3
type: bac
annee: 2023
indices:
  - Le produit scalaire se calcule avec AB⃗ · AC⃗ = Re(z_AB × conj(z_AC)).
  - Pour diviser, multiplie par le conjugué du dénominateur ; pour |z1/z2|, utilise |z1|/|z2|.
  - |z − a| = r est un cercle de centre a et de rayon r : mets le résultat sous cette forme.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(2\,;\,1)$, $B(6\,;\,3)$ et $C(0\,;\,5)$, d'affixes respectives $z_A = 2+i$, $z_B = 6+3i$ et $z_C = 5i$.

**Partie A — Nature du triangle $ABC$**

1. Donner les affixes des vecteurs $\vec{AB}$ et $\vec{AC}$, puis calculer le produit scalaire $\vec{AB} \cdot \vec{AC}$ à l'aide de ces affixes.
2. En déduire la nature du triangle $ABC$ et calculer les longueurs $AB$ et $AC$.
3. Déterminer les coordonnées du milieu $M$ du segment $[BC]$ et vérifier que $AM = \dfrac{BC}{2}$.

**Partie B — Calculs algébriques**

4. Écrire $z = \dfrac{1}{1+i}$ sous forme algébrique.
5. Écrire $w = \dfrac{3+4i}{1+i}$ sous forme algébrique puis calculer $|w|$.

**Partie C — Lieu de points**

6. Soit $\gamma$ le lieu des points $N$ d'affixe $z$ vérifiant $|z - (2+i)| = 2\sqrt{5}$. Écrire l'équation cartésienne de $\gamma$ et vérifier que le point $B$ appartient à $\gamma$.

## Solution

**Partie A**

**1.** Par « arrivée moins départ » :

$$
z_{\vec{AB}} = z_B - z_A = (6+3i) - (2+i) = 4 + 2i, \qquad
z_{\vec{AC}} = z_C - z_A = 5i - (2+i) = -2 + 4i.
$$

Le produit scalaire se lit dans la partie réelle du produit du premier par le conjugué du second :

$$
\vec{AB} \cdot \vec{AC} = \operatorname{Re}\big(z_{\vec{AB}} \times \overline{z_{\vec{AC}}}\big) = \operatorname{Re}\big((4+2i)(-2-4i)\big).
$$

On développe : $(4+2i)(-2-4i) = -8 - 16i - 4i - 8i^2 = -8 - 20i + 8 = -20i$. Donc

$$
\vec{AB} \cdot \vec{AC} = \operatorname{Re}(-20i) = 0.
$$

(On retrouve le résultat avec les coordonnées : $4 \times (-2) + 2 \times 4 = -8 + 8 = 0$.)

**2.** Le produit scalaire étant nul et aucun vecteur n'étant nul, les vecteurs $\vec{AB}$ et $\vec{AC}$ sont **orthogonaux** : le triangle $ABC$ est **rectangle en $A$**.

Longueurs :

$$
AB = |4+2i| = \sqrt{16+4} = \sqrt{20} = 2\sqrt{5}, \qquad AC = |-2+4i| = \sqrt{4+16} = \sqrt{20} = 2\sqrt{5}.
$$

Les deux côtés de l'angle droit étant égaux, $ABC$ est un triangle **rectangle isocèle en $A$**.

**3.** Le milieu de $[BC]$ a pour affixe la moyenne des affixes de $B$ et $C$ :

$$
z_M = \frac{z_B + z_C}{2} = \frac{(6+3i) + 5i}{2} = \frac{6+8i}{2} = 3 + 4i,
$$

soit $M(3\,;\,4)$. Calculons $AM$ et $BC$ :

$$
AM = |z_M - z_A| = |(3+4i)-(2+i)| = |1+3i| = \sqrt{1+9} = \sqrt{10},
$$

$$
BC = |z_C - z_B| = |5i - (6+3i)| = |-6+2i| = \sqrt{36+4} = \sqrt{40} = 2\sqrt{10}.
$$

Donc effectivement $AM = \sqrt{10} = \dfrac{2\sqrt{10}}{2} = \dfrac{BC}{2}$ : c'est la propriété classique de la **médiane de l'hypoténuse** dans un triangle rectangle, qui mesure la moitié de l'hypoténuse.

**Partie B**

**4.** On multiplie numérateur et dénominateur par le conjugué du dénominateur $1+i$, qui est $1-i$ :

$$
z = \frac{1}{1+i} = \frac{1-i}{(1+i)(1-i)} = \frac{1-i}{1+1} = \frac{1}{2} - \frac{i}{2}.
$$

**5.** De même :

$$
w = \frac{3+4i}{1+i} = \frac{(3+4i)(1-i)}{(1+i)(1-i)} = \frac{3 - 3i + 4i - 4i^2}{2} = \frac{3 + i + 4}{2} = \frac{7+i}{2} = \frac{7}{2} + \frac{i}{2}.
$$

Pour le module, on utilise $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$ :

$$
|w| = \frac{|3+4i|}{|1+i|} = \frac{\sqrt{9+16}}{\sqrt{1+1}} = \frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} \approx 3{,}54.
$$

Vérification directe : $|w| = \sqrt{\dfrac{49}{4} + \dfrac{1}{4}} = \sqrt{\dfrac{50}{4}} = \dfrac{5\sqrt{2}}{2}$.

**Partie C**

**6.** La relation $|z - (2+i)| = 2\sqrt{5}$ exprime que la distance entre le point d'affixe $z$ et le point $A$ d'affixe $2+i$ est constante, égale à $2\sqrt{5}$. C'est le cercle $\gamma$ de centre $A(2\,;\,1)$ et de rayon $2\sqrt{5}$.

En coordonnées, avec $z = x+iy$ :

$$
|x + iy - (2+i)| = 2\sqrt{5} \iff \sqrt{(x-2)^2 + (y-1)^2} = 2\sqrt{5} \iff (x-2)^2 + (y-1)^2 = 20.
$$

Vérification pour $B(6\,;\,3)$ : $(6-2)^2 + (3-1)^2 = 16 + 4 = 20$. Le point $B$ appartient bien à $\gamma$ — ce qui se voyait aussi directement puisque $AB = 2\sqrt{5}$ est le rayon.

:::remarque Barème indicatif (10 points)
Partie A : 6 points ($2 + 2 + 2$). Partie B : 3 points ($1{,}5 + 1{,}5$). Partie C : 1 point. L'absence de justification du produit scalaire nul (« rectangle sans preuve ») coûte la moitié des points de la question 2 ; ne pas mettre l'équation sous la forme $(x-2)^2+(y-1)^2 = 20$ fait perdre la question 6.
:::
