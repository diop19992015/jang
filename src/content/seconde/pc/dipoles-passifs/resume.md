---
titre: P5. Dipôles passifs
accroche: Caractéristiques d’un résistor et des diodes · Loi d’Ohm · Association de résistors
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
objectifs:
  - Caractéristiques d’un résistor et des diodes
  - Loi d’Ohm
  - Association de résistors
---

## L’essentiel du chapitre

:::formule Loi d’Ohm
$$
U = R \cdot I
$$

- $U$ en volts ($\mathrm{V}$), $R$ en ohms ($\Omega$), $I$ en ampères ($\mathrm{A}$).
- Déduites : $I = U/R$ et $R = U/I$.
- Conversions : $1\ \mathrm{k\Omega} = 1000\ \Omega$, $1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$.
:::

:::formule Associations de résistors
| | Série | Dérivation (2 résistors) |
| --- | --- | --- |
| Résistance équivalente | $R_{\text{éq}} = R_1 + R_2$ | $R_{\text{éq}} = \dfrac{R_1 R_2}{R_1 + R_2}$ |
| Courant | $I = I_1 = I_2$ | $I = I_1 + I_2$ |
| Tension | $U = U_1 + U_2$ | $U = U_1 = U_2$ |
| Comparaison | $R_{\text{éq}} > \max(R_i)$ | $R_{\text{éq}} < \min(R_i)$ |
:::

:::formule Caractéristique du résistor
Droite $U = f(I)$ passant par l’origine ; la **pente** vaut $R$. Un résistor est un dipôle **passif** : il dissipe l’énergie (effet Joule).
:::

:::formule Diode
| État | Condition | Comportement |
| --- | --- | --- |
| Directe (sens de la flèche) | anode au + | conductrice : $U \approx 0\ \mathrm{V}$ ($0{,}7\ \mathrm{V}$ silicium) |
| Inverse | anode au − | bloquée : $I = 0\ \mathrm{A}$ |
:::

## Méthode express

1. Écrire les données avec unités : convertir $\mathrm{k\Omega} \to \Omega$, $\mathrm{mA} \to \mathrm{A}$.
2. Repérer le montage : série (un chemin) ou dérivation (mêmes points).
3. Calculer $R_{\text{éq}}$ (d’abord les blocs en dérivation).
4. Appliquer la loi d’Ohm : $I = U/R_{\text{éq}}$, puis remonter aux grandeurs partielles.
5. Vérifier : en série $R_{\text{éq}} > R_i$ ; en dérivation $R_{\text{éq}} < R_i$ ; résultats avec unités.

:::erreur Les erreurs qui coûtent des points
1. $R = U \cdot I$ au lieu de $R = U/I$.
2. Oublier les conversions ($2\ \mathrm{k\Omega} = 2000\ \Omega$, $5\ \mathrm{mA} = 0{,}005\ \mathrm{A}$).
3. Additionner les résistors en dérivation.
4. Brancher une LED sans résistor de limitation.
5. Résultat sans unité.
:::

## Vocabulaire

- **Dipôle passif** : ne fournit pas d’énergie, la dissipe (résistor).
- **Résistance** $R$ : opposition au courant, en ohms ($\Omega$).
- **Loi d’Ohm** : $U = R \cdot I$.
- **Résistance équivalente** $R_{\text{éq}}$ : résistor unique équivalent à une association.
- **Série / dérivation** : un seul chemin / mêmes deux points.
- **Diode** : passe le courant dans un seul sens.
- **Polarisation directe / inverse** : diode conductrice / bloquée.
- **LED** : diode lumineuse, nécessite une résistor de protection.
