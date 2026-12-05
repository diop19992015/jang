## Travail d’une force

:::formule Travail d’une force constante
$$
W = \vec{F} \cdot \vec{d} = F \, d \, \cos\theta
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Travail | $W$ | joule ($\mathrm{J}$) |
| Force | $F$ | newton ($\mathrm{N}$) |
| Déplacement | $d$ | mètre ($\mathrm{m}$) |
| Angle $\vec{F}$ / $\vec{d}$ | $\theta$ | $\degree$ ou $\mathrm{rad}$ |

$1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.
:::

:::formule Cas particuliers
| Angle | $\cos\theta$ | Travail | Nature |
| --- | --- | --- | --- |
| $0\degree$ | $1$ | $+Fd$ | moteur |
| $60\degree$ | $0{,}5$ | $+0{,}5 Fd$ | moteur |
| $90\degree$ | $0$ | $0$ | nul |
| $180\degree$ | $-1$ | $-Fd$ | résistant |
:::

:::remarque Propriétés
- $W$ est une **grandeur algébrique** (signe obligatoire).
- Travail nul : force perpendiculaire au déplacement (poids pendant une marche horizontale, tension d’une corde d’un pendule).
- Le travail dépend du **chemin** pour les forces non conservative (frottements), pas pour le poids.
:::

## Travail du poids

:::formule Travail du poids
$$
W_{P} = - m \, g \, (z_f - z_i) = m \, g \, (z_i - z_f)
$$

| Situation | $\Delta z$ | $W_P$ |
| --- | --- | --- |
| Montée | $> 0$ | négatif (résistant) |
| Descente | $< 0$ | positif (moteur) |
| Aller-retour | $0$ | $0$ |
:::

:::formule Puissance du poids
$$
P_{P} = \frac{W_{P}}{\Delta t} = - m \, g \, v_z
$$

$v_z$ : vitesse verticale en $\mathrm{m \cdot s^{-1}}$.
:::

## Puissance

:::formule Puissance moyenne et instantanée
$$
\overline{P} = \frac{W}{\Delta t} \qquad P = \frac{dW}{dt}
$$

- $\overline{P}$ : puissance moyenne en $\mathrm{W}$.
- $W$ en $\mathrm{J}$, $\Delta t$ en $\mathrm{s}$.
- $1\ \mathrm{W} = 1\ \mathrm{J/s} = 1\ \mathrm{N \cdot m \cdot s^{-1}}$.
:::

:::formule Puissance d’une force motrice
$$
P = F \, v
$$

- $F$ : force motrice en $\mathrm{N}$, $v$ : vitesse en $\mathrm{m \cdot s^{-1}}$.
- Ex. : $F = 400\ \mathrm{N}$ à $v = 25\ \mathrm{m \cdot s^{-1}}$ → $P = 10\,000\ \mathrm{W} = 10\ \mathrm{kW}$.
:::

:::formule Énergie échangée à partir de la puissance
$$
W = P \cdot \Delta t
$$

Ex. : une pompe de $750\ \mathrm{W}$ fonctionne $2\ \mathrm{h} = 7200\ \mathrm{s}$ :

$$
W = 750 \times 7200 = 5{,}4 \times 10^{6}\ \mathrm{J} = 5{,}4\ \mathrm{MJ}
$$
:::

:::remarque Conversions d’unités
| Grandeur | Unité | Conversion |
| --- | --- | --- |
| Travail | $\mathrm{J}$ | $1\ \mathrm{kJ} = 1000\ \mathrm{J}$, $1\ \mathrm{MJ} = 10^{6}\ \mathrm{J}$ |
| Puissance | $\mathrm{W}$ | $1\ \mathrm{kW} = 1000\ \mathrm{W}$, $1\ \mathrm{CV} \approx 736\ \mathrm{W}$ |
| Temps | $\mathrm{s}$ | $1\ \mathrm{h} = 3600\ \mathrm{s}$, $1\ \mathrm{min} = 60\ \mathrm{s}$ |
| Vitesse | $\mathrm{m \cdot s^{-1}}$ | $1\ \mathrm{km/h} = \frac{1}{3{,}6}\ \mathrm{m \cdot s^{-1}} \approx 0{,}28\ \mathrm{m \cdot s^{-1}}$ |
:::

:::remarque Contrôle rapide
- $[F \times d] = \mathrm{N \cdot m} = \mathrm{J}$ ✓.
- $[W / t] = \mathrm{J/s} = \mathrm{W}$ ✓.
- $[F \times v] = \mathrm{N \cdot m \cdot s^{-1}} = \mathrm{W}$ ✓.
- Un travail de $10\ \mathrm{kJ}$ avec $P = 2\ \mathrm{kW}$ donne $\Delta t = W/P = 5\ \mathrm{s}$.
:::
