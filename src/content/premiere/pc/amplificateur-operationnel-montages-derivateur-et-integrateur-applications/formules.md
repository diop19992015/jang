## Amplificateur idéal et régimes

:::formule Propriétés de l’amplificateur idéal
$$
I_+ = I_- = 0 \qquad V_+ = V_- \ (\text{en boucle fermée})
$$

| Grandeur | Idéal | Remarque |
| --- | --- | --- |
| Courant d’entrée | $0$ | impédance infinie |
| Tension différentielle | $0$ | règle des potentiels |
| Gain en boucle ouverte | $+\\infty$ | imposé par la contre-réaction |
| Sortie | bornée par $\\pm E$ | jamais au-delà des alimentations |
:::

:::formule Régime de fonctionnement
$$
|V_S| < E \Rightarrow \text{linéaire} \qquad |V_S| \geq E \Rightarrow V_S = \pm E \ (\text{saturé})
$$

En saturation, les formules de gain ne s’appliquent plus.
:::

## Montages amplificateurs

:::formule Gain de l’inverseur
$$
A_v = \frac{V_S}{V_e} = -\frac{R_2}{R_1}
$$

Ex. : $R_1 = 20\\ \\mathrm{k\\Omega}$, $R_2 = 100\\ \\mathrm{k\\Omega}$ :

$$
A_v = -\frac{100}{20} = -5 \qquad V_e = 0{,}5\ \mathrm{V} \Rightarrow V_S = -2{,}5\ \mathrm{V}
$$
:::

:::formule Gain du non inverseur
$$
A_v = \frac{V_S}{V_e} = 1 + \frac{R_2}{R_1}
$$

Ex. : $R_1 = 10\\ \\mathrm{k\\Omega}$, $R_2 = 40\\ \\mathrm{k\\Omega}$ :

$$
A_v = 1 + \frac{40}{10} = 5 \qquad V_e = 0{,}5\ \mathrm{V} \Rightarrow V_S = 2{,}5\ \mathrm{V}
$$
:::

:::remarque Comparaison des montages
| | Inverseur | Non inverseur |
| --- | --- | --- |
| Entrée | $E_-$ | $E_+$ |
| Gain | $-R_2/R_1$ (peut être $< 1$) | $1 + R_2/R_1 \\geq 1$ |
| Phase | inverse ($180\\degree$) | conservée |
| Impédance d’entrée | finie ($R_1$) | très élevée |
:::

## Dérivateur et intégrateur

:::formule Montage dérivateur (condensateur en entrée)
$$
V_S = -R_2 C \frac{dV_e}{dt}
$$

| Grandeur | Unité SI |
| --- | --- |
| $R_2$ | $\\mathrm{\\Omega}$ |
| $C$ | $\\mathrm{F}$ |
| $dV_e/dt$ | $\\mathrm{V \\cdot s^{-1}}$ |
| $V_S$ | $\\mathrm{V}$ |
:::

:::formule Montage intégrateur (condensateur en contre-réaction)
$$
V_S = -\frac{1}{R_1 C}\int V_e\, dt
$$

| Grandeur | Unité SI |
| --- | --- |
| $R_1$ | $\\mathrm{\\Omega}$ |
| $C$ | $\\mathrm{F}$ |
| $\\int V_e dt$ | $\\mathrm{V \\cdot s}$ |
| $V_S$ | $\\mathrm{V}$ |
:::

:::formule Constante de temps
$$
\tau = R C \qquad (\Omega \times F = s)
$$

Ex. : $R = 100\\ \\mathrm{k\\Omega}$, $C = 10\\ \\mathrm{\\mu F}$ :

$$
\tau = 10^{5} \times 10^{-5} = 1{,}0\ \mathrm{s}
$$
:::

:::remarque Ce que « fait » chaque montage
- **Dérivateur** : met en évidence les **variations rapides** (fronts, pics) ; une rampe d’entrée donne un plateau en sortie (dérivée constante).
- **Intégrateur** : calcule l’**aire sous la courbe** ; une impulsion d’entrée donne un signal croissant puis décroissant (forme du signal traité).
- **Amplificateurs** : augmentent l’amplitude ($|A_v| > 1$) sans changer la forme (hors saturation).
:::

## Contrôles rapides

:::remarque Vérifications
- Gain sans unité : $V_S = A_vV_e$ doit donner une tension en volts.
- Saturation : si $E = \\pm 15\\ \\mathrm{V}$ et que $A_vV_e = -25\\ \\mathrm{V}$, alors $V_S = -15\\ \\mathrm{V}$.
- $\\tau = RC$ : $1\\ \\mathrm{M\\Omega} \\times 1\\ \\mathrm{\\mu F} = 1\\ \\mathrm{s}$.
- Dérivée d’une tension constante = 0 : sortie nulle (pas de variation → pas de signal dérivé).
- Intégrale d’une tension nulle = constante : la sortie ne change pas.
- Toujours convertir $\\mathrm{k\\Omega} \\to \\mathrm{\\Omega}$ et $\\mathrm{\\mu F} \\to \\mathrm{F}$ avant $\\tau$ ou les gains.
:::
