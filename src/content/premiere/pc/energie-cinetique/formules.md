## Énergie cinétique en translation

:::formule Énergie cinétique
$$
E_{c} = \frac{1}{2} m \, v^{2}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Énergie cinétique | $E_c$ | joule ($\mathrm{J}$) |
| Masse | $m$ | kilogramme ($\mathrm{kg}$) |
| Vitesse | $v$ | $\mathrm{m \cdot s^{-1}}$ |

$1\ \mathrm{J} = 1\ \mathrm{kg \cdot m^{2} \cdot s^{-2}}$.
:::

:::formule Formules déduites
$$
v = \sqrt{\frac{2 E_{c}}{m}} \qquad m = \frac{2 E_{c}}{v^{2}}
$$

Ex. : $m = 2\ \mathrm{kg}$, $v = 3\ \mathrm{m \cdot s^{-1}}$ → $E_c = \frac{1}{2} \times 2 \times 9 = 9\ \mathrm{J}$.
:::

:::remarque Repères numériques
| Situation | $E_c$ |
| --- | --- |
| Balle de $0{,}5\ \mathrm{kg}$ à $10\ \mathrm{m \cdot s^{-1}}$ | $25\ \mathrm{J}$ |
| Voiture $1000\ \mathrm{kg}$ à $72\ \mathrm{km/h}$ ($20\ \mathrm{m \cdot s^{-1}}$) | $200\ \mathrm{kJ}$ |
| Élève de $50\ \mathrm{kg}$ en marchant ($1{,}4\ \mathrm{m \cdot s^{-1}}$) | $\approx 49\ \mathrm{J}$ |
:::

## Énergie cinétique de rotation

:::formule Rotation
$$
E_{c,\text{rot}} = \frac{1}{2} I \, \omega^{2}
$$

- $I$ : moment d’inertie en $\mathrm{kg \cdot m^{2}}$.
- $\omega$ : vitesse angulaire en $\mathrm{rad \cdot s^{-1}}$.
:::

:::formule Moments d’inertie à mémoriser
| Solide | Axe | Moment d’inertie $I$ |
| --- | --- | --- |
| Disque / cylindre de masse $m$, rayon $R$ | axe de symétrie | $\dfrac{m R^{2}}{2}$ |
| Tige fine de masse $m$, longueur $L$ | axe central perpendiculaire | $\dfrac{m L^{2}}{12}$ |
| Tige fine | axe en une extrémité | $\dfrac{m L^{2}}{3}$ |
| Sphère pleine de masse $m$, rayon $R$ | axe central | $\dfrac{2 m R^{2}}{5}$ |
| Masse ponctuelle $m$ | à distance $r$ | $m r^{2}$ |
:::

:::formule Vitesse angulaire et lien $v = r\omega$
$$
\omega = 2 \pi f = \frac{2 \pi}{T} \qquad v = r \, \omega
$$

- $f$ : fréquence en $\mathrm{Hz}$, $T$ : période en $\mathrm{s}$.
- Ex. : $f = 50\ \mathrm{Hz}$ → $\omega = 314\ \mathrm{rad \cdot s^{-1}}$.
:::

:::formule Énergie cinétique totale d’une roue
$$
E_{c,\text{tot}} = \underbrace{\frac{1}{2} m v^{2}}_{\text{translation}} + \underbrace{\frac{1}{2} I \omega^{2}}_{\text{rotation}}
$$
:::

## Théorème de l’énergie cinétique

:::formule Théorème
$$
W_{\text{total}} = \Delta E_{c} = \frac{1}{2} m \, v_{f}^{2} - \frac{1}{2} m \, v_{i}^{2}
$$

| Situation | $W_{\text{total}}$ | Effet |
| --- | --- | --- |
| Accélération | $> 0$ | $E_c$ augmente |
| Freinage | $< 0$ | $E_c$ diminue |
| Vitesse constante | $= 0$ | $E_c$ constante |
:::

:::formule Équation complète avec plusieurs forces
$$
W_{\text{traction}} + W_{\text{frottements}} + W_{P} = \Delta E_{c}
$$

Ex. : traction de $500\ \mathrm{N}$ sur $100\ \mathrm{m}$ et frottements de $-200\ \mathrm{J}$ :

$$
\Delta E_{c} = 500 \times 100 - 200 = 49\,800\ \mathrm{J}
$$
:::

:::remarque Énergie cinétique et énergie
Le théorème dit : **le travail est l’énergie échangée par un déplacement**. $W > 0$ : la force injecte de l’énergie (elle devient $E_c$). $W < 0$ : le mobile en perd (freinage, chaleur).
:::

## Conversions et contrôles

:::formule Conversions utiles
| Grandeur | Conversion |
| --- | --- |
| Vitesse | $1\ \mathrm{km/h} = \frac{1}{3{,}6}\ \mathrm{m \cdot s^{-1}}$ ; $72\ \mathrm{km/h} = 20\ \mathrm{m \cdot s^{-1}}$ |
| Énergie | $1\ \mathrm{kJ} = 1000\ \mathrm{J}$ ; $1\ \mathrm{MJ} = 10^{6}\ \mathrm{J}$ |
| Moment d’inertie | $1\ \mathrm{kg \cdot m^{2}}$ |
| Vitesse angulaire | $1\ \mathrm{rad \cdot s^{-1}} = 60/(2\pi)\ \mathrm{tr/min} \approx 9{,}55\ \mathrm{tr/min}$ |
:::

:::remarque Contrôle rapide
- $[m v^2] = \mathrm{kg \cdot m^{2} \cdot s^{-2}} = \mathrm{J}$ ✓.
- $[I \omega^2] = \mathrm{kg \cdot m^{2} \cdot s^{-2}} = \mathrm{J}$ ✓.
- $E_c$ ne peut pas être négative : si un calcul donne $E_c < 0$, il y a une erreur de signe ou de formule.
- Un résultat de $2 \times 10^{5}\ \mathrm{J}$ pour une voiture à $20\ \mathrm{m \cdot s^{-1}}$ est plausible ; $2 \times 10^{3}\ \mathrm{J}$ serait suspect (facteur 100).
:::
