## Le gain en tension

:::formule Définition du gain
$$
G = \frac{U_s}{U_e}
$$

- $G$ : gain en tension (**sans unité**)
- $U_s$ : tension de sortie en volts ($\mathrm{V}$)
- $U_e$ : tension d’entrée en volts ($\mathrm{V}$)
:::

:::formule Formule déduite
$$
U_s = G \cdot U_e \qquad \qquad U_e = \frac{U_s}{G}
$$

Exemple : $G = 20$ et $U_e = 0{,}15\ \mathrm{V} \Rightarrow U_s = 3\ \mathrm{V}$.
:::

## Les trois montages

:::formule Tableau récapitulatif
| Montage | Entrée appliquée à | Gain | Sortie |
| --- | --- | --- | --- |
| **Inverseur** | $E-$ via $R_1$ | $G = -\dfrac{R_f}{R_1}$ | en **opposition** de phase |
| **Non inverseur** | $E+$ | $G = 1 + \dfrac{R_f}{R_1}$ | en **phase** |
| **Suiveur** | $E+$, sortie reliée à $E-$ | $G = 1$ | $U_s = U_e$ |
:::

:::formule Comparaison des gains
$$
G_{\text{inv}} = -\frac{R_f}{R_1} \qquad \qquad G_{\text{non-inv}} = 1 + \frac{R_f}{R_1}
$$

- $G_{\text{inv}}$ : négatif (inversion), module quelconque.
- $G_{\text{non-inv}}$ : positif, toujours $\geq 1$.
- $G_{\text{non-inv}} = 1 - G_{\text{inv}}$ : les deux se déduisent l’un de l’autre.
:::

:::remarque Exemples numériques
| Données | Montage | Gain | Sortie |
| --- | --- | --- | --- |
| $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 47\ \mathrm{k\Omega}$, $U_e = 0{,}2\ \mathrm{V}$ | inverseur | $-4{,}7$ | $-0{,}94\ \mathrm{V}$ |
| $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 90\ \mathrm{k\Omega}$, $U_e = 0{,}1\ \mathrm{V}$ | non inverseur | $10$ | $1\ \mathrm{V}$ |
| $U_e = 2{,}5\ \mathrm{V}$ | suiveur | $1$ | $2{,}5\ \mathrm{V}$ |
:::

## Hypothèses et bornes

:::formule Les deux hypothèses
1. $I_+ = I_- = 0\ \mathrm{A}$ : les entrées ne consomment rien.
2. $U_+ = U_-$ (avec rétroaction négative) : les deux entrées sont au même potentiel.
:::

:::formule Symbole
| Repère | Rôle |
| --- | --- |
| $+$ | entrée non inverteuse (sortie de même signe) |
| $-$ | entrée inverteuse (sortie de signe opposé) |
| $S$ | sortie |
| $+V$, $-V$ | alimentation (borne haute, borne basse) |
:::

:::remarque Rétroaction négative
La résistance $R_f$ relie la **sortie** à l’entrée **$-$** : c’est la rétroaction négative. Sans elle (sortie libre), l’op-amp sature et $U_s$ vaut $+V$ ou $-V$ quel que soit $U_e$.
:::

## Saturation

:::formule Condition de non-saturation
$$
|U_s| = |G \cdot U_e| \le V_{\text{alim}}
$$

Exemple : alimentation $\pm 12\ \mathrm{V}$, $G = 100$ : la sortie reste linéaire seulement si $|U_e| \le 0{,}12\ \mathrm{V}$. Au-delà, $U_s = \pm 12\ \mathrm{V}$ (signal **coupé**).
:::

:::remarque Vérification systématique
Après chaque calcul de $U_s$, compare à l’alimentation. Si $|U_s| > V_{\text{alim}}$, la réponse attendue est « l’op-amp **sature** : $U_s = +V$ (ou $-V$) » — et non la valeur théorique.
:::

## Unités à ne pas confondre

| Grandeur | Unité | Formule |
| --- | --- | --- |
| Tension $U_e$, $U_s$ | volt ($\mathrm{V}$) | $U_s = G \cdot U_e$ |
| Gain $G$ | **sans unité** | $G = U_s/U_e$ |
| Résistances $R_1$, $R_f$ | ohm ($\Omega$) ou $\mathrm{k\Omega}$ | rapport homogène |

:::remarque Convertir ou non ?
Pour le **rapport** $R_f/R_1$, les deux résistances peuvent rester en $\mathrm{k\Omega}$ ($47/10 = 4{,}7$). En revanche, pour utiliser $U = RI$, il faut convertir en $\Omega$. L’erreur classique : écrire $G = 47\ \mathrm{k\Omega}/10\ \Omega$ en mélangeant les unités — le gain doit être **sans unité**.
:::
