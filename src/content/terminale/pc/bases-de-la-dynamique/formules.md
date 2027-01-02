## Loi fondamentale de la dynamique

:::formule Dans un référentiel galiléen
$$
\sum \vec{F} = m\,\vec{a}
$$

| Grandeur | Symbole | Unité SI | Unité associée |
| --- | --- | --- | --- |
| Force | $F$ | newton | $\text{kg} \cdot \text{m} \cdot \text{s}^{-2}$ |
| Masse | $m$ | kilogramme | kg |
| Accélération | $a$ | m·s$^{-2}$ | — |
| Vitesse | $v$ | m·s$^{-1}$ | — |
| Pesanteur | $g$ | m·s$^{-2}$ | 9,81 (ou 10) |
:::

:::formule Poids
$$
\vec{P} = m\,\vec{g}, \qquad \|\vec{P}\| = m \times 9{,}81 \ (\text{N})
$$
:::

:::formule Action-réaction
$$
\vec{F}_{A \to B} = -\vec{F}_{B \to A}
$$
Même droite d’action, intensités égales, sens opposés, **deux corps différents**.
:::

## Frottements et forces de contact

:::formule Frottement solide
$$
f = \mu\,N
$$

| Grandeur | Unité |
| --- | --- |
| $f$ (frottement) | N |
| $N$ (réaction normale) | N |
| $\mu$ (coefficient) | sans unité |

Valeurs indicatives : $\mu_{\text{roue-sur-route}} \approx 0{,}7$ ; $\mu_{\text{bois-sur-bois}} \approx 0{,}3$ ; $\mu_{\text{glace}} \approx 0{,}05$.
:::

:::formule Plan incliné d’angle $\alpha$
$$
N = mg\cos\alpha, \qquad f_{\max} = \mu\,mg\cos\alpha
$$

$$
a_{\text{sans frottement}} = g\sin\alpha, \qquad
a_{\text{descente avec frottement}} = g(\sin\alpha - \mu\cos\alpha)
$$

Le bloc glisse si $\tan\alpha > \mu$.
:::

:::remarque Cas particuliers
- Plan horizontal sans autre force verticale : $N = mg$ et $f = \mu mg$.
- Objet plaqué contre un mur vertical par une force horizontale $F$ : $N = F$ (le poids n’intervient pas dans $N$).
- Plan incliné, axe vers le haut : $a_x = -g(\sin\alpha - \mu\cos\alpha)$ si le bloc descend, $a_x = -g(\sin\alpha + \mu\cos\alpha)$ s’il monte.
:::

## Systèmes et centre d’inertie

:::formule Théorème du centre d’inertie
$$
\sum \vec{F}_{\text{ext}} = M\,\vec{a}_G
$$
:::

:::formule Deux blocs reliés par une corde (table + poulie)
$$
a = \frac{m_2\,g}{m_1 + m_2}
\qquad\qquad
T = \frac{m_1 m_2}{m_1+m_2}\,g
$$

Avec frottement $\mu$ sur le bloc $m_1$ :
$$
a = \frac{m_2\,g - \mu\,m_1\,g}{m_1+m_2}
$$
:::

:::remarque Chute libre d’un corps étendu
Quelle que soit sa forme ou sa rotation, le centre d’inertie $G$ tombe comme un point matériel :
$$
\sum \vec{F}_{\text{ext}} = M\vec{g} \Rightarrow \vec{a}_G = \vec{g}
$$
En l’absence de frottements, tous les corps tombent donc avec la même accélération, quelle que soit leur masse (expérience attribuée à Galilée).
:::

## Projection de la loi fondamentale

:::formule Sur les axes $Ox$ et $Oy$
$$
\sum F_x = m\,a_x, \qquad \sum F_y = m\,a_y
$$

**Mouvement rectiligne uniformément varié** (forces constantes) :
$$
a = \frac{\sum F_x}{m}, \qquad v(t) = v_0 + a\,t, \qquad x(t) = x_0 + v_0 t + \frac{1}{2} a t^2
$$
:::

:::formule En chute verticale (axe vers le bas)
$$
mg - f = m\,a
$$

Sans frottement : $a = g$ et $v(t) = g t$.

Avec un frottement fluide $f = kv$ : la vitesse limite, atteinte quand $a = 0$, vaut $v_\ell = \dfrac{mg}{k}$ (poussée d’Archimède négligée).
:::

:::remarque Vérification dimensionnelle
$[F] = \text{kg} \cdot \text{m} \cdot \text{s}^{-2} = [m][a]$ : toujours vérifier que les deux côtés de l’équation ont la même dimension, et que le résultat final est en newtons.
:::
