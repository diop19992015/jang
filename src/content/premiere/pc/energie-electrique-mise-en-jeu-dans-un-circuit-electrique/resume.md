---
titre: P7. Énergie électrique mise en jeu dans un circuit électrique
accroche: Puissance reçue ou fournie par un dipôle · Effet Joule et rendement · Loi de Pouillet
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 60
demo: false
objectifs:
  - Puissance reçue ou fournie par un dipôle
  - Effet Joule et rendement
  - Loi de Pouillet
---

## L’essentiel du chapitre

:::formule Puissance et énergie
$$
P = U I \qquad W = U I t = P t
$$

| Grandeur | Unité SI |
| --- | --- |
| $P$ | $\mathrm{W}$ (watt) |
| $U$ | $\mathrm{V}$ |
| $I$ | $\mathrm{A}$ |
| $W$ | $\mathrm{J}$ (ou $\mathrm{kWh}$) |
| $t$ | $\mathrm{s}$ (ou h pour les kWh) |

$1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$.
:::

:::formule Puissance dissipée (effet Joule)
$$
P = R I^{2} = \frac{U^{2}}{R} = U I
$$

Chaque forme est équivalente via la loi d’Ohm $U = RI$.
:::

:::formule Loi de Pouillet (circuit série)
$$
I = \frac{E - E'}{R + r + r'}
$$
:::

:::formule Rendement
$$
\eta = \frac{P_{\text{utile}}}{P_{\text{fournie}}} \times 100\ \mathrm{\%} < 100\ \mathrm{\%}
$$

$P_{\text{fournie}} = P_{\text{utile}} + P_{\text{chaleur}}$.
:::

:::formule Bilan d’un circuit
$$
\sum P_{\text{fournies}} = \sum P_{\text{reçues}}
$$

Générateur : $P = U_{\text{gén}}I$ ; récepteurs : $P = UI$.
:::

## Méthode express

1. Convertir : $P$ en W, $t$ en s (J) ou $P$ en kW et $t$ en h (kWh).
2. $P = UI$ dès que l’on a $U$ et $I$ ; sinon $RI^2$ ou $U^2/R$.
3. $W = Pt$ ; pour un coût : $W$ en kWh × prix du kWh.
4. Rendement : $\eta = P_{\text{utile}}/P_{\text{fournie}} \times 100\ \mathrm{\%}$.
5. Chaleur Joule : $P_J = RI^2$ ; vérifier $\sum P$ du circuit.

:::erreur Les erreurs qui coûtent des points
1. Confondre puissance (kW) et énergie (kWh).
2. $t$ en minutes ou heures sans conversion dans $W = Pt$ (Joules).
3. Utiliser $P = U^2/R$ avec des unités non SI (U en kV, R en k$\Omega$…).
4. Dire que le rendement peut dépasser $100\ \mathrm{\%}$.
5. Oublier que la chaleur Joule est **toujours** dissipée dans un récepteur résistif.
:::

## Vocabulaire

- **Puissance** : énergie par unité de temps ($\mathrm{W} = \mathrm{J \cdot s^{-1}}$).
- **Énergie électrique** : $W = UIt$ ($\mathrm{J}$, $\mathrm{kWh}$).
- **Générateur** : dipôle qui fournit la puissance.
- **Récepteur** : dipôle qui reçoit la puissance.
- **Effet Joule** : dissipation de chaleur par un conducteur sous courant.
- **Loi de Pouillet** : $I = (E - E')/(R + r + r')$ dans un circuit série.
- **Loi de Joule** : $P = RI^2 = U^2/R$.
- **Rendement** : rapport puissance utile / puissance fournie.
- **kWh** : unité commerciale d’énergie (facture Senelec).
