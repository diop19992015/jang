---
titre: Circuit RLC en régime forcé : impédance et résonance
difficulte: 1
type: entrainement
indices:
  - Passe de la fréquence à la pulsation : $\omega = 2\pi f$.
  - Calcule $X_L$ et $X_C$ séparément avant l’impédance.
  - Rappelle-toi que $\cos\varphi = R/Z$.
---

## Énoncé

On considère un circuit série composé d’une résistance $R = 100\ \Omega$, d’une bobine $L = 50$ mH et d’un condensateur $C = 0{,}1\ \mu$F, alimenté par un générateur sinusoïdal de tension efficace $U = 10$ V et de fréquence $f = 2$ kHz.

On prend $\pi = 3{,}14$.

1. Calculer la pulsation $\omega$ de la source.
2. Calculer les réactances $X_L$ et $X_C$.
3. Calculer l’impédance $Z$ du circuit.
4. Calculer l’intensité du courant efficace.
5. Calculer le déphasage $\varphi$ et le facteur de puissance $\cos\varphi$.
6. Quelle serait l’intensité à la résonance (même source) ?

## Solution

**1. Pulsation.**

$$
\omega = 2\pi f = 2 \times 3{,}14 \times 2\,000 = 1{,}26 \times 10^{4}\ \text{rad·s}^{-1}
$$

**2. Réactances.**

$X_L$ (avec $L = 50\ \text{mH} = 0{,}050$ H) :
$$
X_L = \omega L = 1{,}256 \times 10^{4} \times 0{,}050 = 628\ \Omega
$$

$X_C$ (avec $C = 0{,}1\ \mu\text{F} = 10^{-7}$ F) :
$$
X_C = \frac{1}{\omega C} = \frac{1}{1{,}256 \times 10^{4} \times 10^{-7}} = \frac{1}{1{,}256 \times 10^{-3}} = 796\ \Omega
$$

**3. Impédance.**

$$
Z = \sqrt{R^{2} + (X_L - X_C)^{2}} = \sqrt{100^{2} + (628 - 796)^{2}}
$$
$$
Z = \sqrt{10\,000 + 28\,224} = \sqrt{38\,224} = 196\ \Omega
$$

**4. Courant efficace.**

$$
I = \frac{U}{Z} = \frac{10}{196} = 0{,}051\ \text{A} = 51\ \text{mA}
$$

**5. Déphasage et facteur de puissance.**

$$
\tan\varphi = \frac{X_L - X_C}{R} = \frac{628 - 796}{100} = -1{,}68
$$
$$
\varphi = -59° \approx -1{,}03\ \text{rad} \qquad \cos\varphi = \frac{R}{Z} = \frac{100}{196} = 0{,}51
$$

Le déphasage est **négatif** : le courant devance la tension, le circuit est **capacitif** ($X_C > X_L$).

**6. Intensité à la résonance.**

À la résonance, $Z = R = 100\ \Omega$ :
$$
I_{\text{résonance}} = \frac{U}{R} = \frac{10}{100} = 0{,}10\ \text{A} = 100\ \text{mA}
$$

Le courant est environ **deux fois plus grand** qu’à 2 kHz.

:::remarque Contrôle
$f_0 = 1/(2\pi\sqrt{LC}) = 1/(2 \times 3{,}14 \times \sqrt{0{,}050 \times 10^{-7}}) \approx 2{,}25$ kHz. La source (2 kHz) est en dessous de $f_0$ : on a bien $X_C > X_L$, circuit capacitif, ce qui confirme le signe de $\varphi$.
:::
