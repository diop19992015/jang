---
titre: "Quiz — P8. Condensateurs : capacité, énergie emmagasinée"
demo: false
---

## Question

Quelle est la définition de la capacité d’un condensateur ?

- [x] $C = Q/U$, en farads (coulomb par volt)
- [ ] $C = U/Q$
- [ ] $C = Q \cdot U$
- [ ] $C = I/U$

> La capacité est la charge emmagasinée par unité de tension : $C = Q/U$, mesurée en **farads** ($1\ \mathrm{F} = 1\ \mathrm{C \cdot V^{-1}}$). En pratique on utilise les $\mathrm{\mu F}$ ($10^{-6}\ \mathrm{F}$) ou les $\mathrm{nF}$.

## Question

Quelle est l’énergie emmagasinée dans un condensateur de $C = 2{,}0\ \mathrm{\mu F}$ sous $U = 50\ \mathrm{V}$ ?

- [ ] $5{,}0 \times 10^{-3}\ \mathrm{J}$
- [x] $2{,}5 \times 10^{-3}\ \mathrm{J}$
- [ ] $1{,}0 \times 10^{-2}\ \mathrm{J}$
- [ ] $100\ \mathrm{J}$

> $E = \frac{1}{2}CU^{2} = \frac{1}{2} \times 2{,}0 \times 10^{-6} \times 50^{2} = 1{,}0 \times 10^{-6} \times 2500 = 2{,}5 \times 10^{-3}\ \mathrm{J}$. Attention au **carré** de la tension et au facteur $\frac{1}{2}$.

## Question

Un condensateur de $C = 10\ \mathrm{\mu F}$ est chargé à $Q = 4{,}0 \times 10^{-4}\ \mathrm{C}$. Quelle est sa tension ?

- [x] $40\ \mathrm{V}$
- [ ] $0{,}4\ \mathrm{V}$
- [ ] $400\ \mathrm{V}$
- [ ] $4{,}0\ \mathrm{V}$

> $U = Q/C = 4{,}0 \times 10^{-4} / (10 \times 10^{-6}) = 0{,}4 \times 10^{2} = 40\ \mathrm{V}$. La conversion $10\ \mathrm{\mu F} = 10^{-5}\ \mathrm{F}$ est indispensable avant le calcul.

## Question

Lors de la **décharge** d’un condensateur à travers une résistance, quelle est la forme de la courbe de la tension en fonction du temps ?

- [ ] Une droite décroissante jusqu’à zéro
- [ ] Une croissance jusqu’à un plateau
- [x] Une décroissance exponentielle : après $\tau = RC$, il reste 37 % de la charge initiale
- [ ] Une droite constante

> La décharge suit $Q(t) = Q_{\text{max}}e^{-t/\tau}$ avec $\tau = RC$ : c’est une décroissance **exponentielle**, jamais linéaire. Après un temps $\tau$, il ne reste que $e^{-1} \approx 37\ \mathrm{\%}$ de la charge ; après $5\tau$, elle est quasi nulle.

## Question

Quelle est l'unité de la capacité d'un condensateur ?

- [ ] Le coulomb
- [x] Le farad
- [ ] Le volt
- [ ] Le henry

> $1\ \mathrm{F} = 1\ \mathrm{C \cdot V^{-1}}$.

## Question

Un condensateur de $4{,}7\ \mathrm{\mu F}$ est chargé sous $10\ \mathrm{V}$. Quelle est sa charge ?

- [ ] $4{,}7 \times 10^{-6}\ \mathrm{C}$
- [x] $4{,}7 \times 10^{-5}\ \mathrm{C}$
- [ ] $47\ \mathrm{C}$
- [ ] $0{,}47\ \mathrm{C}$

> $Q = CU = 4{,}7 \times 10^{-6} \times 10$.

## Question

Quelle énergie stocke un condensateur de $100\ \mathrm{\mu F}$ chargé sous $20\ \mathrm{V}$ ?

