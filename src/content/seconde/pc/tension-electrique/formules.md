## Définition et unité

:::formule Tension électrique
$$
U = \frac{W}{q}
$$

- $U$ : tension en volts ($\mathrm{V}$)
- $W$ : énergie en joules ($\mathrm{J}$)
- $q$ : quantité de charge en coulombs ($\mathrm{C}$)
- $1\ \mathrm{V} = 1\ \mathrm{J/C}$
:::

:::formule Formules déduites
$$
W = U \cdot q \qquad \qquad q = \frac{W}{U}
$$

Exemple : $U = 220\ \mathrm{V}$ et $q = 10\ \mathrm{C} \Rightarrow W = 220 \times 10 = 2200\ \mathrm{J}$.
:::

:::remarque Repères de tension
| Source | Tension |
| --- | --- |
| Pile de lampe | $1{,}5\ \mathrm{V}$ |
| Pile 9 V | $9\ \mathrm{V}$ |
| Batterie de téléphone | $3{,}7\ \mathrm{V}$ |
| Réseau domestique | $220\ \mathrm{V}$ ($50\ \mathrm{Hz}$) |
| Ligne haute tension | $\geq 20\ \mathrm{kV}$ ($1\ \mathrm{kV} = 1000\ \mathrm{V}$) |
:::

## Mesure : le voltmètre

:::formule Branchement du voltmètre
| Règle | Détail |
| --- | --- |
| Position | **en dérivation** (aux bornes du dipôle) |
| Symbole | V dans un cercle |
| Signes | borne + sur le point le plus positif |
| Calibre | valeur max **> tension attendue** |
| Erreur classique | en série → circuit quasi ouvert |
:::

:::formule Incertitudes de calibres
| Calibre | Incertitude $U(U)$ |
| --- | --- |
| $0 \sim 3\ \mathrm{V}$ | $\pm 0{,}1\ \mathrm{V}$ |
| $0 \sim 15\ \mathrm{V}$ | $\pm 0{,}5\ \mathrm{V}$ |
:::

:::formule Écriture d’une mesure
$$
U = (2{,}4 \pm 0{,}1)\ \mathrm{V}
$$

Incertitude relative :

$$
\frac{U(U)}{U} \times 100\ \mathrm{\%} = \frac{0{,}1}{2{,}4} \times 100 \approx 4{,}2\ \mathrm{\%}
$$
:::

:::remarque A et V, règle d’or
**A en série, V en dérivation.** L’ampèremètre doit être traversé par le courant ; le voltmètre doit comparer les deux points entre lesquels on mesure.
:::

## Lois des tensions

:::formule Série et dérivation
$$
\text{Série : } U = U_1 + U_2 \qquad \qquad \text{Dérivation : } U = U_1 = U_2
$$
:::

:::formule Piles associées
| Association | Résultat | Exemple |
| --- | --- | --- |
| Série (− + ⧺ − +) | $U = U_1 + U_2$ | $2 \times 1{,}5 = 3\ \mathrm{V}$ |
| Opposées (+ face à +) | $U = U_1 - U_2$ | $1{,}5 - 1{,}5 = 0\ \mathrm{V}$ |
| Dérivation | $U = U_1 = U_2$ | deux piles 1,5 V → 1,5 V |
:::

:::remarque Installation domestique
Toutes les prises d’une maison sont en **dérivation** : elles reçoivent toutes la même tension ($220\ \mathrm{V}$). Les lampes d’une guirlande en série, elles, partagent la tension : $220\ \mathrm{V}$ se répartit entre elles.
:::

## Continu et variable

:::formule Les deux natures de tension
| Nature | Comportement | Exemple |
| --- | --- | --- |
| **Continu (CC)** | valeur constante, polarité fixe | pile, batterie, solaire |
| **Variable sinusoïdale** | alterne autour de zéro | réseau $220\ \mathrm{V}$, $50\ \mathrm{Hz}$ |
:::

:::formule Efficace et crête (sinusoïde)
$$
U_{\text{crête}} = U_{\text{eff}} \times \sqrt{2} \approx 1{,}41 \times U_{\text{eff}}
$$

$$
U_{\text{eff}} \approx 0{,}71 \times U_{\text{crête}}
$$

- $U_{\text{eff}} = 220\ \mathrm{V} \Rightarrow U_{\text{crête}} \approx 311\ \mathrm{V}$.
- $T = \dfrac{1}{f} = \dfrac{1}{50} = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}$.
:::

:::remarque Oscilloscope
L’oscilloscope dessine $U(t)$ : axe horizontal = temps, axe vertical = tension. Sensibilité en $\mathrm{V/div}$ : $U_{\text{crête}}$ = (divisions verticales) × (sensibilité). La période se lit en multipliant les divisions horizontales par la base de temps ($\mathrm{s/div}$).
:::

## Conversions utiles

| Grandeur | Unité | Repère |
| --- | --- | --- |
| Tension | volt ($\mathrm{V}$) | $1\ \mathrm{kV} = 1000\ \mathrm{V}$, $1\ \mathrm{mV} = 10^{-3}\ \mathrm{V}$ |
| Énergie | joule ($\mathrm{J}$) | $1\ \mathrm{V \cdot C} = 1\ \mathrm{J}$ |
| Fréquence | hertz ($\mathrm{Hz}$) | $50\ \mathrm{Hz} \Rightarrow T = 20\ \mathrm{ms}$ |

:::remarque Contrôle rapide
Avec $U = W/q$ : $[\mathrm{J/C}] = [\mathrm{V}]$. Un résultat de $2{,}2\ \mathrm{kV}$ pour une pile est suspect : vérifie les conversions ($1\ \mathrm{kV} = 1000\ \mathrm{V}$). Pour le réseau, $220\ \mathrm{V}$ est la valeur **efficace**, pas la crête.
:::
