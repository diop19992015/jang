---
titre: Sujet type BAC — Condensateur : capacité, charge-décharge, énergie
difficulte: 3
type: bac
annee: 2023
indices:
  - Convertis µF → F, kΩ → Ω, mm → m avant tout calcul.
  - τ = RC : après 5τ, la charge est terminée ; la décharge est exponentielle (jamais linéaire).
  - E = ½CU² : le carré de la tension double l’énergie pour un doublement d’U.
---

## Énoncé

**Contexte.** Un circuit RC est composé d’un générateur de tension $U_0 = 20\\ \\mathrm{V}$, d’une résistance $R = 100\\ \\mathrm{k\\Omega}$ et d’un condensateur $C = 47\\ \\mathrm{\\mu F}$ initialement déchargé. On ferme l’interrupteur à $t = 0$. On donne $\\varepsilon_0 = 8{,}85 \\times 10^{-12}\\ \\mathrm{F \\cdot m^{-1}}$.

**Partie A — Capacité et charge** (3 points)

1. Calculer la constante de temps $\\tau$ du circuit. (1 pt)
2. Calculer la charge maximale $Q_{\\text{max}}$ du condensateur quand il est totalement chargé. (1 pt)
3. Après combien de temps la charge est-elle terminée (à 99 %) ? (1 pt)

**Partie B — Décharge** (3 points)

4. On remplace le générateur par un court-circuit : le condensateur se décharge. Quelle fraction de la charge reste-t-il après un temps $\\tau$ ? (1 pt)
5. Après quel temps reste-t-il environ $5\\ \\mathrm{\\%}$ de la charge ? Justifier par le calcul. (1 pt)
6. Expliquer pourquoi la courbe de décharge n’est pas une droite. (1 pt)

**Partie C — Énergie** (3 points)

7. Calculer l’énergie emmagasinée dans le condensateur totalement chargé. (1 pt)
8. Si l’on remplace le condensateur par un modèle de capacité doublée (même $U_0$), que devient l’énergie ? Justifier. (1 pt)
9. Calculer la capacité d’un condensateur plan dont les armatures ont une surface $S = 2{,}0 \\times 10^{-3}\\ \\mathrm{m^{2}}$ et sont séparées de $d = 0{,}50\\ \\mathrm{mm}$. (1 pt)

**Partie D — Application** (1 point)

10. Citer une application concrète du condensateur dans la vie courante et justifier par une formule du chapitre. (1 pt)

**Barème total : 10 points**

## Solution

**1. Constante de temps.**

$R = 100\\ \\mathrm{k\\Omega} = 10^{5}\\ \\mathrm{\\Omega}$, $C = 47\\ \\mathrm{\\mu F} = 4{,}7 \\times 10^{-5}\\ \\mathrm{F}$ :

$$
\tau = RC = 10^{5} \times 4{,}7 \times 10^{-5} = 4{,}7\ \mathrm{s}
$$

**2. Charge maximale.**

$$
Q_{\text{max}} = C U_0 = 4{,}7 \times 10^{-5} \times 20 = 9{,}4 \times 10^{-4}\ \mathrm{C} = 0{,}94\ \mathrm{mC}
$$

**3. Durée de la charge.**

La charge atteint plus de $99\\ \\mathrm{\\%}$ après $5\\tau$ :

$$
t = 5\tau = 5 \times 4{,}7 = 23{,}5\ \mathrm{s}
$$

**4. Fraction restante après $\\tau$.**

Lors de la décharge : $Q(\\tau) = Q_{\\text{max}}e^{-1} = 0{,}37\\,Q_{\\text{max}}$ : il reste **37 %** de la charge initiale (et la tension aussi).

**5. Temps pour $5\\ \\mathrm{\\%}$.**

$$
e^{-t/\tau} = 0{,}05 \Rightarrow -\frac{t}{\tau} = \ln(0{,}05) = -3{,}0 \Rightarrow t = 3\tau \approx 14\ \mathrm{s}
$$

($\\ln(0{,}05) \\approx -2{,}996 \\approx -3$ : après environ $3\\tau$, il ne reste que $5\\ \\mathrm{\\%}$.)

**6. Forme de la courbe.**

La décharge suit une loi **exponentielle** $Q(t) = Q_{\\text{max}}e^{-t/\\tau}$ : la décroissance est rapide au début puis ralentit (pente décroissante en valeur absolue), s’asymptotant vers 0 sans jamais l’atteindre. Une droite supposerait une vitesse de décharge constante, ce qui n’est pas le cas : la « force motrice » (la tension $U_C$) diminue au fur et à mesure.

**7. Énergie emmagasinée.**

$$
E = \frac{1}{2} C U_0^{2} = \frac{1}{2} \times 4{,}7 \times 10^{-5} \times 20^{2} = 2{,}35 \times 10^{-5} \times 400 = 9{,}4 \times 10^{-3}\ \mathrm{J}
$$

**8. Capacité doublée.**

$E = \\frac{1}{2}CU^{2}$ : à $U$ constant, $E$ est **proportionnel à $C$** : si $C$ double, l’énergie **double** ($E' = 2E = 1{,}88 \\times 10^{-2}\\ \\mathrm{J}$).

**9. Condensateur plan.**

$d = 0{,}50\\ \\mathrm{mm} = 5{,}0 \\times 10^{-4}\\ \\mathrm{m}$ :

$$
C = \varepsilon_0 \frac{S}{d} = 8{,}85 \times 10^{-12} \times \frac{2{,}0 \times 10^{-3}}{5{,}0 \times 10^{-4}} = 8{,}85 \times 10^{-12} \times 4{,}0 = 3{,}54 \times 10^{-11}\ \mathrm{F} \approx 35\ \mathrm{pF}
$$

**10. Application.**

Ex. : le **flash** d’un appareil photo : le condensateur se charge lentement à travers une résistance ($\\tau = RC$) puis se décharge très rapidement dans la lampe : l’énergie $E = \\frac{1}{2}CU^{2}$ est libérée en un temps très court, ce qui fournit une puissance instantanée élevée nécessaire à l’éclair. (Autres réponses : filtre d’alimentation, démarrage de moteur, secours en cas de coupure.)

:::methode Ce que le correcteur attend
- $\\tau = RC$ calculé avec des unités SI (s).
- $Q_{\\text{max}} = CU$ et $E = \\frac{1}{2}CU^{2}$ avec les puissances de 10 justes.
- Repères $\\tau$ : 63 % / 37 %, $5\\tau$ : charge terminée.
- Loi exponentielle citée pour justifier la forme des courbes.
- $C = \\varepsilon_0S/d$ avec $S$ en $\\mathrm{m^{2}}$ et $d$ en mètres.
:::
