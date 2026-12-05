---
titre: Condensateur : capacité, charge et énergie
difficulte: 1
type: entrainement
indices:
  - Convertis C en farads (µF → 10⁻⁶ F) et R en ohms avant tout calcul.
  - C = Q/U ; Q = CU ; E = ½CU² ; τ = RC.
  - Après t = τ, la charge atteint 63 % de sa valeur finale (charge) ou il reste 37 % (décharge).
---

## Énoncé

1. Définir la capacité d’un condensateur et donner son unité SI.
2. Un condensateur de $C = 22\\ \\mathrm{\\mu F}$ est chargé sous $U = 9{,}0\\ \\mathrm{V}$. Calculer la charge $Q$ emmagasinée.
3. Calculer l’énergie emmagasinée par ce condensateur.
4. Un condensateur de $C = 100\\ \\mathrm{\\mu F}$ porte une charge $Q = 6{,}0 \\times 10^{-3}\\ \\mathrm{C}$. Quelle est sa tension ?
5. Calculer la constante de temps $\\tau$ d’un circuit composé de $R = 47\\ \\mathrm{k\\Omega}$ et $C = 10\\ \\mathrm{\\mu F}$.
6. Après combien de temps la charge est-elle quasiment terminée ?
7. Que signifie « après $\\tau$, il reste 37 % de la charge » lors d’une décharge ?
8. Un condensateur plan a des armatures carrées de côté $L = 0{,}10\\ \\mathrm{m}$ séparées de $d = 1{,}0\\ \\mathrm{mm}$. Calculer sa capacité ($\\varepsilon_0 = 8{,}85 \\times 10^{-12}\\ \\mathrm{F \\cdot m^{-1}}$).

## Solution

**1. Définition.**

La capacité $C$ est le rapport de la charge emmagasinée à la tension aux bornes : $C = Q/U$. Son unité SI est le **farad** ($\\mathrm{F}$), avec $1\\ \\mathrm{F} = 1\\ \\mathrm{C \\cdot V^{-1}}$.

**2. Charge du condensateur.**

$C = 22\\ \\mathrm{\\mu F} = 2{,}2 \\times 10^{-5}\\ \\mathrm{F}$ :

$$
Q = CU = 2{,}2 \times 10^{-5} \times 9{,}0 = 1{,}98 \times 10^{-4}\ \mathrm{C} \approx 2{,}0 \times 10^{-4}\ \mathrm{C}
$$

**3. Énergie emmagasinée.**

$$
E = \frac{1}{2} C U^{2} = \frac{1}{2} \times 2{,}2 \times 10^{-5} \times 9{,}0^{2} = 1{,}1 \times 10^{-5} \times 81 = 8{,}9 \times 10^{-4}\ \mathrm{J}
$$

Contrôle par $E = \\frac{1}{2}QU = \\frac{1}{2} \\times 1{,}98 \\times 10^{-4} \\times 9 = 8{,}9 \\times 10^{-4}\\ \\mathrm{J}$ ✓.

**4. Tension à partir de la charge.**

$C = 100\\ \\mathrm{\\mu F} = 10^{-4}\\ \\mathrm{F}$ :

$$
U = \frac{Q}{C} = \frac{6{,}0 \times 10^{-3}}{10^{-4}} = 60\ \mathrm{V}
$$

**5. Constante de temps.**

$R = 47\\ \\mathrm{k\\Omega} = 4{,}7 \\times 10^{4}\\ \\mathrm{\\Omega}$, $C = 10\\ \\mathrm{\\mu F} = 10^{-5}\\ \\mathrm{F}$ :

$$
\tau = RC = 4{,}7 \times 10^{4} \times 10^{-5} = 0{,}47\ \mathrm{s}
$$

**6. Durée de la charge.**

La charge est quasiment terminée après environ $5\\tau$ :

$$
t \approx 5 \times 0{,}47 = 2{,}35\ \mathrm{s}
$$

**7. Signification des 37 %.**

Lors de la décharge, $Q(t) = Q_{\\text{max}}e^{-t/\\tau}$ : au bout d’un temps $\\tau$, il ne reste que $e^{-1} \\approx 0{,}37$ de la charge initiale, soit $37\\ \\mathrm{\\%}$ (la tension est aussi à $37\\ \\mathrm{\\%}$ de sa valeur initiale). La décharge est donc **exponentielle** : elle ralentit au fil du temps.

**8. Condensateur plan.**

$S = L^{2} = (0{,}10)^{2} = 0{,}01\\ \\mathrm{m^{2}}$ ; $d = 1{,}0\\ \\mathrm{mm} = 1{,}0 \\times 10^{-3}\\ \\mathrm{m}$ :

$$
C = \varepsilon_0 \frac{S}{d} = 8{,}85 \times 10^{-12} \times \frac{0{,}01}{1{,}0 \times 10^{-3}} = 8{,}85 \times 10^{-14}\ \mathrm{F} \approx 89\ \mathrm{pF}
$$

Ordre de grandeur typique d’un condensateur à air : quelques dizaines de picofarads.