- [ ] $2 \times 10^{-3}\ \mathrm{J}$
- [x] $2 \times 10^{-2}\ \mathrm{J}$
- [ ] $4 \times 10^{-2}\ \mathrm{J}$
- [ ] $1\ \mathrm{J}$

> $E = \dfrac{1}{2} \times 10^{-4} \times 20^{2} = 0{,}02\ \mathrm{J}$.

## Question

Que vaut la constante de temps d'un circuit avec $R = 1\ \mathrm{k\Omega}$ et $C = 100\ \mathrm{\mu F}$ ?

- [ ] $0{,}01\ \mathrm{s}$
- [x] $0{,}1\ \mathrm{s}$
- [ ] $10\ \mathrm{s}$
- [ ] $100\ \mathrm{s}$

> $\tau = RC = 10^{3} \times 10^{-4} = 0{,}1\ \mathrm{s}$.

## Question

Quel pourcentage de sa charge maximale un condensateur a-t-il atteint au bout de $\tau$ ?

- [ ] $37\ \%$
- [x] $63\ \%$
- [ ] $50\ \%$
- [ ] $100\ \%$

> $1 - e^{-1} \approx 0{,}63$.

## Question

Pendant une décharge, quelle fraction de la charge initiale reste-t-il au bout de $\tau$ ?

- [ ] $63\ \%$
- [x] $37\ \%$
- [ ] $0\ \%$
- [ ] $50\ \%$

> $e^{-1} \approx 0{,}37$.

## Question

Au bout de combien de temps considère-t-on la charge comme terminée ?

- [ ] $\tau$
- [x] Environ $5\tau$
- [ ] $\tau / 2$
- [ ] Jamais

> À $5\tau$, la charge dépasse $99\ \%$.

## Question

Que vaut l'intensité du courant quand le condensateur est complètement chargé (régime permanent) ?

- [ ] Elle est maximale
- [x] Elle est nulle
- [ ] Elle vaut $U/R$
- [ ] Elle change de signe sans cesse

> Le condensateur se comporte alors comme un interrupteur ouvert.

## Question

À combien de farads correspond $1\ \mathrm{nF}$ ?

- [ ] $10^{-6}\ \mathrm{F}$
- [x] $10^{-9}\ \mathrm{F}$
- [ ] $10^{-12}\ \mathrm{F}$
- [ ] $10^{-3}\ \mathrm{F}$

> $1\ \mathrm{pF} = 10^{-12}\ \mathrm{F}$, $1\ \mathrm{\mu F} = 10^{-6}\ \mathrm{F}$.

## Question

On divise par deux la distance entre les armatures d'un condensateur plan. Que devient sa capacité ?

- [ ] Elle est divisée par deux
- [x] Elle est multipliée par deux
- [ ] Elle ne change pas
- [ ] Elle est multipliée par quatre

> $C = \varepsilon_0 \dfrac{S}{d}$ : $C$ est inversement proportionnelle à $d$.

## Question

On double la tension aux bornes d'un condensateur. Que devient l'énergie stockée ?

- [ ] Elle double
- [x] Elle est multipliée par quatre
- [ ] Elle ne change pas
- [ ] Elle est divisée par deux

> $E = \dfrac{1}{2} C U^{2}$.

## Question

Un condensateur de $10\ \mathrm{\mu F}$ porte une charge de $2 \times 10^{-4}\ \mathrm{C}$. Quelle énergie stocke-t-il ?

- [ ] $2 \times 10^{-8}\ \mathrm{J}$
- [x] $2 \times 10^{-3}\ \mathrm{J}$
- [ ] $20\ \mathrm{J}$
- [ ] $4 \times 10^{-3}\ \mathrm{J}$

> $E = \dfrac{Q^{2}}{2C} = \dfrac{4 \times 10^{-8}}{2 \times 10^{-5}} = 2 \times 10^{-3}\ \mathrm{J}$.
