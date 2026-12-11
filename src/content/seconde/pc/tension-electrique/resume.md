---
titre: P4. Tension électrique
accroche: Mesure d’une tension · Propriétés des tensions · Tensions continues et variables
series: S1, S2, S3, S4, S5, STIDD
ordre: 14
duree: 50
demo: false
objectifs:
  - Mesure d’une tension
  - Propriétés des tensions
  - Tensions continues et variables
---

## L’essentiel du chapitre

:::formule Définition et unité
$$
U = \frac{W}{q}
$$

- $U$ : tension en **volts** ($\mathrm{V}$), $W$ : énergie en joules ($\mathrm{J}$), $q$ : charge en coulombs ($\mathrm{C}$).
- $1\ \mathrm{V} = 1\ \mathrm{J/C}$.
- Repères : pile $1{,}5\ \mathrm{V}$, batterie $3{,}7\ \mathrm{V}$, réseau $220\ \mathrm{V}$, $1\ \mathrm{kV} = 1000\ \mathrm{V}$.
:::

:::formule Mesure : le voltmètre
- Branché **en dérivation** (aux bornes du dipôle), bornes **+ / −** respectées.
- Calibre **> tension attendue** ; incertitude : $0 \sim 3\ \mathrm{V} \to \pm 0{,}1\ \mathrm{V}$, $0 \sim 15\ \mathrm{V} \to \pm 0{,}5\ \mathrm{V}$.
- Mesure : $U = (2{,}4 \pm 0{,}1)\ \mathrm{V}$.
:::

:::formule Lois des tensions
| Montage | Relation |
| --- | --- |
| Série | $U = U_1 + U_2$ |
| Dérivation | $U = U_1 = U_2$ |
:::

:::formule Piles
- En **série** (− + / − +) : $U = U_1 + U_2$ (deux $1{,}5\ \mathrm{V} \to 3\ \mathrm{V}$).
- En **opposition** (+ face à +) : $U = U_1 - U_2$.
:::

:::formule Tensions continues et variables
- **Continu (CC)** : constant (pile, solaire).
- **Sinusoïdal** : $U = 220\ \mathrm{V}$, $50\ \mathrm{Hz}$ (réseau), $T = 1/f = 20\ \mathrm{ms}$.

$$
U_{\text{crête}} = U_{\text{eff}} \times \sqrt{2} \approx 1{,}41 \times U_{\text{eff}}
$$

Ex. : $U_{\text{eff}} = 220\ \mathrm{V} \Rightarrow U_{\text{crête}} \approx 311\ \mathrm{V}$.
:::

## Méthode express

1. Identifier ce qui est mesuré : tension **aux bornes d’un dipôle** → voltmètre **en dérivation**.
2. Choisir le calibre (supérieur à la valeur attendue), respecter les signes.
3. Rédiger : valeur **± incertitude** + unité.
4. Monter les tensions : série → addition ; dérivation → égalité ; piles en opposition → soustraction.
5. Sinusoïde : relier $U_{\text{eff}}$, $U_{\text{crête}}$ ($\times 1{,}41$) et $T = 1/f$.

:::erreur Les erreurs qui coûtent des points
1. Voltmètre en **série** (fausse mesure, circuit quasi ouvert).
2. Incertitude oubliée ou confuse (absolue en V vs relative en %).
3. Additionner les tensions en dérivation.
4. Confondre $U_{\text{eff}} = 220\ \mathrm{V}$ et $U_{\text{crête}} = 311\ \mathrm{V}$.
:::

## Vocabulaire

- **Tension** $U$ : différence de potentiel, en volts ($\mathrm{V}$).
- **Voltmètre** : appareil de mesure de $U$, en dérivation.
- **Calibre** : plage de mesure choisie.
- **Tension continue (CC)** : constante dans le temps.
- **Tension sinusoïdale** : variable, forme en sinus (réseau).
- **Valeur efficace** $U_{\text{eff}}$ : valeur « lue » sur un appareil.
- **Valeur crête** $U_{\text{crête}}$ : valeur maximale instantanée.
- **Période** $T = 1/f$ : durée d’un cycle ($20\ \mathrm{ms}$ à $50\ \mathrm{Hz}$).
