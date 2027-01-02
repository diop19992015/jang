## Constantes

:::formule Constantes à connaître
| Grandeur | Symbole | Valeur | Unité |
| --- | --- | --- | --- |
| Constante de gravitation | $G$ | $6{,}67 \times 10^{-11}$ | $\text{N·m}^2\text{·kg}^{-2}$ |
| Rayon terrestre | $R_T$ | $6{,}37 \times 10^{6}$ | m |
| Masse terrestre | $M_T$ | $5{,}97 \times 10^{24}$ | kg |
| Produit $GM_T$ | — | $3{,}98 \times 10^{14}$ | m³·s$^{-2}$ |
| Pesanteur à la surface | $g_0$ | 9,81 | m·s$^{-2}$ |
| Vitesse de libération terrestre | $v_{\text{lib}}$ | $1{,}12 \times 10^{4}$ | m·s$^{-1}$ |
:::

## Loi de la gravitation et champ

:::formule Attraction entre deux masses
$$
F = G\,\frac{m_1 m_2}{r^{2}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $F$ | N |
| $m_1$, $m_2$ | kg |
| $r$ | m |
:::

:::formule Champ gravitationnel
$$
\|\vec{g}\| = G\,\frac{M}{r^{2}}
\qquad
\vec{F} = m\,\vec{g}
$$

$$
g(h) = g_0\,\frac{R_T^{2}}{(R_T+h)^{2}} \qquad \text{et} \qquad
g(\text{à la surface}) = \frac{GM}{R^{2}}
$$
:::

:::remarque Comparaison de champs
- Surface de la Terre : $9{,}81$ m·s$^{-2}$
- Surface de la Lune : $1{,}6$ m·s$^{-2}$
- Surface du Soleil : $274$ m·s$^{-2}$
- À 400 km d’altitude : $8{,}7$ m·s$^{-2}$

À 400 km d’altitude, le champ est encore proche de celui du sol : les astronautes flottent parce qu’ils sont en chute libre avec leur station, pas parce que le champ est nul.
:::

## Satellites

:::formule Orbite circulaire
$$
G\frac{Mm}{r^{2}} = m\frac{v^{2}}{r}
\;\Rightarrow\;
\boxed{v = \sqrt{\frac{GM}{r}}}
$$

$$
T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^{3}}{GM}}
\;\Rightarrow\;
\boxed{T^{2} = \frac{4\pi^{2}}{GM}\,r^{3}}
$$
:::

:::formule Tableau des orbites terrestres
| Orbite | $r$ | $T$ | $v$ |
| --- | --- | --- | --- |
| Orbite basse (ISS, $h = 400$ km) | $6{,}77 \times 10^{6}$ m | ≈ 93 min | ≈ 7,7 km·s$^{-1}$ |
| Observation ($h = 500$ km) | $6{,}87 \times 10^{6}$ m | ≈ 95 min | ≈ 7,6 km·s$^{-1}$ |
| Géostationnaire ($h = 35\,800$ km) | $4{,}22 \times 10^{7}$ m | 24 h | ≈ 3,1 km·s$^{-1}$ |
:::

:::formule Calcul de l’altitude géostationnaire
$$
r^{3} = \frac{GM\,T^{2}}{4\pi^{2}}
\Rightarrow r = \sqrt[3]{\frac{3{,}98 \times 10^{14} \times (8{,}64 \times 10^{4})^{2}}{39{,}5}} = 4{,}22 \times 10^{7} \ \text{m}
$$
$$
h = r - R_T = 4{,}22 \times 10^{7} - 6{,}37 \times 10^{6} = 3{,}58 \times 10^{7} \ \text{m} = 35\,800 \ \text{km}
$$
:::

## Énergie et vitesse de libération

:::formule Vitesse de libération
$$
v_{\text{lib}} = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}
$$

Pour la Terre : $v_{\text{lib}} = \sqrt{2 \times 9{,}81 \times 6{,}37 \times 10^{6}} = 1{,}12 \times 10^{4}$ m·s$^{-1} = 11{,}2$ km·s$^{-1}$.
:::

:::formule Énergie mécanique d’un satellite
$$
E = \frac{1}{2}mv^{2} - \frac{GMm}{r} = -\frac{GMm}{2r}
$$

L’énergie est **négative** : le satellite est lié à l’astre. Pour quitter l’orbite, il faut lui apporter de l’énergie (accélération).
:::

:::remarque Troisième loi de Kepler — vérification numérique
Pour la Terre autour du Soleil : $r = 1{,}50 \times 10^{11}$ m, $T = 3{,}16 \times 10^{7}$ s.
$$
\frac{T^{2}}{r^{3}} = \frac{(3{,}16 \times 10^{7})^{2}}{(1{,}50 \times 10^{11})^{3}} = 2{,}9 \times 10^{-19} \ \text{s}^2\text{·m}^{-3}
$$
et $\dfrac{4\pi^{2}}{GM_{\text{Soleil}}} = 3{,}0 \times 10^{-19}$ s²·m$^{-3}$ : les deux valeurs concordent, ce qui valide la loi.
:::
