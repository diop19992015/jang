---
titre: Quiz — P10. Oscillations électriques
demo: false
---

## Question

Quelle est la pulsation propre d’un circuit composé d’une bobine $L$ et d’un condensateur $C$ sans résistance ?

- [ ] $\omega_0 = LC$
- [ ] $\omega_0 = \sqrt{LC}$
- [x] $\omega_0 = 1/\sqrt{LC}$
- [ ] $\omega_0 = 1/(LC)$

> L’équation différentielle $\ddot{q} + q/(LC) = 0$ donne $\omega_0 = 1/\sqrt{LC}$, en rad·s⁻¹. On vérifie par les unités : $1/\sqrt{\text{H·F}} = \text{s}^{-1}$.

## Question

Que se passe-t-il à la résonance d’un circuit série R-L-C ?

- [ ] L’impédance est maximale
- [ ] Le déphasage vaut $\pi/2$
- [ ] La réactance inductive est nulle
- [x] L’impédance vaut $R$ et le courant est maximal

> À la résonance, $X_L = X_C$ : les réactances se compensent, $Z = \sqrt{R^2 + 0} = R$ est minimal, donc $I = U/R$ est maximal et $\varphi = 0$.

## Question

Dans un circuit où $X_L > X_C$, comment se déphase la tension par rapport au courant ?

- [ ] La tension est en retard de $\pi/2$
- [ ] Ils sont en phase
- [x] La tension devance le courant (circuit inductif)
- [ ] Le courant devance la tension

> $\tan\varphi = (X_L - X_C)/R > 0$ : la tension est en avance sur le courant. Le circuit est inductif ; si $X_C > X_L$, ce serait l’inverse (capacitif).

## Question

Un circuit résonant a $f_0 = 1$ MHz et $Q = 50$. Quelle est sa bande passante ?

- [ ] 50 MHz
- [ ] 50 kHz
- [x] 20 kHz
- [ ] 1 MHz

> $\Delta f = f_0/Q = 1\,000\,000/50 = 20\,000$ Hz = 20 kHz. Un facteur de qualité élevé signifie une bande étroite, donc une forte sélectivité.

## Question

Quelle est la période propre d'un circuit LC avec $L = 0{,}1\ \mathrm{H}$ et $C = 10\ \mu\mathrm{F}$ ?

- [ ] Environ $0{,}63\ \mathrm{ms}$
- [x] Environ $6{,}3\ \mathrm{ms}$
- [ ] Environ $63\ \mathrm{ms}$
- [ ] Environ $1\ \mathrm{s}$

> $T_0 = 2\pi\sqrt{LC} = 2\pi\sqrt{10^{-6}} = 2\pi \times 10^{-3}\ \mathrm{s}$.

## Question

Que devient l'amplitude des oscillations d'un circuit RLC libre ?

- [ ] Elle augmente
- [x] Elle diminue, car l'énergie est dissipée par effet Joule dans la résistance
- [ ] Elle reste constante
- [ ] Elle devient infinie

> On parle d'oscillations amorties, en régime pseudo-périodique.

## Question

Qu'observe-t-on si la résistance du circuit RLC est très grande ?

- [ ] Des oscillations plus amples
- [x] Un régime apériodique : le condensateur se décharge sans osciller
- [ ] Une résonance
- [ ] Des oscillations sans fin

> L'énergie est dissipée avant de pouvoir être échangée.

## Question

Un condensateur de $10\ \mu\mathrm{F}$ chargé sous $10\ \mathrm{V}$ est branché sur une bobine idéale. Quelle énergie totale oscille dans le circuit ?

- [ ] $10^{-4}\ \mathrm{J}$
- [x] $5 \times 10^{-4}\ \mathrm{J}$
- [ ] $10^{-3}\ \mathrm{J}$
- [ ] $0{,}5\ \mathrm{J}$

> $W = \frac{1}{2}C U_0^2 = 0{,}5 \times 10^{-5} \times 100$.

## Question

Quelle est la réactance d'une bobine de $0{,}1\ \mathrm{H}$ à $50\ \mathrm{Hz}$ ?

- [ ] $5\ \Omega$
- [x] Environ $31{,}4\ \Omega$
- [ ] Environ $314\ \Omega$
- [ ] $0{,}1\ \Omega$

> $X_L = L\omega = 0{,}1 \times 314$.

## Question

Un circuit a $R = 30\ \Omega$ et $X_L - X_C = 40\ \Omega$. Quelle est son impédance ?

