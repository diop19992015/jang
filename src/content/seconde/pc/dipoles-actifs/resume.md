---
titre: P6. Dipôles actifs
accroche: Force électromotrice et résistance interne · Association de générateurs · Loi de Pouillet
series: S1, S2, S3, S4, S5, STIDD
ordre: 16
duree: 40
demo: false
objectifs:
  - Force électromotrice et résistance interne
  - Association de générateurs
  - Loi de Pouillet
---

## L’essentiel du chapitre

:::formule Générateur réel
$$
U = \mathcal{E} - r \cdot I
$$

- $\mathcal{E}$ : f.e.m. en volts ($\mathrm{V}$) — tension **à vide** ;
- $r$ : résistance interne en ohms ($\Omega$) ;
- $U$ : tension en **charge** : $U < \mathcal{E}$.
- Circuit ouvert : $U = \mathcal{E}$ · Court-circuit : $I_{\text{cc}} = \mathcal{E}/r$.
:::

:::formule Association de générateurs
| Association | Résultat |
| --- | --- |
| Série même sens | $\mathcal{E} = \mathcal{E}_1 + \mathcal{E}_2$, $r = r_1 + r_2$ |
| Série opposés | $\mathcal{E} = \vert \mathcal{E}_1 - \mathcal{E}_2\vert$, $r = r_1 + r_2$ |
| Dérivation | $\mathcal{E} = \mathcal{E}_1 = \mathcal{E}_2$, capacité ajoutée |
:::

:::formule Loi de Pouillet
$$
I = \frac{\mathcal{E}}{R + r}
$$

Pour un générateur ($\mathcal{E}$, $r$) branché sur un conducteur ohmique $R$ : $U = \mathcal{E} - rI$ et $U = RI$, donc $RI = \mathcal{E} - rI$.
:::

:::formule Puissances
$$
P_{\text{récepteur}} = U \cdot I \qquad P_{\text{générateur}} = \mathcal{E} \cdot I
$$

Déduites : $P = R I^2 = \dfrac{U^2}{R}$ · $1\ \mathrm{W} = 1\ \mathrm{V \cdot A}$.

Bilan : $\mathcal{E}I = UI + rI^2$.
:::

:::formule Énergie
$$
W = P \cdot t
$$

$W$ en joules ($\mathrm{J}$) si $t$ en secondes ; $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$.

Ex. : $P = 1{,}1\ \mathrm{kW}$ pendant $2\ \mathrm{h} \Rightarrow W = 2{,}2\ \mathrm{kWh}$.
:::

## Méthode express

1. Identifier $\mathcal{E}$ (à vide) et $U$ (en charge) : $U = \mathcal{E} - rI$.
2. Si $r$ est inconnue : $r = (\mathcal{E} - U)/I$.
3. Associer des piles : même sens → addition ; opposées → soustraction ; $r$ toujours s’additionne.
4. Puissance : $P = UI$ (récepteur), $P = \mathcal{E}I$ (générateur), $P = RI^2$ ou $U^2/R$ si besoin.
5. Énergie : convertir $t$ en secondes pour $W$ en $\mathrm{J}$, ou garder $t$ en heures pour $\mathrm{kWh}$.

:::erreur Les erreurs qui coûtent des points
1. $U = \mathcal{E} + rI$ (le signe doit être **moins**).
2. Confondre $P = UI$ et $P = \mathcal{E}I$.
3. Oublier les conversions de temps ($1\ \mathrm{h} = 3600\ \mathrm{s}$).
4. Donner $I_{\text{cc}}$ sans unité ou sans calculer $\mathcal{E}/r$.
:::

## Vocabulaire

- **Force électromotrice** $\mathcal{E}$ : tension à vide, en volts ($\mathrm{V}$).
- **Résistance interne** $r$ : résistance propre du générateur, en ohms ($\Omega$).
- **Tension en charge** $U$ : tension réelle quand le circuit est fermé.
- **Court-circuit** : $U = 0$, $I = \mathcal{E}/r$.
- **Générateur idéal** : $r = 0\ \Omega$.
- **Puissance** $P$ : énergie par unité de temps, en watts ($\mathrm{W}$).
- **Loi de Pouillet** : $I = \mathcal{E}/(R + r)$.
- **Puissance reçue** : $P = UI$.
- **Énergie** $W = Pt$ : en $\mathrm{J}$ ou $\mathrm{kWh}$.
