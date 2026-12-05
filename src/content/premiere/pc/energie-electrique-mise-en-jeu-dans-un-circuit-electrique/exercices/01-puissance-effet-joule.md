---
titre: Puissance, effet Joule et rendement en circuit
difficulte: 1
type: entrainement
indices:
  - P = U·I ; W = P·t avec t en secondes pour les joules (ou kW × h pour les kWh).
  - Loi de Pouillet : P = R·I² = U²/R = U·I.
  - Rendement : η = P_utile / P_fournie × 100 %.
---

## Énoncé

On considère un circuit électrique alimenté sous $U = 220\\ \\mathrm{V}$.

1. Définir la puissance électrique et donner son unité SI.
2. Une lampe consomme $P = 60\\ \\mathrm{W}$. Calculer l’intensité du courant qui la traverse.
3. Calculer l’énergie consommée par cette lampe pendant $t = 5\\ \\mathrm{h}$, en $\\mathrm{kWh}$ puis en $\\mathrm{J}$.
4. Une résistance de $R = 44\\ \\mathrm{\\Omega}$ est parcourue par $I = 5\\ \\mathrm{A}$. Calculer la puissance dissipée par effet Joule.
5. Calculer la puissance dissipée par cette même résistance quand elle est branchée directement sous $220\\ \\mathrm{V}$ ($P = U^{2}/R$).
6. Un chauffage de $2000\\ \\mathrm{W}$ fonctionne $2\\ \\mathrm{h}$ par jour pendant 30 jours : calculer l’énergie totale en $\\mathrm{kWh}$.
7. Un moteur reçoit $P_{\\text{fournie}} = 120\\ \\mathrm{W}$ et fournit $P_{\\text{utile}} = 84\\ \\mathrm{W}$ : calculer son rendement et la puissance perdue en chaleur.

## Solution

**1. Définition.**

La puissance électrique est l’énergie échangée par unité de temps entre un générateur et un récepteur : $P = W/t$. Son unité SI est le **watt** ($\\mathrm{W}$), avec $1\\ \\mathrm{W} = 1\\ \\mathrm{J \\cdot s^{-1}}$.

**2. Intensité de la lampe.**

$$
I = \frac{P}{U} = \frac{60}{220} = 0{,}27\ \mathrm{A}
$$

**3. Énergie de la lampe.**

En $\\mathrm{kWh}$ ($P$ en kW, $t$ en heures) :

$$
W = P \times t = 0{,}06\ \mathrm{kW} \times 5\ \mathrm{h} = 0{,}30\ \mathrm{kWh}
$$

En joules :

$$
W = 0{,}30 \times 3{,}6 \times 10^{6} = 1{,}08 \times 10^{6}\ \mathrm{J}
$$

**4. Puissance Joule avec $R$ et $I$.**

$$
P_J = R I^{2} = 44 \times 5^{2} = 44 \times 25 = 1100\ \mathrm{W} = 1{,}1\ \mathrm{kW}
$$

**5. Puissance avec $U$ et $R$.**

$$
P = \frac{U^{2}}{R} = \frac{220^{2}}{44} = \frac{48\,400}{44} = 1100\ \mathrm{W}
$$

Les deux formes donnent le même résultat : cohérence avec la loi d’Ohm ($U = RI$) ✓.

**6. Énergie totale du chauffage.**

$$
W = P \times t = 2\ \mathrm{kW} \times (2 \times 30)\ \mathrm{h} = 2 \times 60 = 120\ \mathrm{kWh}
$$

**7. Rendement du moteur.**

$$
\eta = \frac{P_{\text{utile}}}{P_{\text{fournie}}} \times 100 = \frac{84}{120} \times 100 = 70\ \mathrm{\%}
$$

Puissance perdue en chaleur :

$$
P_{\text{chaleur}} = P_{\text{fournie}} - P_{\text{utile}} = 120 - 84 = 36\ \mathrm{W}
$$

Ces $36\\ \\mathrm{W}$ correspondent à l’effet Joule dans le bobinage et aux frottements mécaniques.
