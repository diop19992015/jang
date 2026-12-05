---
titre: Forme algébrique, module et affixes
difficulte: 1
type: entrainement
indices:
  - Pour diviser deux complexes, multiplie numérateur et dénominateur par le conjugué du dénominateur.
  - Le module se calcule avec |z| = √(x² + y²).
  - Pour la géométrie : affixe de AB⃗ = z_B − z_A ; milieu = moyenne des affixes.
---

## Énoncé

**Partie A — Forme algébrique et module**

1. Écrire sous forme algébrique :
   - $(2+3i)(4-i)$ ;
   - $\dfrac{1}{2-i}$ ;
   - $i^3$.

2. Soit $z = -5 + 12i$. Calculer $|z|$ puis vérifier la relation $z\,\overline{z} = |z|^2$.

3. Déterminer le réel $k$ tel que le complexe $w = (1+2i)(k+i)$ soit un réel, puis donner la valeur de $w$ pour cet $k$.

**Partie B — Affixes et géométrie**

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(2\,;\,1)$, $B(6\,;\,3)$ et $C(0\,;\,5)$.

4. Donner les affixes des vecteurs $\vec{AB}$ et $\vec{AC}$.
5. Calculer les longueurs $AB$ et $AC$.
6. Déterminer l'affixe du milieu $M$ du segment $[BC]$, puis calculer $AM$.
7. Le lieu des points $M'$ d'affixe $z$ tels que $|z - (2+i)| = 3$ est-il un cercle ? Si oui, en donner le centre et le rayon.

## Solution

**Partie A**

**1.** On développe puis on utilise $i^2 = -1$ :

$$
(2+3i)(4-i) = 8 - 2i + 12i - 3i^2 = 8 + 10i + 3 = 11 + 10i.
$$

Pour la division, on multiplie par le conjugué du dénominateur :

$$
\frac{1}{2-i} = \frac{2+i}{(2-i)(2+i)} = \frac{2+i}{4+1} = \frac{2+i}{5} = \frac{2}{5} + \frac{i}{5}.
$$

Enfin $i^3 = i^2 \times i = -i$.

**2.** Le module de $z = -5+12i$ vaut

$$
|z| = \sqrt{(-5)^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13.
$$

Le conjugué est $\overline{z} = -5 - 12i$, donc

$$
z\,\overline{z} = (-5+12i)(-5-12i) = 25 + 60i - 60i - 144i^2 = 25 + 144 = 169 = 13^2 = |z|^2.
$$

La relation $z\overline{z} = |z|^2$ est bien vérifiée.

**3.** On développe en utilisant $i^2 = -1$ :

$$
w = (1+2i)(k+i) = k + i + 2ki + 2i^2 = (k - 2) + i(1 + 2k).
$$

Le complexe $w$ est réel si et seulement si sa partie imaginaire est nulle :

$$
1 + 2k = 0 \iff k = -\frac{1}{2}.
$$

Pour cette valeur, $w = \left(-\dfrac{1}{2} - 2\right) + 0i = -\dfrac{5}{2}$, qui est bien un réel.

:::remarque Méthode
Pour décider si un complexe est réel, on regarde sa partie imaginaire (ou l'on compare $w$ et $\overline{w}$) : $w \in \mathbb{R} \iff \operatorname{Im}(w) = 0 \iff \overline{w} = w$.
:::

**Partie B**

**4.** Les affixes des points sont $z_A = 2+i$, $z_B = 6+3i$ et $z_C = 5i$. Par « arrivée moins départ » :

$$
z_{\vec{AB}} = z_B - z_A = (6+3i) - (2+i) = 4 + 2i,
$$

$$
z_{\vec{AC}} = z_C - z_A = 5i - (2+i) = -2 + 4i.
$$

**5.** Les longueurs sont les modules des affixes des vecteurs :

$$
AB = |4+2i| = \sqrt{16+4} = \sqrt{20} = 2\sqrt{5}, \qquad AC = |-2+4i| = \sqrt{4+16} = \sqrt{20} = 2\sqrt{5}.
$$

Le triangle $ABC$ est donc **isocèle** en $A$.

**6.** L'affixe du milieu de $[BC]$ est la moyenne des affixes de $B$ et $C$ :

$$
z_M = \frac{z_B + z_C}{2} = \frac{(6+3i) + 5i}{2} = \frac{6+8i}{2} = 3 + 4i,
$$

soit $M(3\,;\,4)$. Alors

$$
AM = |z_M - z_A| = |(3+4i) - (2+i)| = |1+3i| = \sqrt{1+9} = \sqrt{10}.
$$

On remarque que $BC = |z_C - z_B| = |5i - (6+3i)| = |-6+2i| = \sqrt{36+4} = 2\sqrt{10}$, donc bien $AM = \dfrac{BC}{2}$.

**7.** Le lieu des points $M'$ d'affixe $z$ vérifiant $|z - (2+i)| = 3$ s'interprète comme l'ensemble des points à distance **constante** $3$ du point d'affixe $2+i$, c'est-à-dire $A(2\,;\,1)$. C'est donc le **cercle** $\mathcal{C}$ de centre $A(2\,;\,1)$ et de rayon $3$.

En coordonnées, $|z - (2+i)| = 3$ se réécrit $\sqrt{(x-2)^2 + (y-1)^2} = 3$, soit $(x-2)^2 + (y-1)^2 = 9$.
