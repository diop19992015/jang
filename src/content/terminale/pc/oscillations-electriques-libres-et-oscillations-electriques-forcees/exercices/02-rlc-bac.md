---
titre: Sujet type BAC — Circuit LC, résonance et puissance
difficulte: 3
type: bac
indices:
  - Sépare bien les questions : régime libre d’abord, régime forcé ensuite.
  - Pour la résonance, rappelle que $Z = R$ et que $I$ est maximal.
  - Pour la puissance, utilise $P = UI\cos\varphi$ avec $\cos\varphi = R/Z$.
---

## Énoncé

On donne : $\pi = 3{,}14$.

**Partie A — Oscillations libres (4 points)**

Un circuit est composé d’une bobine d’inductance $L = 4$ mH et d’un condensateur de capacité $C = 25\ \mu$F, sans résistance.

1. Calculer la pulsation propre $\omega_0$ du circuit. **(1,5 pt)**
2. Calculer la période $T_0$ des oscillations. **(1 pt)**
3. À un instant donné, l’énergie emmagasinée dans le condensateur est $W_C = 3{,}2 \times 10^{-4}$ J et celle de la bobine est nulle. Calculer l’énergie totale du circuit, puis la tension aux bornes du condensateur. **(1,5 pt)**

**Partie B — Régime forcé (6 points)**

On alimente un circuit série R-L-C par un générateur sinusoïdal de tension efficace $U = 6{,}0$ V. On donne $R = 30\ \Omega$, $L = 40$ mH, $C = 0{,}1\ \mu$F.

4. Calculer les réactances $X_L$ et $X_C$ à $f = 2{,}0$ kHz. **(2 pts)**
5. Calculer l’impédance $Z$ et l’intensité du courant. **(1,5 pt)**
6. On remplace le condensateur pour obtenir la résonance à cette même fréquence. Quelle capacité faut-il ? Que deviennent l’impédance et l’intensité ? **(1,5 pt)**

**Partie C — Puissance (2 points)**

7. Calculer le déphasage, le facteur de puissance et la puissance moyenne consommée dans les conditions de la question 5, puis à la résonance. **(2 pts)**

## Solution

**Partie A**

**1.** Conversions : $L = 4\ \text{mH} = 4 \times 10^{-3}$ H, $C = 25\ \mu\text{F} = 2{,}5 \times 10^{-5}$ F.
$$
\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{4 \times 10^{-3} \times 2{,}5 \times 10^{-5}}} = \frac{1}{\sqrt{10^{-7}}}
$$
$$
\omega_0 = \frac{1}{3{,}16 \times 10^{-4}} = 3{,}2 \times 10^{3}\ \text{rad·s}^{-1}
$$

**2.**
$$
T_0 = \frac{2\pi}{\omega_0} = \frac{2 \times 3{,}14}{3{,}16 \times 10^{3}} = 2{,}0 \times 10^{-3}\ \text{s} = 2{,}0\ \text{ms}
$$

Soit $f_0 = 1/T_0 = 500$ Hz.

**3.** Sans résistance, l’énergie totale est conservée et $W_L = 0$ à cet instant :
$$
W_{\text{tot}} = W_C + W_L = 3{,}2 \times 10^{-4} + 0 = 3{,}2 \times 10^{-4}\ \text{J}
$$

Or $W_C = \frac{1}{2}Cu_C^2$ donc :
$$
u_C = \sqrt{\frac{2W_C}{C}} = \sqrt{\frac{2 \times 3{,}2 \times 10^{-4}}{2{,}5 \times 10^{-5}}} = \sqrt{25{,}6} = 5{,}1\ \text{V}
$$

La tension aux bornes du condensateur est de **5,1 V** ; à cet instant, toute l’énergie est électrique.

**Partie B**

**4.** $\omega = 2\pi f = 2 \times 3{,}14 \times 2\,000 = 1{,}256 \times 10^{4}$ rad·s$^{-1}$.
$$
X_L = \omega L = 1{,}256 \times 10^{4} \times 40 \times 10^{-3} = 502\ \Omega
$$
$$
X_C = \frac{1}{\omega C} = \frac{1}{1{,}256 \times 10^{4} \times 10^{-7}} = \frac{1}{1{,}256 \times 10^{-3}} = 796\ \Omega
$$

**5.**
$$
Z = \sqrt{R^{2} + (X_L - X_C)^{2}} = \sqrt{30^{2} + (502 - 796)^{2}} = \sqrt{900 + 86\,436} = \sqrt{87\,336}
$$
$$
Z = 296\ \Omega
$$
$$
I = \frac{U}{Z} = \frac{6{,}0}{296} = 0{,}020\ \text{A} = 20\ \text{mA}
$$

**6.** La résonance à la pulsation $\omega$ exige $LC'\omega^2 = 1$ :
$$
C' = \frac{1}{L\omega^{2}} = \frac{1}{40 \times 10^{-3} \times (1{,}256 \times 10^{4})^{2}} = 1{,}6 \times 10^{-7}\ \text{F} = 0{,}16\ \mu\text{F}
$$
Alors $X_L = X_C$ : l’impédance se réduit à la seule résistance,
$$
Z_{\text{résonance}} = R = 30\ \Omega
$$
$$
I_{\text{résonance}} = \frac{U}{R} = \frac{6{,}0}{30} = 0{,}20\ \text{A} = 200\ \text{mA}
$$

Le courant est environ **dix fois plus intense** : c’est le principe du circuit accordé utilisé dans les récepteurs radio.

**Partie C**

**7.** Dans les conditions de la question 5 :
$$
\tan\varphi = \frac{X_L - X_C}{R} = \frac{502 - 796}{30} = -9{,}8 \quad\Rightarrow\quad \varphi = -84°
$$
$$
\cos\varphi = \frac{R}{Z} = \frac{30}{296} = 0{,}10
$$
$$
P = U\,I\,\cos\varphi = 6{,}0 \times 0{,}020 \times 0{,}10 = 1{,}2 \times 10^{-2}\ \text{W} = 12\ \text{mW}
$$
(on vérifie : $P = RI^2 = 30 \times 0{,}020^2 = 12$ mW). Le circuit est très capacitif, le courant est en avance sur la tension.

À la résonance : $\varphi = 0$, $\cos\varphi = 1$ et
$$
P = U\,I = \frac{U^{2}}{R} = \frac{6{,}0^{2}}{30} = 1{,}2\ \text{W}
$$

Seule la résistance dissipe cette puissance ; la bobine et le condensateur restituent l’énergie qu’ils stockent.

:::methode Points clés
- $\omega_0$ avec la racine et les conversions de mH/$\mu$F.
- L’argument « énergie totale conservée car $R = 0$ » pour le calcul de $u_C$.
- $X_L$, $X_C$, $Z$ et $I$ avec les unités et le détail de la racine.
- La condition de résonance $LC\omega^2 = 1$ et $Z = R$.
- $\cos\varphi = R/Z$ puis $P = UI\cos\varphi = RI^2$ en watts.
:::
