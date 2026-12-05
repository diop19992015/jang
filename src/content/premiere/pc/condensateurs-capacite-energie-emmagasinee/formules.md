## Capacité et charge

:::formule Définition de la capacité
$$
C = \frac{Q}{U} \qquad \Leftrightarrow \qquad Q = C U \qquad \Leftrightarrow \qquad U = \frac{Q}{C}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Capacité | $C$ | $\\mathrm{F}$ (farad) |
| Charge | $Q$ | $\\mathrm{C}$ |
| Tension | $U$ | $\\mathrm{V}$ |
:::

:::formule Conversions de capacité
$$
1\ \mathrm{F} = 10^{6}\ \mathrm{\mu F} = 10^{9}\ \mathrm{nF} = 10^{12}\ \mathrm{pF}
$$

Ex. : $C = 220\\ \\mathrm{\\mu F} = 2{,}2 \\times 10^{-4}\\ \\mathrm{F}$ ; sous $U = 9\\ \\mathrm{V}$ :

$$
Q = CU = 2{,}2 \times 10^{-4} \times 9 = 2{,}0 \times 10^{-3}\ \mathrm{C} = 2{,}0\ \mathrm{mC}
$$
:::

:::formule Condensateur plan
$$
C = \varepsilon_0 \frac{S}{d} \qquad \varepsilon_0 = 8{,}85 \times 10^{-12}\ \mathrm{F \cdot m^{-1}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $S$ (surface des armatures) | $\\mathrm{m^{2}}$ |
| $d$ (distance entre armatures) | $\\mathrm{m}$ |
| $C$ | $\\mathrm{F}$ |

Avec diélectrique : $C = \\varepsilon_0 \\varepsilon_r S/d$ ($\\varepsilon_r > 1$).
:::

## Charge et décharge

:::formule Constante de temps
$$
\tau = R C \qquad (\Omega \times F = s)
$$

| Phase | Loi | Repères |
| --- | --- | --- |
| Charge | $Q(t) = Q_{\\text{max}}(1 - e^{-t/\\tau})$ | $t = \\tau$ : 63 % ; $t = 5\\tau$ : > 99 % |
| Décharge | $Q(t) = Q_{\\text{max}}e^{-t/\\tau}$ | $t = \\tau$ : 37 % restants ; $t = 5\\tau$ : ~0 |
:::

:::formule Exemple de constante de temps
$R = 20\\ \\mathrm{k\\Omega} = 2 \\times 10^{4}\\ \\mathrm{\\Omega}$, $C = 50\\ \\mathrm{\\mu F} = 5 \\times 10^{-5}\\ \\mathrm{F}$ :

$$
\tau = RC = 2 \times 10^{4} \times 5 \times 10^{-5} = 1{,}0\ \mathrm{s}
$$

Charge complète en environ $5\\ \\mathrm{s}$.
:::

:::remarque Formes des courbes
- **Charge** : courbe partant de 0, croissante, dont la pente **décroît** (asymptote vers $Q_{\\text{max}}$).
- **Décharge** : courbe décroissante exponentielle (asymptote vers 0).
- Jamais de segment droit : toute tracée « en biais » est fausse au BAC.
:::

## Énergie emmagasinée

:::formule Les trois écritures de l’énergie
$$
E = \frac{1}{2} C U^{2} = \frac{Q^{2}}{2C} = \frac{1}{2} Q U
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ | $\\mathrm{J}$ |
| $C$ | $\\mathrm{F}$ |
| $U$ | $\\mathrm{V}$ |
| $Q$ | $\\mathrm{C}$ |
:::

:::formule Exemples de calcul
- $C = 10\\ \\mathrm{\\mu F}$ sous $U = 100\\ \\mathrm{V}$ :

$$
E = \frac{1}{2} \times 10 \times 10^{-6} \times 100^{2} = 5 \times 10^{-6} \times 10\,000 = 0{,}05\ \mathrm{J}
$$

- $C = 470\\ \\mathrm{\\mu F}$ sous $U = 12\\ \\mathrm{V}$ :

$$
E = \frac{1}{2} \times 4{,}7 \times 10^{-4} \times 144 = 3{,}4 \times 10^{-2}\ \mathrm{J}
$$
:::

:::remarque Puissance et rapidité
Le condensateur libère son énergie $\\frac{1}{2}CU^2$ en un temps très court : sa **puissance** instantanée est donc élevée (flash, allumage). En revanche son énergie totale ($\\sim 10^{-2}\\ \\mathrm{J}$) reste faible face à une batterie ($\\sim 10^{4}\\ \\mathrm{J}$).
:::

## Contrôles rapides

:::remarque Vérifications et ordres de grandeur
- $Q = CU$ : $1\\ \\mathrm{\\mu F}$ sous $1\\ \\mathrm{V}$ → $1\\ \\mathrm{\\mu C}$ (c’est tout).
- $\\tau = RC$ : $1\\ \\mathrm{M\\Omega} \\times 1\\ \\mathrm{\\mu F} = 1\\ \\mathrm{s}$.
- $E = \\frac{1}{2}CU^2$ : si $U$ double, $E$ est **quadruplé** (carré !).
- Si $C$ est doublé à $U$ fixé : $Q$ double et $E$ double.
- Unités : $\\mathrm{F \\cdot V = C}$ et $\\mathrm{F \\cdot V^{2} = J}$ ✓.
- Dans un circuit RC : la tension du condensateur ne peut pas changer instantanément (continuité).
:::
