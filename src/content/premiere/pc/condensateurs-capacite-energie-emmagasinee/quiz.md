---
titre: "Quiz — P8. Condensateurs : capacité, énergie emmagasinée"
demo: false
---

## Question

Quelle est la définition de la capacité d’un condensateur ?

- [ ] $C = U/Q$
- [x] $C = Q/U$, en farads (coulomb par volt)
- [ ] $C = Q \\cdot U$
- [ ] $C = I/U$

> La capacité est la charge emmagasinée par unité de tension : $C = Q/U$, mesurée en **farads** ($1\\ \\mathrm{F} = 1\\ \\mathrm{C \\cdot V^{-1}}$). En pratique on utilise les $\\mathrm{\\mu F}$ ($10^{-6}\\ \\mathrm{F}$) ou les $\\mathrm{nF}$.

## Question

Quelle est l’énergie emmagasinée dans un condensateur de $C = 2{,}0\\ \\mathrm{\\mu F}$ sous $U = 50\\ \\mathrm{V}$ ?

- [ ] $5{,}0 \\times 10^{-3}\\ \\mathrm{J}$
- [x] $2{,}5 \\times 10^{-3}\\ \\mathrm{J}$
- [ ] $1{,}0 \\times 10^{-2}\\ \\mathrm{J}$
- [ ] $100\\ \\mathrm{J}$

> $E = \\frac{1}{2}CU^{2} = \\frac{1}{2} \\times 2{,}0 \\times 10^{-6} \\times 50^{2} = 1{,}0 \\times 10^{-6} \\times 2500 = 2{,}5 \\times 10^{-3}\\ \\mathrm{J}$. Attention au **carré** de la tension et au facteur $\\frac{1}{2}$.

## Question

Un condensateur de $C = 10\\ \\mathrm{\\mu F}$ est chargé à $Q = 4{,}0 \\times 10^{-4}\\ \\mathrm{C}$. Quelle est sa tension ?

- [ ] $0{,}4\\ \\mathrm{V}$
- [x] $40\\ \\mathrm{V}$
- [ ] $400\\ \\mathrm{V}$
- [ ] $4{,}0\\ \\mathrm{V}$

> $U = Q/C = 4{,}0 \\times 10^{-4} / (10 \\times 10^{-6}) = 0{,}4 \\times 10^{2} = 40\\ \\mathrm{V}$. La conversion $10\\ \\mathrm{\\mu F} = 10^{-5}\\ \\mathrm{F}$ est indispensable avant le calcul.

## Question

Lors de la **décharge** d’un condensateur à travers une résistance, quelle est la forme de la courbe de la tension en fonction du temps ?

- [ ] Une droite décroissante jusqu’à zéro
- [x] Une décroissance exponentielle : après $\\tau = RC$, il reste 37 % de la charge initiale
- [ ] Une croissance jusqu’à un plateau
- [ ] Une droite constante

> La décharge suit $Q(t) = Q_{\\text{max}}e^{-t/\\tau}$ avec $\\tau = RC$ : c’est une décroissance **exponentielle**, jamais linéaire. Après un temps $\\tau$, il ne reste que $e^{-1} \\approx 37\\ \\mathrm{\\%}$ de la charge ; après $5\\tau$, elle est quasi nulle.
