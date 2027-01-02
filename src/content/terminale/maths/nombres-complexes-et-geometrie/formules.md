## Affixes

:::formule Affixe d'un vecteur
$$
z_{\vec{AB}} = z_B - z_A
$$
:::

:::formule Distances et points remarquables
$$
AB = |z_B - z_A|, \qquad z_M = \frac{z_A + z_B}{2}, \qquad z_G = \frac{z_A + z_B + z_C}{3} \ \text{(centre de gravité)}
$$
:::

:::formule Module et argument du quotient
$$
\left|\frac{z_C - z_A}{z_B - z_A}\right| = \frac{AC}{AB}, \qquad \arg\frac{z_C - z_A}{z_B - z_A} = (\vec{AB}\,,\,\vec{AC}) \ (\text{mod } 2\pi)
$$
:::

:::formule Égalité de vecteurs
$$
\vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D
$$
:::

:::remarque Translation
Si $T$ est la translation du vecteur d'affixe $c$, l'image $M'$ de $M$ a pour affixe $z_{M'} = z_M + c$.
:::

## Alignement et configurations

:::formule Critère d'alignement
$A$, $B$, $C$ alignés ($z_B \neq z_A$) $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$.
:::

:::formule Triangle rectangle
$$
ABC \text{ rectangle en } A \iff \vec{AB} \cdot \vec{AC} = 0 \iff \operatorname{Re}\big(z_{\vec{AB}}\,\overline{z_{\vec{AC}}}\big) = 0
$$
:::

:::formule Triangle isocèle
$$
ABC \text{ isocèle en } A \iff |z_B - z_A| = |z_C - z_A|
$$
:::

:::formule Cercle
$$
|z - a| = r
$$

Lieu des points $M$ d'affixe $z$ à distance $r$ du point d'affixe $a$ : cercle de centre $a$ et rayon $r$.
:::

:::formule Médiatrice
$$
|z - z_A| = |z - z_B|
$$

Lieu des points équidistants de $A$ et $B$ : médiatrice du segment $[AB]$.
:::

:::remarque Équidistance et lieu
Pour transformer $|z - a| = |z - b|$ en équation cartésienne, on peut développer les modules via $z\overline{z} = |z|^2$ : les termes $|z|^2$ se simplifient et l'on obtient une équation **linéaire** en $x$ et $y$ (équation d'une droite).
:::

## Similitudes planes directes

:::formule Forme générale
$$
f(z) = az + b, \qquad a \in \mathbb{C}^*, \ b \in \mathbb{C}
$$

Avec $a = \rho\,e^{i\varphi}$ : rotation d'angle $\varphi$ autour de $O$, puis homothétie de rapport $\rho$, puis translation du vecteur $b$.
:::

:::formule Lecture des coefficients
$$
|a| = \text{rapport}, \qquad \operatorname{Arg}(a) = \text{angle de rotation}, \qquad b = \text{translation}
$$
:::

:::formule Point fixe
Si $a \neq 1$ :
$$
z^* = \frac{b}{1 - a}
$$

C'est le centre de la rotation combinée (quand $|a| = 1$) ou de la similitude.
:::

:::formule Cas particuliers
- $a = 1$ : translation du vecteur $b$ ;
- $a$ réel, $a \neq 1$ : homothétie de rapport $a$ et de centre $\dfrac{b}{1-a}$ ;
- $|a| = 1$, $a \neq 1$ : rotation d'angle $\operatorname{Arg}(a)$ et de centre $\dfrac{b}{1-a}$ ;
- $a = e^{i\varphi}$ et $b = 0$ : rotation d'angle $\varphi$ autour de l'origine ;
- $a = -1$ : symétrie centrale de centre $\dfrac{b}{2}$ ($f(z) = b - z$).
:::

:::formule Écritures avec le centre $\omega$
$$
\text{rotation : } z' - \omega = e^{i\theta}(z - \omega), \qquad \text{homothétie : } z' - \omega = k(z - \omega)
$$
:::

:::formule Image d'une figure par $f(z) = az + b$
- Cercle de centre $C$ et rayon $r$ : cercle de centre $f(C)$ et rayon $|a|\,r$ ;
- segment $[AB]$ : segment $[f(A)f(B)]$, longueur multipliée par $|a|$ ;
- angles orientés conservés.
:::

:::remarque Lire $f(z) = 2iz + 1$
$|2i| = 2$ et $\operatorname{Arg}(2i) = \dfrac{\pi}{2}$ : rapport $2$, angle $\dfrac{\pi}{2}$, translation $1$. Point fixe : $\dfrac{1}{1 - 2i} = \dfrac{1 + 2i}{5}$. Ce n'est **pas** une simple rotation, le rapport n'est pas $1$.
:::

## À mémoriser absolument

- Affixe de $\vec{AB}$ : $z_B - z_A$ (arrivée moins départ).
- $AB = |z_B - z_A|$ ; milieu $= \dfrac{z_A + z_B}{2}$.
- Alignement : quotient des affixes des vecteurs **réel**.
- $|z - a| = r$ : cercle ; $|z - z_A| = |z - z_B|$ : médiatrice.
- $f(z) = az + b$ : $|a|$ = rapport, $\operatorname{Arg}(a)$ = angle, $b$ = translation ; point fixe $\dfrac{b}{1-a}$.
- Image d'un cercle : centre $f(C)$, rayon multiplié par $|a|$.
