---
titre: Sujet type BAC — Puissance, loi de Pouillet et rendement
difficulte: 3
type: bac
annee: 2023
indices:
  - Identifie d’abord quelles grandeurs sont données : U, I ou R → choisis la forme de Pouillet adaptée.
  - Convertis toujours le temps en secondes pour les joules, ou reste en kWh avec kW et heures.
  - Pour le rendement : η = P_utile/P_fournie, et P_fournie = P_utile + P_pertes.
---

## Énoncé

**Contexte.** Un circuit est alimenté par un générateur de tension $U = 24\\ \\mathrm{V}$. Deux récepteurs sont associés en dérivation : une lampe $L$ ($P_L = 6\\ \\mathrm{W}$) et une résistance de chauffage $R = 48\\ \\mathrm{\\Omega}$. On suppose les conducteurs idéaux.

**Partie A — Caractérisation des récepteurs** (4 points)

1. Calculer l’intensité qui traverse la lampe $L$. (1 pt)
2. Calculer l’intensité qui traverse la résistance $R$. (1 pt)
3. Calculer l’intensité totale débitée par le générateur. (1 pt)
4. Calculer la puissance totale fournie par le générateur et vérifier qu’elle est égale à la somme des puissances reçues. (1 pt)

**Partie B — Effet Joule** (3 points)

5. Calculer la puissance dissipée par la résistance $R$ sous forme de chaleur. (1 pt)
6. Calculer l’énergie dissipée par $R$ en $10\\ \\mathrm{min}$. (1 pt)
7. Si l’on double l’intensité traversant $R$ (à $R$ constant), que devient la puissance Joule ? Justifier. (1 pt)

**Partie C — Rendement et énergie** (3 points)

8. Une pompe à eau solaire (installation typique des villages sénégalais) fournit une puissance mécanique utile de $450\\ \\mathrm{W}$ pour une puissance électrique reçue de $600\\ \\mathrm{W}$ : calculer son rendement. (1 pt)
9. Calculer l’énergie totale consommée par la lampe $L$ ($6\\ \\mathrm{W}$) si elle reste allumée pendant 30 jours, en $\\mathrm{kWh}$. (1 pt)
10. Expliquer pourquoi les fils d’alimentation doivent avoir une faible résistance (loi de Joule). (1 pt)

**Barème total : 10 points**

## Solution

**1. Intensité de la lampe.**

$$
I_L = \frac{P_L}{U} = \frac{6}{24} = 0{,}25\ \mathrm{A}
$$

**2. Intensité de la résistance.**

Loi d’Ohm :

$$
I_R = \frac{U}{R} = \frac{24}{48} = 0{,}50\ \mathrm{A}
$$

**3. Intensité totale (dérivation).**

$$
I = I_L + I_R = 0{,}25 + 0{,}50 = 0{,}75\ \mathrm{A}
$$

**4. Puissance totale du générateur.**

$$
P_{\text{gén}} = U \times I = 24 \times 0{,}75 = 18\ \mathrm{W}
$$

Vérification : $P_L = 6\\ \\mathrm{W}$ et $P_R = UI_R = 24 \\times 0{,}50 = 12\\ \\mathrm{W}$ :

$$
P_L + P_R = 6 + 12 = 18\ \mathrm{W} = P_{\text{gén}} \ \checkmark
$$

Le bilan de puissance est vérifié : ce qui est fourni est reçu.

**5. Puissance Joule de $R$.**

$$
P_J = R I_R^{2} = 48 \times (0{,}50)^{2} = 48 \times 0{,}25 = 12\ \mathrm{W}
$$

(Équivalent : $P_J = U^{2}/R = 576/48 = 12\\ \\mathrm{W}$ : toute la puissance de cette résistance part en chaleur.)

**6. Énergie dissipée en $10\\ \\mathrm{min}$.**

$t = 10\\ \\mathrm{min} = 600\\ \\mathrm{s}$ :

$$
W_J = P_J \times t = 12 \times 600 = 7200\ \mathrm{J}
$$

**7. Effet de la double intensité.**

La loi de Pouillet est en $I^{2}$ : si $I$ est doublé, $P_J$ est **quadruplé** ($2^{2} = 4$) :

$$
P_J' = R(2I)^{2} = 4RI^{2} = 4 \times 12 = 48\ \mathrm{W}
$$

C’est pourquoi les surintensités chauffent dangereusement les câbles et peuvent provoquer un incendie.

**8. Rendement de la pompe.**

$$
\eta = \frac{P_{\text{utile}}}{P_{\text{fournie}}} \times 100 = \frac{450}{600} \times 100 = 75\ \mathrm{\%}
$$

Les $150\\ \\mathrm{W}$ restants sont perdus (chaleur du moteur, frottements).

**9. Énergie de la lampe sur 30 jours.**

$P_L = 6\\ \\mathrm{W} = 0{,}006\\ \\mathrm{kW}$ ; $t = 30 \\times 24 = 720\\ \\mathrm{h}$ :

$$
W = P \times t = 0{,}006 \times 720 = 4{,}32\ \mathrm{kWh}
$$

**10. Faible résistance des fils.**

Dans un fil, l’effet Joule dissipe $P_J = RI^{2}$ : pour un courant $I$ donné, plus la résistance du fil est faible, moins il chauffe et moins d’énergie est perdue ($W = RI^{2}t$). C’est aussi ce qui évite les surchauffes (les fils fins ont une grande $R$ et chauffent dangereusement). D’où l’usage de cuivre de section adaptée dans les installations électriques.

:::methode Ce que le correcteur attend
- Les trois formes de Pouillet choisies selon les données ($P_L/U$, $U/R$, $RI^2$).
- Bilan de puissance vérifié chiffrément ($\\sum P_{\\text{reçues}} = P_{\\text{gén}}$).
- Temps converti en secondes pour les joules, en heures avec des kW pour les kWh.
- La loi en $I^{2}$ explicitée pour justifier le quadruplement.
- Rendement en pourcentage avec $\\eta < 100\\ \\mathrm{\\%}$.
:::
