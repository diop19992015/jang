## Forme algébrique

:::formule Définition
$$
z = x + i\,y \qquad i^2 = -1, \qquad \operatorname{Re}(z) = x, \quad \operatorname{Im}(z) = y
$$
:::

:::formule Égalité de deux complexes
$$
x + i\,y = u + i\,v \iff x = u \text{ et } y = v
$$
:::

:::formule Addition et multiplication
$$
(x+iy) + (u+iv) = (x+u) + i(y+v)
$$

$$
(x+iy)(u+iv) = (xu - yv) + i(xv + yu)
$$
:::

:::remarque Division d'un complexe
Pour diviser, on multiplie numérateur et dénominateur par le conjugué du dénominateur :

$$
\frac{z_1}{z_2} = \frac{z_1\,\overline{z_2}}{|z_2|^2} \qquad (z_2 \neq 0)
$$
:::

:::formule Puissances de $i$
$$
i^2 = -1, \qquad i^3 = -i, \qquad i^4 = 1, \qquad i^{4k+r} = i^r
$$
:::

## Conjugué

:::formule Définition
$$
\overline{x + i\,y} = x - i\,y
$$
:::

:::formule Propriétés
$$
\overline{\overline{z}} = z, \qquad \overline{z_1 + z_2} = \overline{z_1} + \overline{z_2}, \qquad \overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}
$$

$$
z + \overline{z} = 2\operatorname{Re}(z), \qquad z - \overline{z} = 2i\operatorname{Im}(z)
$$

- $z \in \mathbb{R} \iff \overline{z} = z$ ;
- $z$ purement imaginaire $\iff \overline{z} = -z$.
:::

## Module

:::formule Définition et identité fondamentale
$$
|z| = \sqrt{x^2 + y^2}, \qquad z\,\overline{z} = |z|^2
$$
:::

:::formule Propriétés multiplicatives
$$
|z_1 z_2| = |z_1|\,|z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad |\overline{z}| = |z|
$$
:::

:::formule Inégalité triangulaire
$$
|z_1 + z_2| \leq |z_1| + |z_2|
$$
:::

:::remarque Cas particuliers utiles
- $|z| = 0 \iff z = 0$ ;
- $|\lambda z| = |\lambda|\,|z|$ pour tout réel $\lambda$ ;
- $|z_1 - z_2|$ est la **distance** entre les points d'affixes $z_1$ et $z_2$.
:::

## Affixes et géométrie

:::formule Affixe d'un vecteur
$$
z_{\vec{AB}} = z_B - z_A
$$
:::

:::formule Distances et points remarquables
$$
AB = |z_B - z_A|, \qquad z_M = \frac{z_A + z_B}{2} \text{ (milieu de } [AB]), \qquad z_G = \frac{z_A+z_B+z_C}{3} \text{ (centre de gravité)}
$$
:::

:::formule Cercle
$$
|z - a| = r
$$

Lieu des points $M$ d'affixe $z$ à distance $r$ du point $C$ d'affixe $a$ : cercle de centre $C$ et rayon $r$.
:::

:::formule Translation
Si $T$ est la translation du vecteur d'affixe $c$ :
$$
z_{M'} = z_M + c
$$
:::

:::formule Alignement
$A$, $B$, $C$ alignés (avec $z_B \neq z_A$) $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$.
:::

## À mémoriser absolument

- $i^2 = -1$ : toujours l'appliquer avant de conclure sur la nature d'un résultat.
- La partie imaginaire de $z$ est un **réel**.
- $z\overline{z} = |z|^2$ : la clé des divisions et des équations avec module.
- Affixe de $\vec{AB}$ : $z_B - z_A$ (arrivée moins départ).
- $|z-a| = r$ se lit immédiatement comme un cercle.
