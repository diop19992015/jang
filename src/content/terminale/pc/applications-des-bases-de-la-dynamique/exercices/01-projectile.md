---
titre: Projectile : portée et vitesse finale
difficulte: 1
type: entrainement
indices:
  - Décompose $v_0$ en $v_0\cos\theta$ et $v_0\sin\theta$.
  - Le temps de vol est donné par le retour au niveau du lancer ($y = 0$).
  - Reconstitue la vitesse finale avec le théorème de Pythagore.
---

## Énoncé

Un ballon est lancé depuis le sol avec une vitesse $v_0 = 15$ m·s$^{-1}$ faisant un angle $\theta = 37°$ avec l’horizontale. On prend $g = 9{,}81$ m·s$^{-2}$ et $\sin 37° = 0{,}60$, $\cos 37° = 0{,}80$.

1. Décomposer la vitesse initiale en ses composantes horizontale et verticale.
2. Calculer la durée de vol du ballon.
3. Calculer la portée du ballon.
4. Déterminer la vitesse du ballon au moment de la retombée, et son angle avec l’horizontale.

## Solution

**1. Décomposition de la vitesse initiale.**

$$
v_{0x} = v_0\cos\theta = 15 \times 0{,}80 = 12 \ \text{m·s}^{-1}
$$
$$
v_{0y} = v_0\sin\theta = 15 \times 0{,}60 = 9{,}0 \ \text{m·s}^{-1}
$$

La composante horizontale reste constante tout au long du mouvement, car aucune force n’agit sur l’axe $Ox$.

**2. Durée de vol.**

Le mobile revient au niveau du lancer pour $y = 0$ :
$$
y(t) = v_{0y}\,t - \frac{1}{2}g t^{2} = 0 \Rightarrow t\left(9{,}0 - 4{,}905\,t\right) = 0
$$

Hors solution $t = 0$ (lancement) :
$$
t = \frac{9{,}0}{4{,}905} = 1{,}83 \ \text{s}
$$

**3. Portée.**

$$
D = v_{0x} \times t = 12 \times 1{,}83 = 22{,}0 \ \text{m}
$$

Le ballon retombe à **22,0 m** du point de lancement.

**4. Vitesse finale.**

Composante horizontale inchangée : $v_x = 12$ m·s$^{-1}$.
Composante verticale à la retombée, par symétrie du mouvement :
$$
v_y = v_{0y} - g\,t = 9{,}0 - 9{,}81 \times 1{,}83 = -9{,}0 \ \text{m·s}^{-1}
$$
(négative : le mobile descend).

Intensité de la vitesse :
$$
v = \sqrt{v_x^{2} + v_y^{2}} = \sqrt{12^{2} + 9{,}0^{2}} = \sqrt{144 + 81} = \sqrt{225} = 15 \ \text{m·s}^{-1}
$$

Angle avec l’horizontale :
$$
\tan\alpha = \frac{|v_y|}{v_x} = \frac{9{,}0}{12} = 0{,}75 \Rightarrow \alpha = 37°
$$

La vitesse finale a la **même intensité et le même angle** que la vitesse initiale, mais dirigée vers le bas : c’est la symétrie du mouvement parabolique dans le cas sans frottement.

:::remarque Contrôle de cohérence
Le fait de retrouver $v = v_0 = 15$ m·s$^{-1}$ est normal : sans frottement, l’énergie est conservée au retour au même niveau.
:::
