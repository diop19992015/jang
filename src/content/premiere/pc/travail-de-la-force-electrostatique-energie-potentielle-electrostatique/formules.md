## Travail de la force électrostatique

:::formule Travail en champ uniforme
$$
W_{A \rightarrow B} = F \cdot x \cdot \cos\theta = q_0 E x \cos\theta
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Travail | $W$ | $\\mathrm{J}$ |
| Charge | $q_0$ | $\\mathrm{C}$ |
| Champ | $E$ | $\\mathrm{V \\cdot m^{-1}}$ |
| Déplacement | $x$ | $\\mathrm{m}$ |
| Angle $\\vec{F}, \\vec{x}$ | $\\theta$ | $\\mathrm{rad}$ ou $\\degree$ |
:::

:::remarque Signes du travail
| Situation | Angle | $W$ | Rôle |
| --- | --- | --- | --- |
| Force et déplacement de même sens | $\\theta = 0$ | $W > 0$ | force **motrice** (accélère) |
| Angle droit | $\\theta = 90\\degree$ | $W = 0$ | aucun travail |
| Sens contraires | $\\theta = 180\\degree$ | $W < 0$ | force **résistante** (freine) |
:::

## Potentiel et différence de potentiel

:::formule Définitions
$$
V = \frac{E_p}{q_0} \qquad U_{AB} = V_A - V_B = \frac{W_{A \rightarrow B}}{q_0}
$$

| Grandeur | Unité SI | Définition |
| --- | --- | --- |
| Potentiel $V$ | $\\mathrm{V}$ | énergie potentielle par unité de charge |
| Tension $U_{AB}$ | $\\mathrm{V}$ | différence $V_A - V_B$ |
| Travail | $\\mathrm{J}$ | $W_{A \\rightarrow B} = q_0 U_{AB}$ |
:::

:::formule Énergie potentielle électrostatique
$$
E_p = q_0 V \qquad (\mathrm{J})
$$

Travail et énergie potentielle :

$$
W_{A \rightarrow B} = E_{p,A} - E_{p,B} = q_0(V_A - V_B)
$$
:::

:::formule Champ uniforme et tension
$$
U = E \cdot x \qquad (x \text{ parallèle au champ})
$$

Conséquence : $E = U/d$ (condensateur plan). Ex. : $E = 500\\ \\mathrm{V \\cdot m^{-1}}$ sur $x = 0{,}02\\ \\mathrm{m}$ → $U = 10\\ \\mathrm{V}$.
:::

:::remarque Lecture physique de $U_{AB}$
- $U_{AB} > 0$ : $V_A > V_B$ : la charge positive perd de l’énergie potentielle en allant de A à B (elle accélère).
- $U_{AB} < 0$ : il faudrait fournir du travail pour amener la charge de A à B.
- Le volt est défini par $1\\ \\mathrm{V} = 1\\ \\mathrm{J \\cdot C^{-1}}$.
:::

## Conservation de l’énergie et électronvolt

:::formule Bilan énergétique d’une charge
$$
q_0 V_A + \frac{1}{2}m_0 v_A^{2} = q_0 V_B + \frac{1}{2}m_0 v_B^{2}
$$

Électron accéléré entre deux armatures sous tension $U$ (repos initial) :

$$
e U = \frac{1}{2} m_e v^{2} \Rightarrow v = \sqrt{\frac{2 e U}{m_e}}
$$
:::

:::formule Conversion en électronvolt
$$
1\ \mathrm{eV} = 1{,}6 \times 10^{-19}\ \mathrm{J}
$$

| Énergie en $\\mathrm{J}$ | Division par $1{,}6 \\times 10^{-19}$ | Énergie en $\\mathrm{eV}$ |
| --- | --- | --- |
| $1{,}6 \\times 10^{-19}\\ \\mathrm{J}$ | → | $1\\ \\mathrm{eV}$ |
| $4{,}0 \\times 10^{-18}\\ \\mathrm{J}$ | → | $25\\ \\mathrm{eV}$ |
| $3{,}2 \\times 10^{-10}\\ \\mathrm{J}$ | → | $2 \\times 10^{9}\\ \\mathrm{eV} = 2\\ \\mathrm{GeV}$ |

Astuce : une charge $n \\cdot e$ sous $U$ volts gagne $nU$ **eV**.
:::

:::remarque Contrôle rapide
- $W = q_0Ex$ : si $q_0 = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$, $E = 10^{3}\\ \\mathrm{V \\cdot m^{-1}}$, $x = 10^{-2}\\ \\mathrm{m}$ → $W = 1{,}6 \\times 10^{-18}\\ \\mathrm{J} = 10\\ \\mathrm{eV}$.
- $U = W/q_0$ : vérifier que $1\\ \\mathrm{J/C} = 1\\ \\mathrm{V}$.
- La force électrostatique est conservative : $W$ identique pour tout chemin reliant A et B.
- $eV = \\frac{1}{2}m_ev^2$ : l’ordre de grandeur de $v$ est $10^{6}\\ \\mathrm{m \\cdot s^{-1}}$ pour $U \\sim 100\\ \\mathrm{V}$.
:::
