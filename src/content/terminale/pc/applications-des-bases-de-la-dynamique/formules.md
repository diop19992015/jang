## Mouvement dans le champ de pesanteur

:::formule Chute libre (axe vers le bas, $v_0 = 0$)
$$
a = g, \qquad v(t) = g\,t, \qquad y(t) = \frac{1}{2}g\,t^{2}, \qquad v^{2} = 2\,g\,y
$$

Durée de chute d’une hauteur $h$ :
$$
t = \sqrt{\frac{2h}{g}}
$$
:::

:::formule Tir vertical (axe vers le haut)
$$
v(t) = v_0 - g\,t, \qquad y(t) = v_0 t - \frac{1}{2}g t^{2}
$$

$$
H_{\max} = \frac{v_0^{2}}{2g}, \qquad
t_{\text{montée}} = \frac{v_0}{g}, \qquad
t_{\text{total}} = \frac{2v_0}{g}
$$
:::

## Mouvement parabolique

:::formule Équations horaires ($\theta$ = angle avec l’horizontale)
$$
v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta
$$

$$
x(t) = v_0\cos\theta \cdot t, \qquad
y(t) = v_0\sin\theta \cdot t - \frac{1}{2}g t^{2}
$$

$$
y(x) = x\tan\theta - \frac{g\,x^{2}}{2v_0^{2}\cos^{2}\theta}
$$
:::

:::formule Portée et durée
$$
T = \frac{2v_0\sin\theta}{g}, \qquad
D = \frac{v_0^{2}\sin 2\theta}{g}, \qquad D_{\max} = \frac{v_0^{2}}{g} \ (\theta = 45°)
$$

Vitesse finale : $v = \sqrt{v_x^2 + v_y^2}$ avec $v_x = v_0\cos\theta$ constant.
:::

:::remarque Valeurs utiles
$\sin 30° = 0{,}5$, $\cos 30° = 0{,}866$, $\sin 45° = \cos 45° = 0{,}707$, $\sin 60° = 0{,}866$. On calcule d’abord $v_x$ et $v_y$ séparément, puis $v = \sqrt{v_x^2 + v_y^2}$.

Flèche : $h_{\max} = \dfrac{v_0^2\sin^2\theta}{2g}$.
:::

## Particule chargée dans un champ électrique uniforme

:::formule Force et accélération
$$
\vec{F} = q\,\vec{E}, \qquad
\vec{a} = \frac{q\vec{E}}{m}
$$

| Grandeur | Unité SI |
| --- | --- |
| $q$ | C |
| $E$ | V·m$^{-1}$ (= N·C$^{-1}$) |
| $F$ | N |
| $m_e$ (électron) | $9{,}11\times10^{-31}$ kg |
| $m_p$ (proton) | $1{,}67\times10^{-27}$ kg |
:::

:::formule Passage au champ de pesanteur
Le mouvement d’une charge dans un champ uniforme se traite comme un projectile, en remplaçant $g$ par $a = qE/m$ :

$$
x = v_0 t, \qquad y = \frac{1}{2}\frac{qE}{m}t^{2}
$$

Électron lancé horizontalement dans un condensateur de longueur $L$ :
$$
t = \frac{L}{v_0}, \qquad
y = \frac{eE L^{2}}{2m_e v_0^{2}}
$$

Champ entre deux plaques : $E = U/d$. Déviation sur un écran à la distance $D$ du milieu des plaques : $Y = \dfrac{eELD}{m_ev_0^2}$.

Accélération par une tension $U$ (départ au repos) : $\tfrac{1}{2}mv^2 = |q|U$.
:::

:::remarque Signe de la charge
Si $q > 0$, la force est dans le sens de $\vec{E}$ ; si $q < 0$ (électron), elle est opposée à $\vec{E}$. Le sens de la déviation change, pas la méthode.
:::

## Plan incliné

:::formule Projection (plan d’angle $\alpha$, frottement $f = \mu N$)
$$
N = mg\cos\alpha, \qquad f = \mu\,mg\cos\alpha
$$

$$
a_{\text{descente}} = g(\sin\alpha - \mu\cos\alpha)
\qquad
a_{\text{montée}} = -g(\sin\alpha + \mu\cos\alpha)
$$

Glissement : $\tan\alpha > \mu$. Immobilisé : $\tan\alpha \leq \mu$.
:::

## Mouvement circulaire uniforme

:::formule Relations cinématiques
$$
v = \omega r, \qquad
\omega = \frac{2\pi}{T} = 2\pi f, \qquad
T = \frac{2\pi r}{v}
$$

$$
\sum F_{\text{radial}} = m\frac{v^{2}}{r} = m\omega^{2}r
\qquad (\text{dirigée vers le centre})
$$
:::

:::formule Applications
| Situation | Équation |
| --- | --- |
| Virage, adhérence | $\mu mg \geq m v^2/r \Rightarrow v_{\max} = \sqrt{\mu g r}$ |
| Piste inclinée d’angle $\alpha$ | $\tan\alpha = v^{2}/(rg)$ |
| Satellite d’orbite $r$ | $G\dfrac{Mm}{r^{2}} = m\dfrac{v^{2}}{r}$ |
| Pendule conique, angle $\alpha$ | $\tan\alpha = \dfrac{v^{2}}{rg}$ |
| Centrifugeuse de rayon $r$ à $\omega$ | $a_c = \omega^{2} r$ |
:::

:::remarque Ordre de grandeur
Sur Terre, $g = 9{,}81$ m·s$^{-2}$ : une accélération centripète de $10\,g$ correspond à $a_c \approx 98$ m·s$^{-2}$, soit un pilote d’aviation soumis à de fortes contraintes. Toujours comparer le résultat à $g$ pour juger de sa vraisemblance.
:::
