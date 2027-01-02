---
titre: Transformateur, lignes de transport et facture d’électricité
difficulte: 1
type: entrainement
indices:
  - Pour le transformateur, applique $U_1/U_2 = N_1/N_2$.
  - Pour les pertes, calcule d’abord $I = P/U$ puis $P_{\text{pertes}} = RI^2$.
  - Pour la facture, convertis en kWh avant de multiplier par le tarif.
---

## Énoncé

On donne : $U = 230$ V, $f = 50$ Hz, $1\ \text{kWh} = 3{,}6 \times 10^{6}$ J.

**Partie A — Transformateur**

Un transformateur abaisseur reçoit une tension alternative $U_1 = 5\,000$ V. Son primaire compte $N_1 = 2\,500$ spires et son secondaire $N_2 = 100$ spires. L’intensité au primaire est $I_1 = 4$ A (transformateur considéré comme idéal).

1. Calculer la tension $U_2$ au secondaire.
2. Calculer l’intensité $I_2$ au secondaire.
3. Calculer la puissance reçue et vérifier qu’elle est conservée.

**Partie B — Pertes en ligne**

Une ligne de transport a une résistance $R_{\text{ligne}} = 10\ \Omega$. Elle transporte la puissance calculée à la question 3 sous deux tensions : $U_1 = 5\,000$ V et, après élévation, $U' = 50\,000$ V.

4. Calculer l’intensité pour chaque mode de transport.
5. Calculer les pertes Joule dans chaque cas, puis le rapport entre les deux.

**Partie C — Facture**

6. Une lampe de 100 W fonctionne 6 heures par jour. Calculer l’énergie consommée en kWh pendant 30 jours.
7. Calculer le coût de cette consommation à 100 F CFA le kWh.

## Solution

**Partie A**

**1. Tension au secondaire.**

$$
\frac{U_1}{U_2} = \frac{N_1}{N_2}
\Rightarrow
U_2 = U_1 \times \frac{N_2}{N_1} = 5\,000 \times \frac{100}{2\,500} = 200\ \text{V}
$$

La tension est abaissée de 5 000 V à **200 V**.

**2. Intensité au secondaire.**

Le transformateur étant idéal, $U_1I_1 = U_2I_2$ :
$$
I_2 = I_1 \times \frac{U_1}{U_2} = 4 \times \frac{5\,000}{200} = 100\ \text{A}
$$

**3. Puissance.**

$$
P = U_1 I_1 = 5\,000 \times 4 = 20\,000\ \text{W} = 20\ \text{kW}
$$
$$
P' = U_2 I_2 = 200 \times 100 = 20\,000\ \text{W}
$$

Les deux puissances sont égales : la puissance est bien **conservée** dans un transformateur idéal. ✓

**Partie B**

**4. Intensités.**

Premier mode ($U_1 = 5\,000$ V) :
$$
I = \frac{P}{U_1} = \frac{20\,000}{5\,000} = 4\ \text{A}
$$

Mode après élévation ($U' = 50\,000$ V) :
$$
I' = \frac{P}{U'} = \frac{20\,000}{50\,000} = 0{,}4\ \text{A}
$$

**5. Pertes Joule.**

$$
P_{\text{pertes}} = R\,I^{2} = 10 \times 4^{2} = 160\ \text{W}
$$
$$
P'_{\text{pertes}} = R\,(I')^{2} = 10 \times 0{,}4^{2} = 1{,}6\ \text{W}
$$

Rapport :
$$
\frac{P_{\text{pertes}}}{P'_{\text{pertes}}} = \frac{160}{1{,}6} = 100
$$

Les pertes sont divisées par **100** quand la tension est multipliée par 10 — c’est précisément le rapport $1/U^2$. C’est l’intérêt du transport en haute tension.

**Partie C**

**6. Énergie consommée.**

$$
E = P \times t = 0{,}100\ \text{kW} \times 6\ \text{h/j} \times 30\ \text{j} = 18\ \text{kWh}
$$

Vérification : $E = 18 \times 3{,}6$ MJ $= 6{,}48 \times 10^{7}$ J.

**7. Coût.**

$$
\text{Coût} = 18 \times 100 = 1\,800\ \text{F CFA}
$$

La lampe coûte **1 800 F CFA** d’énergie sur 30 jours (hors abonnement).

:::remarque Contrôle
Le rapport de pertes de 100 confirme la loi en $1/U^2$. La lampe de 100 W est une lampe à incandescence : une lampe LED de 10 W donnant le même éclairage consommerait dix fois moins (1,8 kWh, soit 180 F CFA).
:::
