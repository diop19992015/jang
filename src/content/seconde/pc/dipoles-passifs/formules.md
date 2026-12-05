## Loi d’Ohm

:::formule Relation fondamentale
$$
U = R \cdot I
$$

- $U$ : tension en volts ($\mathrm{V}$)
- $R$ : résistance en ohms ($\Omega$)
- $I$ : intensité en ampères ($\mathrm{A}$)
:::

:::formule Formules déduites
$$
I = \frac{U}{R} \qquad \qquad R = \frac{U}{I}
$$

Exemples :
- $R = 100\ \Omega$, $I = 0{,}5\ \mathrm{A} \Rightarrow U = 50\ \mathrm{V}$.
- $U = 9\ \mathrm{V}$, $R = 45\ \Omega \Rightarrow I = 0{,}2\ \mathrm{A}$.
:::

:::remarque Unités et conversions
| Grandeur | Unité | Conversions |
| --- | --- | --- |
| Résistance | ohm ($\Omega$) | $1\ \mathrm{k\Omega} = 1000\ \Omega$, $1\ \mathrm{M\Omega} = 10^{6}\ \Omega$ |
| Intensité | ampère ($\mathrm{A}$) | $1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$ |
| Tension | volt ($\mathrm{V}$) | $1\ \mathrm{kV} = 1000\ \mathrm{V}$ |
:::

## Associations de résistors

:::formule Série
$$
R_{\text{éq}} = R_1 + R_2 + \cdots + R_n
$$

- $I = I_1 = I_2$ (courant commun)
- $U = U_1 + U_2$
:::

:::formule Dérivation
$$
\frac{1}{R_{\text{éq}}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

Pour deux résistors :

$$
R_{\text{éq}} = \frac{R_1 \cdot R_2}{R_1 + R_2}
$$

- $U = U_1 = U_2$ (tension commune)
- $I = I_1 + I_2$
:::

:::formule Trois résistors identiques en dérivation
Si $R_1 = R_2 = R_3 = R$ :

$$
R_{\text{éq}} = \frac{R}{3}
$$

Exemple : trois résistors de $300\ \Omega$ en dérivation donnent $R_{\text{éq}} = 100\ \Omega$.
:::

:::remarque Comparaison utile
- Série : $R_{\text{éq}}$ est **plus grande** que chacun des $R_i$ (elle est au moins le plus grand).
- Dérivation : $R_{\text{éq}}$ est **plus petite** que chacun des $R_i$ (elle est au plus la plus petite).
- Vérification : $60\ \Omega // 30\ \Omega = 20\ \Omega < 30\ \Omega$ ✓ ; $100 + 220 = 320\ \Omega > 220\ \Omega$ ✓.
:::

## Le résistor

:::formule Caractéristique
$U = f(I)$ est une **droite** : $U = R \cdot I$, la pente vaut $R$ (en $\mathrm{V/A} = \Omega$).
:::

:::remarque Codes de couleurs
Trois bandes de couleur donnent la valeur : bandes 1 et 2 = chiffres, bande 3 = puissance de 10. Ex. : brun (1), noir (0), rouge ($\times 100$) → $10 \times 100 = 1000\ \Omega = 1\ \mathrm{k\Omega}$. La bande dorée : tolérance $\pm 5\ \mathrm{\%}$.
:::

## Les diodes

:::formule États de la diode
| Polarisation | Comportement | Modèle |
| --- | --- | --- |
| **Directe** (sens de la flèche) | conductrice | $U \approx 0\ \mathrm{V}$ (parfait), $U \approx 0{,}7\ \mathrm{V}$ (silicium) |
| **Inverse** | bloquée | $I = 0\ \mathrm{A}$ |
:::

:::remarque LED et résistor de protection
Pour une LED sur une pile $U_s$ avec $I \approx 20\ \mathrm{mA} = 0{,}02\ \mathrm{A}$ :

$$
R = \frac{U_s - U_{\text{LED}}}{I}
$$

Ex. : pile $9\ \mathrm{V}$, $U_{\text{LED}} = 2\ \mathrm{V} \Rightarrow R = (9 - 2)/0{,}02 = 350\ \Omega$ (on prend $330\ \Omega$).
:::

## Circuit mixte : méthode en 4 temps

1. Repérer les blocs en **dérivation** et calculer $R_{\text{éq}}$ de chacun.
2. Additionner les blocs restant en **série**.
3. $I_{\text{total}} = U_{\text{pile}} / R_{\text{éq, totale}}$.
4. Remonter : $U_i = R_i I$ dans chaque bloc, vérifier que les tensions des blocs somment à $U_{\text{pile}}$.

:::remarque Exemple mixte
$R_1 = 100\ \Omega$ en série avec le bloc $R_2 = 150\ \Omega // R_3 = 300\ \Omega$ :

$$
R_{23} = \frac{150 \times 300}{150 + 300} = 100\ \Omega \qquad R_{\text{éq}} = 100 + 100 = 200\ \Omega
$$

Avec $U = 12\ \mathrm{V}$ : $I = 12/200 = 0{,}06\ \mathrm{A} = 60\ \mathrm{mA}$.
:::

## Conversions rapides

| De | Vers | Multiplication |
| --- | --- | --- |
| $\mathrm{k\Omega}$ | $\Omega$ | $\times 1000$ |
| $\mathrm{M\Omega}$ | $\Omega$ | $\times 10^{6}$ |
| $\mathrm{mA}$ | $\mathrm{A}$ | $\times 10^{-3}$ |
| $\mathrm{A}$ | $\mathrm{mA}$ | $\times 1000$ |

:::remarque Contrôle de résultat
Avec $U = R \cdot I$ : $[\Omega \times \mathrm{A}] = [\mathrm{V}]$ ✓. Un courant de $5\ \mathrm{A}$ dans une LED ou une tension de $220\ \mathrm{V}$ sur une résistance de $10\ \Omega$ ($I = 22\ \mathrm{A}$) sont des signes d’erreur de conversion ou de formule.
:::
