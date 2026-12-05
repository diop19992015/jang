---
titre: Sujet type BAC — Mesure des tensions dans un circuit mixte
difficulte: 3
type: bac
annee: 2023
indices:
  - Distingue d’abord les dipôles en série de ceux en dérivation avant d’écrire les relations.
  - Les tensions en série s’ajoutent ; en dérivation elles sont égales.
  - Rédige chaque mesure avec incertitude et unité, et convertis les durées en secondes si besoin.
---

## Énoncé

**Contexte.** Une pile de tension $U = 9\ \mathrm{V}$ alimente un circuit composé de deux résistors $R_1$ et $R_2$ montés en **série**, aux bornes desquels on mesure $U_1 = 3{,}5\ \mathrm{V}$. Un voltmètre de calibre $0 \sim 15\ \mathrm{V}$ mesure $U_2$ aux bornes de $R_2$.

**Partie A — Lois des tensions** (3,5 points)

1. Donner la relation entre $U$, $U_1$ et $U_2$, et calculer $U_2$. (1,5 pt)
2. Rédiger la mesure $U_2$ avec son incertitude (calibre $0 \sim 15\ \mathrm{V}$ : $\pm 0{,}5\ \mathrm{V}$). (1 pt)
3. Les résistors $R_1$ et $R_2$ sont-ils en série ou en dérivation ? Justifier par le nombre de chemins du courant. (1 pt)

**Partie B — Mesure et branche en dérivation** (3 points)

4. On branche maintenant une lampe $L$ en **dérivation** aux bornes de $R_2$. Quelle tension $U_L$ reçoit la lampe ? Justifier. (1 pt)
5. On branche par erreur un **voltmètre en série** dans la branche de la lampe. Expliquer pourquoi la lampe ne s’allume presque pas. (1 pt)
6. Un relevé donne $U_L = (3{,}5 \pm 0{,}5)\ \mathrm{V}$. Calculer l’incertitude relative en pourcentage. (1 pt)

**Partie C — Énergie et nature de la tension** (3,5 points)

7. Calculer l’énergie fournie par la pile quand $q = 12\ \mathrm{C}$ circulent ($W = U \cdot q$). (1 pt)
8. On branche un appareil sur le réseau $220\ \mathrm{V}$, $50\ \mathrm{Hz}$. Donner la tension crête et la période. (1,5 pt)
9. Préciser si la tension d’une pile et celle du réseau sont continues ou variables. (1 pt)

**Barème total : 10 points**

## Solution

**1. Relation et calcul de $U_2$.**

$R_1$ et $R_2$ sont en **série** (un seul chemin) : les tensions s’ajoutent.

$$
U = U_1 + U_2 \quad \Rightarrow \quad U_2 = U - U_1 = 9 - 3{,}5 = 5{,}5\ \mathrm{V}
$$

La tension aux bornes de $R_2$ est $U_2 = 5{,}5\ \mathrm{V}$.

**2. Mesure rédigée.**

Calibre $0 \sim 15\ \mathrm{V}$, incertitude $\pm 0{,}5\ \mathrm{V}$ :

$$
U_2 = (5{,}5 \pm 0{,}5)\ \mathrm{V}
$$

La valeur vraie est comprise entre $5{,}0\ \mathrm{V}$ et $6{,}0\ \mathrm{V}$.

**3. Montage.**

$R_1$ et $R_2$ sont en **série** : le courant ne dispose que d’**un seul chemin**, il traverse $R_1$ puis $R_2$ sans se séparer. En dérivation, les deux résistors relieraient les mêmes deux points et le courant se partagerait.

**4. Tension de la lampe en dérivation.**

La lampe est en **dérivation** aux bornes de $R_2$ : elle relie exactement les mêmes deux points que $R_2$, donc elle reçoit la même tension :

$$
U_L = U_2 = 5{,}5\ \mathrm{V}
$$

C’est le principe des prises domestiques : tous les dipôles en dérivation ont la même tension.

**5. Voltmètre en série dans la branche.**

Le voltmètre possède une résistance **très élevée** : inséré en série avec la lampe, il limite fortement le courant de la branche ($I$ devient quasi nul), la lampe ne s’allume pas (ou presque) et le voltmètre lit alors presque toute la tension de la branche ($\approx 5{,}5\ \mathrm{V}$). Le bon branchement pour mesurer le courant de la lampe est l’**ampèremètre en série** ; le voltmètre, lui, va **en dérivation** aux bornes de la lampe.

**6. Incertitude relative.**

$$
\frac{U(U_L)}{U_L} \times 100 = \frac{0{,}5}{3{,}5} \times 100 \approx 14\ \mathrm{\%}
$$

L’incertitude relative est d’environ $14\ \mathrm{\%}$ : assez élevée, on gagnerait à utiliser un calibre plus fin ($0 \sim 6\ \mathrm{V}$ si disponible).

**7. Énergie fournie.**

Données : $U = 9\ \mathrm{V}$, $q = 12\ \mathrm{C}$.

$$
W = U \cdot q = 9 \times 12 = 108\ \mathrm{J}
$$

La pile fournit $W = 108\ \mathrm{J}$.

**8. Réseau 220 V, 50 Hz.**

$$
U_{\text{crête}} = U_{\text{eff}} \times \sqrt{2} = 220 \times 1{,}41 \approx 311\ \mathrm{V}
$$

$$
T = \frac{1}{f} = \frac{1}{50} = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}
$$

La tension crête vaut environ $311\ \mathrm{V}$ et la période $20\ \mathrm{ms}$.

**9. Nature des tensions.**

- La tension d’une pile est **continue** (CC) : valeur constante, polarité fixe.
- La tension du réseau est **variable sinusoïdale** (CA) : elle alterne autour de zéro 50 fois par seconde.

:::methode Ce que le correcteur attend
- Les relations **écrites avant** les calculs : $U = U_1 + U_2$, $U_L = U_2$.
- Les mesures rédigées **valeur ± incertitude avec unité**.
- Le vocabulaire : série (un chemin), dérivation (mêmes points), continue, sinusoïdale, efficace, crête.
- $W = U \cdot q$ avec l’unité $\mathrm{J}$.
:::

:::erreur Pièges classiques
1. Écrire $U_2 = U_1 - U$ ou additionner à l’envers : en série, $U_2 = U - U_1$.
2. Croire qu’en dérivation la lampe reçoit $U - U_2$ : elle reçoit **exactement** $U_2$.
3. Oublier l’incertitude ou l’unité dans la rédaction.
4. Donner $U_{\text{crête}} = 220\ \mathrm{V}$ : c’est l’efficace ; la crête est $\approx 311\ \mathrm{V}$.
:::
