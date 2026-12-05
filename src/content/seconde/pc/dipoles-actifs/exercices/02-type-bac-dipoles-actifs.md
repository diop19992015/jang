---
titre: Sujet type BAC — Générateur réel, puissance et énergie
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris U = ℰ − rI avant tout calcul : la chute interne se soustrait.
  - Distingue P = ℰI (délivré) et P = UI (reçu) : leur différence vaut rI².
  - Convertis t en secondes pour W en J, ou garde t en heures pour W en kWh.
---

## Énoncé

**Contexte.** Un générateur de laboratoire a une f.e.m. $\mathcal{E} = 24\ \mathrm{V}$ et une résistance interne $r = 0{,}6\ \Omega$. Il est relié à un résistor $R = 14{,}4\ \Omega$ (circuit extérieur simple).

**Partie A — Générateur réel** (3,5 points)

1. Calculer l’intensité $I$ qui circule dans le circuit. (1,5 pt)
2. Calculer la tension $U$ aux bornes du générateur. Vérifier que $U < \mathcal{E}$. (1 pt)
3. Calculer le courant de court-circuit $I_{\text{cc}}$ de ce générateur. (1 pt)

**Partie B — Puissance** (3,5 points)

4. Calculer la puissance délivrée par le générateur : $P_G = \mathcal{E} \cdot I$. (1 pt)
5. Calculer la puissance reçue par le résistor : $P_R = U \cdot I$. (1 pt)
6. Calculer la puissance dissipée dans la résistance interne $P_r = r \cdot I^2$, puis vérifier la loi de Pouillet : $P_G = P_R + P_r$. (1,5 pt)

**Partie C — Énergie et association** (3 points)

7. Calculer l’énergie fournie par le générateur pendant $t = 5\ \mathrm{min}$, en joules puis en $\mathrm{kWh}$. (1,5 pt)
8. On associe un second générateur identique en série (même sens). Donner la nouvelle f.e.m., la nouvelle résistance interne et le nouveau courant $I'$. (1,5 pt)

**Barème total : 10 points**

## Solution

**1. Intensité du circuit.**

Le circuit comporte en série $\mathcal{E}$, $r$ et $R$ :

$$
I = \frac{\mathcal{E}}{R + r} = \frac{24}{14{,}4 + 0{,}6} = \frac{24}{15} = 1{,}6\ \mathrm{A}
$$

L’intensité est $I = 1{,}6\ \mathrm{A}$.

**2. Tension aux bornes.**

$$
U = \mathcal{E} - r \cdot I = 24 - 0{,}6 \times 1{,}6 = 24 - 0{,}96 = 23{,}04\ \mathrm{V}
$$

$U = 23{,}04\ \mathrm{V} < \mathcal{E} = 24\ \mathrm{V}$ ✓ (en charge, la tension est toujours inférieure à la f.e.m.).

On peut aussi vérifier : $U = R \cdot I = 14{,}4 \times 1{,}6 = 23{,}04\ \mathrm{V}$ ✓.

**3. Courant de court-circuit.**

En court-circuit ($U = 0\ \mathrm{V}$) :

$$
I_{\text{cc}} = \frac{\mathcal{E}}{r} = \frac{24}{0{,}6} = 40\ \mathrm{A}
$$

Le courant de court-circuit vaut $40\ \mathrm{A}$ : beaucoup plus élevé que le courant en charge, d’où l’interdiction de court-circuiter un générateur.

**4. Puissance délivrée.**

$$
P_G = \mathcal{E} \cdot I = 24 \times 1{,}6 = 38{,}4\ \mathrm{W}
$$

**5. Puissance reçue par $R$.**

$$
P_R = U \cdot I = 23{,}04 \times 1{,}6 = 36{,}864\ \mathrm{W} \approx 36{,}9\ \mathrm{W}
$$

**6. Pertes internes et vérification.**

$$
P_r = r \cdot I^2 = 0{,}6 \times 1{,}6^2 = 0{,}6 \times 2{,}56 = 1{,}536\ \mathrm{W} \approx 1{,}5\ \mathrm{W}
$$

Vérification (loi de Pouillet) :

$$
P_R + P_r = 36{,}864 + 1{,}536 = 38{,}4\ \mathrm{W} = P_G \quad \checkmark
$$

Toute l’énergie fournie est bien répartie : $36{,}9\ \mathrm{W}$ dans le résistor, $1{,}5\ \mathrm{W}$ perdus en chaleur dans $r$.

**7. Énergie en 5 minutes.**

Données : $P_G = 38{,}4\ \mathrm{W}$, $t = 5\ \mathrm{min} = 300\ \mathrm{s}$.

$$
W = P_G \cdot t = 38{,}4 \times 300 = 11\ 520\ \mathrm{J}
$$

En $\mathrm{kWh}$ : $t = 5\ \mathrm{min} = 5/60\ \mathrm{h} = 0{,}0833\ \mathrm{h}$

$$
W = 38{,}4 \times 10^{-3}\ \mathrm{kW} \times 0{,}0833\ \mathrm{h} \approx 0{,}0032\ \mathrm{kWh}
$$

**8. Deux générateurs en série (même sens).**

$$
\mathcal{E}' = 2\mathcal{E} = 48\ \mathrm{V} \qquad r' = 2r = 1{,}2\ \Omega
$$

Nouveau courant :

$$
I' = \frac{\mathcal{E}'}{R + r'} = \frac{48}{14{,}4 + 1{,}2} = \frac{48}{15{,}6} \approx 3{,}08\ \mathrm{A}
$$

Le courant passe de $1{,}6\ \mathrm{A}$ à environ $3{,}1\ \mathrm{A}$ (un peu moins du double : la résistance interne a aussi doublé).

:::methode Ce que le correcteur attend
- Les formules **écrites puis remplacées** : $I = \mathcal{E}/(R+r)$, $U = \mathcal{E} - rI$ avec les unités.
- La **vérification** de la loi de Pouillet avec les trois puissances.
- Les conversions de temps explicites ($5\ \mathrm{min} = 300\ \mathrm{s}$).
- Le bilan : $\mathcal{E}I = UI + rI^2$.
:::

:::erreur Pièges classiques
1. Écrire $I = \mathcal{E}/R$ en oubliant $r$ : le courant serait faux ($1{,}67\ \mathrm{A}$ au lieu de $1{,}6\ \mathrm{A}$).
2. $U = \mathcal{E} + rI$ : le signe doit être **moins**.
3. Confondre $P_G$ et $P_R$ : la différence est précisément $rI^2$.
4. Donner $W$ en $\mathrm{J}$ sans convertir les minutes ($38{,}4 \times 5 = 192$ est faux).
:::
