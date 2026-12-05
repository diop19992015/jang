## Loi de Coulomb

:::formule Force entre deux charges
$$
F = k \frac{|q_1 q_2|}{d^{2}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force | $F$ | $\\mathrm{N}$ |
| Charges | $q_1$, $q_2$ | $\\mathrm{C}$ |
| Distance | $d$ | $\\mathrm{m}$ |
| Constante de Coulomb | $k$ | $8{,}99 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2} \\cdot C^{-2}}$ |
:::

:::formule Conversions d’unités de charge
$$
1\ \mathrm{\mu C} = 10^{-6}\ \mathrm{C} \qquad 1\ \mathrm{nC} = 10^{-9}\ \mathrm{C} \qquad 1\ \mathrm{e} = 1{,}6 \times 10^{-19}\ \mathrm{C}
$$
:::

:::remarque Sens de la force
- Charges de **même signe** : force **répulsive**.
- Charges de **signes contraires** : force **attractive**.
- La formule donne la **valeur** ($F > 0$) : le sens se déduit des signes.
- Loi en $1/d^2$ : si $d$ triple, $F$ est divisée par 9.
:::

## Champ électrostatique

:::formule Définition et champ d’une charge
$$
\vec{E} = \frac{\vec{F}}{q_0} \qquad E = k\frac{|q|}{d^{2}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ | $\\mathrm{V \\cdot m^{-1}} = \\mathrm{N \\cdot C^{-1}}$ |
| Force | $\\mathrm{N}$ |
| Charge test | $\\mathrm{C}$ |
:::

:::formule Force dans un champ
$$
F = q_0 E
$$

Ex. : $q_0 = 2 \\times 10^{-9}\\ \\mathrm{C}$ dans $E = 900\\ \\mathrm{V \\cdot m^{-1}}$ :

$$
F = 2 \times 10^{-9} \times 900 = 1{,}8 \times 10^{-6}\ \mathrm{N}
$$
:::

:::formule Superposition vectorielle
$$
\vec{E}_{\text{total}} = \vec{E}_1 + \vec{E}_2 + \dots
$$

En un point aligné sur deux charges $+$ et $-$ : les champs s’**ajoutent** (même sens) entre les charges, s’**opposent** au-delà.
:::

:::remarque Propriétés du champ
- Indépendant de la charge test (créé par les charges sources).
- Dimension : $\\mathrm{V \\cdot m^{-1}}$ identique à $\\mathrm{N \\cdot C^{-1}}$.
- Autour d’une charge $+$ : radial sortant ; autour d’un $-$ : radial entrant.
:::

## Lignes de champ

:::formule Tableau des configurations
| Configuration | Lignes de champ |
| --- | --- |
| Charge ponctuelle $+$ | radiales **sortantes**, espacées en $1/d^2$ |
| Charge ponctuelle $-$ | radiales **entrantes** |
| Dipôle ($+$ et $-$) | du $+$ vers le $-$, croisement interdit |
| Condensateur plan | **parallèles et régulièrement espacées** (uniforme) |
| Conducteur au repos | nulles **à l’intérieur**, perpendiculaires à la surface |
:::

:::remarque Ce que dit la densité des lignes
Densité de lignes ∝ intensité de $E$ : là où les lignes se resserrent, le champ est plus fort (ex. près d’une charge ponctuelle). Entre les armatures d’un condensateur, densité constante → $E$ uniforme.
:::

## Champ uniforme

:::formule Champ uniforme
$$
E = \frac{U}{d}
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ | $\\mathrm{V \\cdot m^{-1}}$ |
| Tension | $U$ en $\\mathrm{V}$ |
| Distance entre armatures | $d$ en $\\mathrm{m}$ |
:::

:::formule Exemple type : condensateur plan
$U = 12\\ \\mathrm{V}$, $d = 2{,}0\\ \\mathrm{cm} = 0{,}02\\ \\mathrm{m}$ :

$$
E = \frac{12}{0{,}02} = 600\ \mathrm{V \cdot m^{-1}}
$$

Force sur un ion de charge $q = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$ :

$$
F = qE = 1{,}6 \times 10^{-19} \times 600 = 9{,}6 \times 10^{-17}\ \mathrm{N}
$$
:::

:::remarque Contrôle rapide
- $F = k|q_1q_2|/d^2$ : vérifier l’ordre de grandeur ($10^9 \\times 10^{-6} \\times 10^{-6} / 10^{-2} \\sim 10^{-1}\\ \\mathrm{N}$).
- $E = F/q_0$ : unités cohérentes ($\\mathrm{N/C} = \\mathrm{V \\cdot m^{-1}}$).
- $E = U/d$ : $d$ doit être en mètres (cm → $\\times 10^{-2}$).
- Si $d$ est divisé par 2 : $F$ est multipliée par 4 (loi en $1/d^2$).
- Les lignes de champ ne partent jamais d’une charge négative.
:::
