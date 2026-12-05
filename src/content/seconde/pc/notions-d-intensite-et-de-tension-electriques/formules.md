## Intensité et charge

:::formule Intensité du courant
$$
I = \frac{Q}{\Delta t}
$$

| Grandeur | Symbole | Unité SI | Autres unités |
| --- | --- | --- | --- |
| Intensité | $I$ | ampère ($\mathrm{A}$) | $1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$ · $1\ \mathrm{\mu A} = 10^{-6}\ \mathrm{A}$ |
| Charge | $Q$ | coulomb ($\mathrm{C}$) | $1\ \mathrm{mC} = 10^{-3}\ \mathrm{C}$ |
| Durée | $\Delta t$ | seconde ($\mathrm{s}$) | $1\ \mathrm{min} = 60\ \mathrm{s}$ |
:::

:::formule Formules déduites
$$
Q = I \cdot \Delta t \qquad \qquad \Delta t = \frac{Q}{I}
$$

Ex. : $I = 2\ \mathrm{A}$ pendant $30\ \mathrm{s}$ → $Q = 2 \times 30 = 60\ \mathrm{C}$.
:::

## Tension et énergie

:::formule Tension électrique
$$
U_{AB} = \frac{W_{AB}}{Q}
$$

| Grandeur | Symbole | Unité SI | Autres unités |
| --- | --- | --- | --- |
| Tension | $U_{AB}$ | volt ($\mathrm{V}$) | $1\ \mathrm{mV} = 10^{-3}\ \mathrm{V}$ · $1\ \mathrm{kV} = 10^{3}\ \mathrm{V}$ |
| Travail / énergie | $W_{AB}$ | joule ($\mathrm{J}$) | $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$ |
| Charge | $Q$ | coulomb ($\mathrm{C}$) | — |
:::

:::formule Formules déduites
$$
W_{AB} = U_{AB} \cdot Q \qquad \qquad Q = \frac{W_{AB}}{U_{AB}}
$$

Ex. : $U = 230\ \mathrm{V}$ et $Q = 10\ \mathrm{C}$ → $W = 230 \times 10 = 2300\ \mathrm{J}$.
:::

:::remarque Ordres de grandeur de tension
| Source | Tension |
| --- | --- |
| Pile AA | $1{,}5\ \mathrm{V}$ |
| USB / téléphone | $5\ \mathrm{V}$ |
| Automobile | $12\ \mathrm{V}$ |
| Secteur (Sénégal, $50\ \mathrm{Hz}$) | $230\ \mathrm{V}$ |
| Ligne haute tension | $\geq 60\ 000\ \mathrm{V}$ |
:::

## Résistance et loi d’Ohm

:::formule Résistance
$$
R = \frac{U}{I}
$$

| Grandeur | Symbole | Unité SI | Repère |
| --- | --- | --- | --- |
| Résistance | $R$ | ohm ($\Omega$) | $1\ \Omega = 1\ \mathrm{V/A}$ |

Autres unités : $1\ \mathrm{k\Omega} = 10^{3}\ \Omega$ · $1\ \mathrm{M\Omega} = 10^{6}\ \Omega$.
:::

:::formule Loi d’Ohm
$$
U = R \cdot I
$$

| Ce qu’on cherche | Formule | Unités à utiliser |
| --- | --- | --- |
| Tension | $U = R \cdot I$ | $\Omega \times \mathrm{A} = \mathrm{V}$ |
| Intensité | $I = U/R$ | $\mathrm{V} / \Omega = \mathrm{A}$ |
| Résistance | $R = U/I$ | $\mathrm{V} / \mathrm{A} = \Omega$ |
:::

:::formule Caractéristique $U = f(I)$
- Le résistor est **ohmique** : droite passant par l’**origine**.
- **Pente de la droite = R** :

$$
R = \frac{\Delta U}{\Delta I} = \frac{U_2 - U_1}{I_2 - I_1}
$$

Ex. : points $(0{,}1\ \mathrm{A};\,2\ \mathrm{V})$ et $(0{,}4\ \mathrm{A};\,8\ \mathrm{V})$ → $R = (8-2)/(0{,}4-0{,}1) = 6/0{,}3 = 20\ \Omega$.
:::

:::remarque Attention aux unités des axes
Si l’axe des intensités est gradué en $\mathrm{mA}$ : convertir **avant** tout calcul ($I = 50\ \mathrm{mA} = 0{,}05\ \mathrm{A}$). Une pente lue en $\mathrm{V/mA}$ vaut en réalité des $\mathrm{k\Omega}$ : $R = \Delta U / (\Delta I \times 10^{-3})$.
:::

## Oscilloscope

:::formule Formules de lecture
$$
U = n_V \times (\text{déviation verticale}) \times k \qquad
T = n_t \times (\text{base de temps})
$$

- $n_V$ : nombre de divisions **verticales** occupées par la forme (ou entre zéro et crête) ;
- $n_t$ : nombre de divisions **horizontales** pour une période ;
- $k$ : facteur de la sonde ($k = 1$ ou $k = 10$).
:::

:::formule Période et fréquence
$$
f = \frac{1}{T} \qquad T = \frac{1}{f}
$$

| Grandeur | Unité | Exemple |
| --- | --- | --- |
| Période $T$ | seconde ($\mathrm{s}$) | secteur : $T = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}$ |
| Fréquence $f$ | hertz ($\mathrm{Hz}$), $1\ \mathrm{Hz} = 1\ \mathrm{s^{-1}}$ | secteur : $f = 50\ \mathrm{Hz}$ |
:::

:::formule Tensions lues sur une sinusoïde
| Grandeur | Relation |
| --- | --- |
| Amplitude (crête) $U_p$ | $U_p = U_{CC}/2$ |
| Tension crête-créte $U_{CC}$ | $U_{CC} = 2\,U_p$ |

$U_{CC}$ : du bas au haut de la forme · amplitude : du zéro au sommet.
:::

## Choix du calibre

:::formule Règle de lecture
$$
U_{\text{mesurée}} = \frac{\text{graduation lue}}{\text{nombre total de graduations}} \times \text{calibre}
$$

Ex. : aiguille à 9 graduations sur 30, calibre $60\ \mathrm{V}$ → $U = (9/30) \times 60 = 18\ \mathrm{V}$.
:::

:::remarque Règle du calibre
Prendre le calibre **le plus proche mais supérieur** à la valeur estimée ; sinon partir du **plus grand** puis redescendre. Dépasser le calibre abîme l’appareil (aiguille en butée).
:::