- [ ] $70\ \Omega$
- [x] $50\ \Omega$
- [ ] $10\ \Omega$
- [ ] $1\,200\ \Omega$

> $Z = \sqrt{30^2 + 40^2}$.

## Question

Ce circuit est alimenté sous une tension efficace de $10\ \mathrm{V}$. Quelle est l'intensité efficace du courant ?

- [ ] $2\ \mathrm{A}$
- [x] $0{,}2\ \mathrm{A}$
- [ ] $0{,}33\ \mathrm{A}$
- [ ] $500\ \mathrm{A}$

> $I = U / Z = 10 / 50$.

## Question

Quelle puissance moyenne consomme ce circuit ?

- [ ] $2\ \mathrm{W}$
- [x] $1{,}2\ \mathrm{W}$
- [ ] $0{,}8\ \mathrm{W}$
- [ ] $0$

> $\cos\varphi = R / Z = 0{,}6$ et $P = U I \cos\varphi = 10 \times 0{,}2 \times 0{,}6$.

## Question

Quelle est la fréquence des oscillations forcées d'un circuit RLC alimenté par un générateur sinusoïdal ?

- [ ] La fréquence propre du circuit
- [x] La fréquence imposée par le générateur
- [ ] Une fréquence nulle
- [ ] La moitié de la fréquence du générateur

> Le circuit est le résonateur, le générateur est l'excitateur.

## Question

Pourquoi parle-t-on de surtension à la résonance ?

- [ ] Parce que le générateur fournit plus de tension
- [x] Parce que les tensions aux bornes de la bobine et du condensateur peuvent dépasser largement la tension du générateur
- [ ] Parce que le courant s'annule
- [ ] Parce que la résistance devient nulle

> Le facteur de qualité $Q$ mesure ce rapport.

## Question

Quelle application utilise la résonance d'un circuit RLC ?

- [ ] Le chauffage d'un fer à repasser
- [x] Le circuit d'accord d'un récepteur radio, qui sélectionne une station
- [ ] L'éclairage d'une lampe
- [ ] La charge d'une batterie

> On règle $C$ pour que $f_0$ corresponde à la fréquence de la station.

## Question

Comment varie la bande passante si l'on augmente la résistance du circuit ?

- [ ] Elle diminue : la résonance devient plus aiguë
- [x] Elle augmente : la résonance devient plus floue
- [ ] Elle ne change pas
- [ ] Elle devient nulle

> $\Delta f = R / (2\pi L)$.

## Question

Quelle est l'équation différentielle vérifiée par la charge $q$ du condensateur dans un circuit (L, C) idéal ?

- [ ] $\dfrac{dq}{dt} + \dfrac{q}{LC} = 0$
- [x] $\dfrac{d^2q}{dt^2} + \dfrac{q}{LC} = 0$
- [ ] $\dfrac{d^2q}{dt^2} - \dfrac{q}{LC} = 0$
- [ ] $\dfrac{d^2q}{dt^2} + LC\,q = 0$

> La loi des mailles $L\,\dfrac{di}{dt} + \dfrac{q}{C} = 0$ avec $i = \dfrac{dq}{dt}$ donne cette équation, de solution $q = Q_m\cos(\omega_0 t + \varphi)$.

## Question

Dans un circuit (L, C), à quelle période l'énergie stockée dans le condensateur oscille-t-elle ?

- [ ] $2T_0$
- [ ] $T_0$
- [x] $T_0 / 2$
- [ ] Elle reste constante

> $W_C = \dfrac{q^2}{2C}$ contient $\cos^2(\omega_0 t)$, qui a pour période $T_0/2$.

## Question

À la résonance, un circuit a un facteur de qualité $Q = 10$ et est alimenté sous $U = 5\ \mathrm{V}$. Quelle est la tension efficace aux bornes du condensateur ?

- [ ] $0{,}5\ \mathrm{V}$
- [ ] $5\ \mathrm{V}$
- [x] $50\ \mathrm{V}$
- [ ] $0$

> C'est la surtension : $U_C = Q\,U = 10 \times 5 = 50\ \mathrm{V}$.

## Question

Dans un circuit RLC série en régime forcé, la fréquence du générateur est inférieure à la fréquence propre. Comment se comporte le circuit ?

- [ ] Il est inductif : la tension est en avance sur le courant
- [x] Il est capacitif : le courant est en avance sur la tension
- [ ] Il est résistif : tension et courant sont en phase
- [ ] Le courant est nul

> En dessous de $f_0$, $X_C = 1/(C\omega)$ est supérieure à $X_L = L\omega$ : $\varphi < 0$.
