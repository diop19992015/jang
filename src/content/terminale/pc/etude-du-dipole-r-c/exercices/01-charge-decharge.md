---
titre: Circuit R-C : constante de temps, charge et décharge
difficulte: 1
type: entrainement
indices:
  - Convertis $\mu$F en F et k$\Omega$ en $\Omega$ avant de calculer $\tau$.
  - Pour la charge, utilise $u_C(t) = \mathcal{E}(1 - e^{-t/\tau})$.
  - Compare toujours ton résultat à $u_C(\infty) = \mathcal{E}$.
---

## Énoncé

On considère un circuit série composé d’un générateur de fem $\mathcal{E} = 12$ V, d’une résistance $R = 4{,}7\ \text{k}\Omega$ et d’un condensateur de capacité $C = 220\ \mu\text{F}$ initialement non chargé. À $t = 0$, on ferme le circuit.

1. Calculer la constante de temps $\tau$ du circuit.
2. Calculer le courant au moment de la fermeture ($t = 0$).
3. Calculer la tension $u_C$ aux bornes du condensateur à $t = \tau$ et à $t = 3\tau$.
4. Calculer le temps nécessaire pour que $u_C$ atteigne 99 % de sa valeur finale.
5. Quelle est l’énergie emmagasinée par le condensateur une fois la charge achevée ?

## Solution

**1. Constante de temps.**

On convertit d’abord les unités :
$$
R = 4{,}7\ \text{k}\Omega = 4\,700\ \Omega, \qquad C = 220\ \mu\text{F} = 220 \times 10^{-6}\ \text{F}
$$
$$
\tau = R\,C = 4\,700 \times 220 \times 10^{-6} = 1{,}03\ \text{s}
$$

La constante de temps vaut environ **1,0 s**.

**2. Courant initial.**

Au moment de la fermeture, le condensateur non chargé a $u_C = 0$ : il se comporte comme un court-circuit, d’où le courant maximal
$$
i_{\max} = \frac{\mathcal{E}}{R} = \frac{12}{4\,700} = 2{,}6 \times 10^{-3}\ \text{A} = 2{,}6\ \text{mA}
$$

**3. Tensions aux instants demandés.**

À $t = \tau$ :
$$
u_C(\tau) = \mathcal{E}\left(1 - e^{-1}\right) = 12 \times (1 - 0{,}368) = 12 \times 0{,}632 = 7{,}6\ \text{V}
$$

À $t = 3\tau$ :
$$
u_C(3\tau) = 12 \times \left(1 - e^{-3}\right) = 12 \times 0{,}950 = 11{,}4\ \text{V}
$$

Après trois constantes de temps, la tension a atteint 95 % de sa valeur finale : on considère le régime permanent pratiquement atteint.

**4. Temps pour 99 %.**

On résout $1 - e^{-t/\tau} = 0{,}99$ :
$$
e^{-t/\tau} = 0{,}01 \Rightarrow \frac{t}{\tau} = \ln 100 = 4{,}6
$$
$$
t = 4{,}6 \times 1{,}03 = 4{,}7\ \text{s}
$$

Il faut environ **4,7 s**, soit $4{,}6\,\tau$ (le régime permanent est d’ordinaire considéré comme atteint après $5\tau$).

**5. Énergie emmagasinée.**

$$
W = \frac{1}{2}\,C\,\mathcal{E}^{2} = \frac{1}{2} \times 220 \times 10^{-6} \times 12^{2} = 110 \times 10^{-6} \times 144 = 1{,}6 \times 10^{-2}\ \text{J}
$$

Soit $W = 16$ mJ : cette énergie sera intégralement dissipée en chaleur dans $R$ lors de la prochaine décharge.

:::remarque Contrôle
$i_{\max} = 2{,}6$ mA et $\tau \approx 1$ s sont des valeurs typiques d’un circuit de temporisation : les résultats sont cohérents.
:::
