## Puissance et énergie électrique

:::formule Formules principales
$$
P = U I \qquad W = P t = U I t
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Puissance | $P$ | $\mathrm{W}$ (watt) |
| Tension | $U$ | $\mathrm{V}$ |
| Courant | $I$ | $\mathrm{A}$ |
| Énergie | $W$ | $\mathrm{J}$ (joule) |
| Temps | $t$ | $\mathrm{s}$ |
:::

:::formule Conversions d’énergie
$$
1\ \mathrm{kWh} = 1000\ \mathrm{W} \times 3600\ \mathrm{s} = 3{,}6 \times 10^{6}\ \mathrm{J}
$$

$$
1\ \mathrm{Wh} = 3600\ \mathrm{J} \qquad 1\ \mathrm{kW} = 1000\ \mathrm{W}
$$

Facture : $\text{coût} = W(\mathrm{kWh}) \times \text{prix du kWh}$.
:::

:::remarque Intensité à partir de la puissance
$$
I = \frac{P}{U}
$$

Ex. : ampoule $60\ \mathrm{W}$ sous $220\ \mathrm{V}$ : $I = 60/220 = 0{,}27\ \mathrm{A}$. Chauffage $2000\ \mathrm{W}$ : $I \approx 9{,}1\ \mathrm{A}$ (câble de section adaptée).
:::

## Effet Joule et loi de Pouillet

:::formule Puissance dissipée par effet Joule
$$
\boxed{P = R I^{2} = \frac{U^{2}}{R} = UI}
$$

| Forme | Quand l’utiliser |
| --- | --- |
| $P = RI^2$ | $R$ et $I$ connus (courant imposé) |
| $P = U^2/R$ | $U$ et $R$ connus (tension imposée) |
| $P = UI$ | $U$ et $I$ connus (mesures directes) |
:::

:::formule Loi de Pouillet
$$
\boxed{I = \frac{E - E'}{R + r + r'}}
$$

Dans un circuit **série** formé d’un générateur ($E$, $r$), d’un récepteur ($E'$, $r'$) et d’un conducteur ohmique $R$, l’intensité est la même partout. Sans récepteur ($E' = 0$) : $I = \dfrac{E}{R + r}$. Avec plusieurs dipôles : $I = \dfrac{\sum E - \sum E'}{\sum R}$.
:::

:::formule Chaleur dissipée sur un temps donné
$$
W_J = P_J \times t = R I^{2} t
$$

Ex. : $R = 2\ \mathrm{\Omega}$, $I = 3\ \mathrm{A}$, $t = 5\ \mathrm{min} = 300\ \mathrm{s}$ :

$$
P_J = 2 \times 3^{2} = 18\ \mathrm{W} \qquad W_J = 18 \times 300 = 5400\ \mathrm{J}
$$
:::

:::remarque Pertes dans une ligne
Pour transporter $P$ fixe : $I = P/U$ : on augmente $U$ pour diminuer $I$, donc les pertes $RI^2$ dans le câble chutent. C’est le principe des lignes à **haute tension**.
:::

## Rendement et bilans

:::formule Rendement
$$
\eta = \frac{P_{\text{utile}}}{P_{\text{fournie}}} \times 100\ \mathrm{\%}
$$

Ex. : moteur $P_{\text{fournie}} = 100\ \mathrm{W}$, $P_{\text{méca}} = 75\ \mathrm{W}$ → $\eta = 75\ \mathrm{\%}$ ; pertes Joule + frottements $= 25\ \mathrm{W}$.
:::

:::formule Bilan de puissance d’un circuit
$$
P_{\text{gén}} = \sum P_{\text{récepteurs}}
$$

| Type de dipôle | Puissance |
| --- | --- |
| Générateur | $P_{\text{gén}} = U_{\text{gén}} I$ (fournie) |
| Récepteur | $P = UI$ (reçue) |
| Résistance | $P = RI^2$ (toute dissipée en chaleur) |
:::

:::formule Puissances en série et en dérivation
$$
\text{Série : } U = U_1 + U_2, \ I \text{ commun}, \ P = P_1 + P_2
$$

$$
\text{Dérivation : } I = I_1 + I_2, \ U \text{ commun}, \ P = P_1 + P_2
$$
:::

## Contrôles rapides

:::remarque Ordres de grandeur et vérifications
- $100\ \mathrm{W}$ pendant $10\ \mathrm{h}$ : $W = 1\ \mathrm{kWh}$ (compter kWh = kW × heures).
- $220\ \mathrm{V} \times 5\ \mathrm{A} = 1100\ \mathrm{W} = 1{,}1\ \mathrm{kW}$.
- Si $P = RI^2$ : doubler $I$ quadruple $P$ (carré !).
- Si $P = U^2/R$ à $U$ fixé : diviser $R$ par 2 double $P$.
- Vérification de cohérence : $RI^2 = U^2/R$ doit donner le même nombre (via $U = RI$).
- Un récepteur idéal (résistance pure) : $\eta = 0\ \mathrm{\%}$ côté utile mécanique — toute l’énergie part en chaleur ; une lampe : $P_{\text{lumineuse}} + P_{\text{chaleur}} = P_{\text{fournie}}$.
:::
