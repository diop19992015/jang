---
titre: Mesure et propriétés des tensions
difficulte: 1
type: entrainement
indices:
  - Voltmètre en dérivation, ampèremètre en série : n’inverse jamais les deux.
  - En série les tensions s’ajoutent, en dérivation elles sont égales.
  - Rédige toujours la mesure avec son incertitude et l’unité V.
---

## Énoncé

**Partie A. Définition et unité**

1. Donner la définition de la tension entre deux points et son unité SI.
2. Calculer l’énergie $W$ fournie par une tension $U = 9\ \mathrm{V}$ quand $q = 5\ \mathrm{C}$ circulent.
3. Combien de volts dans $1{,}5\ \mathrm{kV}$ ? Dans $250\ \mathrm{mV}$ ?

**Partie B. Mesure**

4. Comment se branche un voltmètre ? Justifier.
5. On mesure environ $3{,}6\ \mathrm{V}$ : quel calibre choisir parmi $0 \sim 3\ \mathrm{V}$ et $0 \sim 15\ \mathrm{V}$ ? Quelle incertitude ?
6. Avec le calibre $0 \sim 3\ \mathrm{V}$, la lecture est $2{,}45\ \mathrm{V}$. Rédiger la mesure avec son incertitude.
7. Expliquer ce qui se passe si l’on branche un voltmètre en série dans un circuit avec une lampe.

**Partie C. Propriétés**

8. Deux résistors en série reçoivent $U_1 = 3{,}2\ \mathrm{V}$ et $U_2 = 4{,}8\ \mathrm{V}$. Quelle est la tension totale ?
9. Deux lampes en dérivation sont reliées à une source de $220\ \mathrm{V}$. Quelle tension reçoit chacune ?
10. Deux piles de $1{,}5\ \mathrm{V}$ sont associées en série (pônes appropriés). Quelle tension totale ? Si elles sont en opposition ?
11. Rédiger la tension efficace et la tension crête du réseau $220\ \mathrm{V}$, $50\ \mathrm{Hz}$, et donner la période.

## Solution

**1. Définition.**

La tension $U_{AB}$ entre deux points A et B est la différence de potentiels électriques de ces points ; elle correspond à l’énergie échangée par unité de charge. Son unité SI est le **volt** ($\mathrm{V}$), avec $1\ \mathrm{V} = 1\ \mathrm{J/C}$.

**2. Énergie.**

Données : $U = 9\ \mathrm{V}$, $q = 5\ \mathrm{C}$.

$$
W = U \cdot q = 9\ \mathrm{V} \times 5\ \mathrm{C} = 45\ \mathrm{J}
$$

L’énergie fournie est $W = 45\ \mathrm{J}$.

**3. Conversions.**

$$
1{,}5\ \mathrm{kV} = 1{,}5 \times 1000 = 1500\ \mathrm{V}
$$

$$
250\ \mathrm{mV} = 250 \times 10^{-3}\ \mathrm{V} = 0{,}25\ \mathrm{V}
$$

**4. Branchement du voltmètre.**

Le voltmètre se branche **en dérivation** : ses deux bornes sont reliées aux deux points (bornes du dipôle) entre lesquels on veut mesurer la tension. Il doit comparer les potentiels sans prendre le courant principal : sa résistance élevée ne perturbe donc pas le circuit.

**5. Choix du calibre.**

La tension attendue ($3{,}6\ \mathrm{V}$) dépasse $3\ \mathrm{V}$ : on choisit le calibre $0 \sim 15\ \mathrm{V}$, dont l’incertitude est $\pm 0{,}5\ \mathrm{V}$. Le calibre $0 \sim 3\ \mathrm{V}$ serait dépassé (aiguille à fond à droite).

**6. Mesure rédigée.**

Sur le calibre $0 \sim 3\ \mathrm{V}$, l’incertitude est $\pm 0{,}1\ \mathrm{V}$ :

$$
U = (2{,}45 \pm 0{,}1)\ \mathrm{V}
$$

La valeur vraie est comprise entre $2{,}35\ \mathrm{V}$ et $2{,}55\ \mathrm{V}$.

**7. Voltmètre en série.**

Sa résistance est très élevée : inséré en série, le voltmètre limite fortement le courant du circuit, la lampe ne s’allume pas (ou très faiblement) et la mesure obtenue n’est plus la tension aux bornes de la lampe mais une part de la tension de la pile. C’est le montage interdit.

**8. Deux tensions en série.**

$$
U = U_1 + U_2 = 3{,}2 + 4{,}8 = 8\ \mathrm{V}
$$

La tension totale est $U = 8\ \mathrm{V}$.

**9. Dérivation.**

En dérivation, les dipôles reçoivent la même tension :

$$
U_1 = U_2 = 220\ \mathrm{V}
$$

Chaque lampe reçoit $220\ \mathrm{V}$, exactement la tension du réseau.

**10. Deux piles.**

En série (bornes − + ⧺ − +) : $U = 1{,}5 + 1{,}5 = 3\ \mathrm{V}$.
En opposition (+ face à +) : $U = 1{,}5 - 1{,}5 = 0\ \mathrm{V}$ : les piles se neutralisent.

**11. Réseau 220 V, 50 Hz.**

$U_{\text{eff}} = 220\ \mathrm{V}$ (valeur indiquée par les appareils) et :

$$
U_{\text{crête}} = 220 \times \sqrt{2} \approx 220 \times 1{,}41 \approx 311\ \mathrm{V}
$$

Période :

$$
T = \frac{1}{f} = \frac{1}{50} = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}
$$

:::remarque Contrôle des résultats
Les tensions obtenues sont cohérentes : des piles donnent quelques volts, le réseau $220\ \mathrm{V}$, la crête est toujours **supérieure** à l’efficace ($311 > 220$) et la période à $50\ \mathrm{Hz}$ est de $20\ \mathrm{ms}$. Si la crête était inférieure à l’efficace, la formule $\sqrt{2}$ est inversée.
:::
