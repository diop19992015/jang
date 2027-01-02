## Définitions et relations vectorielles

:::formule Vecteur position
$$
\vec{OM}(t) = x(t)\,\vec{i}
$$
:::

:::formule Vecteur vitesse
$$
\vec{v}(t) = \frac{d\vec{OM}}{dt} = v_x(t)\,\vec{i} \qquad v = |v_x|
$$
:::

:::formule Vecteur accélération
$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = a_x(t)\,\vec{i}
$$
:::

:::formule Vitesse moyenne
$$
v_{\text{moy}} = \frac{x(t_2)-x(t_1)}{t_2-t_1}
$$
:::

## Mouvement rectiligne uniforme

:::formule MRU
$$
a = 0 \qquad v = v_0 \qquad x(t)=v_0\,t+x_0
$$
:::

## Mouvement rectiligne uniformément varié

:::formule MRUV
$$
a = \text{constante}
$$
$$
v_x(t) = a\,t+v_0
$$
$$
x(t) = \frac{1}{2}a\,t^2+v_0\,t+x_0
$$
:::

:::formule Relation indépendante du temps
$$
v_x^2-v_0^2 = 2a\,(x-x_0)
$$
:::

:::formule Vitesse moyenne en MRUV
$$
v_{\text{moy}} = \frac{v_0+v}{2}
$$
(valable uniquement lorsque l'accélération est constante)
:::

## Chute libre

:::formule Sans vitesse initiale, axe vers le bas
$$
a=g \qquad v(t)=g\,t \qquad z(t)=\frac{1}{2}g\,t^2
$$
:::

:::formule Durée et vitesse de chute depuis une hauteur $h$
$$
t=\sqrt{\frac{2h}{g}} \qquad v=\sqrt{2gh}
$$
:::

:::formule Avec vitesse initiale $v_0$
$$
v(t)=v_0+g\,t \qquad z(t)=v_0\,t+\frac{1}{2}g\,t^2
$$
:::

## Mouvement circulaire uniforme

:::formule Période, fréquence, vitesse angulaire
$$
f=\frac{1}{T} \qquad \omega=\frac{2\pi}{T}=2\pi f \qquad v=R\,\omega=\frac{2\pi R}{T}
$$
:::

:::formule Accélération centripète
$$
a=\frac{v^2}{R}=R\,\omega^2
$$
:::

## Mouvement rectiligne sinusoïdal

:::formule Équations
$$
x = X_m\cos(\omega t + \varphi) \qquad v_x = -X_m\,\omega\sin(\omega t + \varphi) \qquad a_x = -\omega^2 x
$$
$$
T = \frac{2\pi}{\omega} \qquad v_{\max} = X_m\,\omega
$$
:::

## Repère de Frenet

:::formule Composantes de l'accélération
$$
\vec{a} = \frac{dv}{dt}\,\vec{u}_t + \frac{v^2}{\rho}\,\vec{u}_n
$$
Mouvement uniforme : $a_t = 0$ ; mouvement rectiligne : $a_n = 0$.
:::

## Conversions

| De | Vers | Opération |
| --- | --- | --- |
| km·h⁻¹ | m·s⁻¹ | diviser par $3{,}6$ |
| m·s⁻¹ | km·h⁻¹ | multiplier par $3{,}6$ |
| min | s | multiplier par $60$ |
| h | s | multiplier par $3600$ |

## Repères de calcul

- $g \approx 9{,}8$ m·s⁻² (ou $10$ m·s⁻² pour simplifier).
- Un mouvement est accéléré si $a$ et $v$ ont le même signe, retardé sinon.
- L'accélération d'un mouvement circulaire uniforme n'est jamais nulle : sa direction change.
