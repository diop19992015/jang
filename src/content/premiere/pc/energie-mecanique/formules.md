## Énergie potentielle de pesanteur

:::formule Énergie potentielle de pesanteur
$$
E_{p} = m \, g \, z
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Énergie potentielle | $E_p$ | joule ($\mathrm{J}$) |
| Masse | $m$ | $\mathrm{kg}$ |
| Pesanteur | $g$ | $\mathrm{m \cdot s^{-2}}$ |
| Altitude | $z$ | $\mathrm{m}$ |

$1\ \mathrm{J} = 1\ \mathrm{kg \cdot m^{2} \cdot s^{-2}}$.
:::

:::formule Variation d’énergie potentielle
$$
\Delta E_{p} = m \, g \, \Delta z = m \, g \, (z_{f} - z_{i})
$$

| Mouvement | $\Delta z$ | $\Delta E_p$ |
| --- | --- | --- |
| Montée | $> 0$ | positif ($E_p$ augmente) |
| Descente | $< 0$ | négatif ($E_p$ diminue) |
:::

:::remarque Choix du niveau zéro
Le niveau zéro est **arbitraire** : on le choisit au sol, au pied de la pente, à l’altitude minimale… Ex. : $m = 2\ \mathrm{kg}$ à $z = 5\ \mathrm{m}$ : $E_p = 2 \times 9{,}8 \times 5 = 98\ \mathrm{J}$. Si le niveau zéro est à $2\ \mathrm{m}$, alors $z = 3\ \mathrm{m}$ et $E_p = 58{,}8\ \mathrm{J}$ : les **variations** restent identiques.
:::

## Énergie mécanique

:::formule Décomposition
$$
E_{m} = E_{c} + E_{p} = \frac{1}{2} m \, v^{2} + m \, g \, z
$$
:::

:::formule Cas particuliers
| Situation | $E_m$ |
| --- | --- |
| Mobile au repos au niveau zéro | $E_m = 0$ |
| Mobile au repos à l’altitude $H$ | $E_m = m g H$ |
| Mobile au sol à la vitesse $v$ | $E_m = \frac{1}{2} m v^{2}$ |
| Sommet d’une trajectoire ($v = 0$) | $E_m = m g z_{\text{max}}$ |
:::

## Conservation de l’énergie mécanique

:::formule Principe (sans frottement)
$$
E_{m,i} = E_{m,f} \qquad \Leftrightarrow \qquad \frac{1}{2} m v_{i}^{2} + m g z_{i} = \frac{1}{2} m v_{f}^{2} + m g z_{f}
$$
:::

:::formule Conséquences utiles
$$
\text{Chute libre : } v = \sqrt{2 g (z_{i} - z_{f})}
$$

$$
\text{Lancer vertical : } z_{\text{max}} = \frac{v_{0}^{2}}{2 g} \quad (v = 0 \text{ au sommet})
$$

Ex. : $v_0 = 20\ \mathrm{m \cdot s^{-1}}$ → $z_{\text{max}} = 400 / (2 \times 9{,}8) \approx 20{,}4\ \mathrm{m}$.
:::

:::formule Tableau de conservation (exemple : chute de 20 m, $m = 1\ \mathrm{kg}$)
| Position | $z$ ($\mathrm{m}$) | $v$ ($\mathrm{m \cdot s^{-1}}$) | $E_c$ ($\mathrm{J}$) | $E_p$ ($\mathrm{J}$) | $E_m$ ($\mathrm{J}$) |
| --- | --- | --- | --- | --- | --- |
| Départ | 20 | 0 | 0 | 196 | 196 |
| $z = 10\ \mathrm{m}$ | 10 | 14 | 98 | 98 | 196 |
| Sol | 0 | 19,8 | 196 | 0 | 196 |
:::

## Dégradation de l’énergie mécanique

:::formule Bilan avec frottements
$$
E_{m,i} = E_{m,f} + Q \qquad Q = E_{m,i} - E_{m,f} \geq 0
$$

$Q$ : énergie dissipée, transformée en **chaleur**.
:::

:::formule Rendement énergétique (notion)
$$
\eta = \frac{E_{m,f}}{E_{m,i}} \times 100\ \mathrm{\%} \leq 100\ \mathrm{\%}
$$

Ex. : $E_{m,i} = 5000\ \mathrm{J}$ et $E_{m,f} = 3500\ \mathrm{J}$ → $Q = 1500\ \mathrm{J}$ et $\eta = 70\ \mathrm{\%}$.
:::

:::remarque À retenir
- Sans frottement : $E_m$ **se conserve**.
- Avec frottements : $E_m$ **se dégrade** en chaleur ; l’énergie totale ($E_m + Q$) reste constante.
- Le travail des frottements vaut $W_f = -Q$ (il est résistant).
:::

## Conversions et contrôles

:::formule Conversions utiles
| Grandeur | Conversion |
| --- | --- |
| Énergie | $1\ \mathrm{kJ} = 10^{3}\ \mathrm{J}$ ; $1\ \mathrm{MJ} = 10^{6}\ \mathrm{J}$ |
| Vitesse | $1\ \mathrm{km/h} = \frac{1}{3{,}6}\ \mathrm{m \cdot s^{-1}}$ |
| Masse | $1\ \mathrm{kg} = 1000\ \mathrm{g}$ (utiliser $\mathrm{kg}$ !) |
:::

:::remarque Contrôle rapide
- $[m g z] = \mathrm{kg \cdot m \cdot s^{-2} \cdot m} = \mathrm{kg \cdot m^{2} \cdot s^{-2}} = \mathrm{J}$ ✓.
- $E_m$ final ne peut pas dépasser $E_m$ initial sans apport d’énergie.
- Si $E_{m,f} > E_{m,i}$ sans force motrice : erreur de calcul ou de signe.
- Un objet lancé vers le haut : $E_c$ diminue quand $E_p$ augmente, $E_m$ constant.
:::
