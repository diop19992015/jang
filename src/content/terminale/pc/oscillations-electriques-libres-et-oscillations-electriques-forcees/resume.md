---
titre: P10. Oscillations électriques libres et oscillations électriques forcées
accroche: Oscillations libres d’un circuit (L, C) · Régime forcé d’un circuit (R, L, C) · Impédance, résonance, bande passante · Puissance moyenne et facteur de puissance
series: S1, S2, S3, S4, S5, STIDD
ordre: 20
duree: 90
demo: false
statut: publie
objectifs:
  - Oscillations libres d’un circuit (L, C)
  - Régime forcé d’un circuit (R, L, C)
  - Impédance, résonance, bande passante
  - Puissance moyenne et facteur de puissance
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Oscillations libres (circuit LC)
$$
\omega_0 = \frac{1}{\sqrt{LC}} \ (\text{rad·s}^{-1}),
\qquad
T_0 = 2\pi\sqrt{LC}, \qquad
f_0 = \frac{1}{2\pi\sqrt{LC}}
$$

Équation : $\dfrac{d^2q}{dt^2} + \dfrac{q}{LC} = 0$, $q = Q_m\cos(\omega_0 t + \varphi)$.

Échanges : $W_C = \frac{1}{2}Cu_C^2 \leftrightarrow W_L = \frac{1}{2}Li^2$ ; totale conservée si $R = 0$. Déphasage $\pi/2$ entre $i$ et $u_C$. Avec $R$ : oscillations amorties (pseudo-périodiques) ou régime apériodique.
:::

:::formule Régime forcé série R-L-C
$$
X_L = \omega L, \qquad X_C = \frac{1}{\omega C}
$$

$$
\boxed{Z = \sqrt{R^{2} + (X_L - X_C)^{2}}}, \qquad I = \frac{U}{Z}
$$

$$
\tan\varphi = \frac{X_L - X_C}{R}
$$
:::

:::formule Résonance
$$
X_L = X_C \Rightarrow \omega_0 = \frac{1}{\sqrt{LC}}
$$

À la résonance : $Z = R$ (min), $I = U/R$ (max), $\varphi = 0$, $U_L = U_C = QU$ (surtension).
:::

:::formule Bande passante, qualité, puissance
$$
\Delta f = \frac{R}{2\pi L} = \frac{f_0}{Q},
\qquad
Q = \frac{\omega_0 L}{R}
$$

$$
P = U I \cos\varphi, \qquad \cos\varphi = \frac{R}{Z}
$$
:::

## Méthode express

1. Identifier le régime : **libre** (pas de source : $\omega_0 = 1/\sqrt{LC}$) ou **forcé** ($\omega$ imposé par la source).
2. Convertir : $L$ en H, $C$ en F, $f$ en Hz → $\omega = 2\pi f$.
3. Calculer $X_L$ et $X_C$, puis $Z = \sqrt{R^2 + (X_L - X_C)^2}$.
4. Calculer $I = U/Z$, les tensions $U_R$, $U_L$, $U_C$, et $\varphi$.
5. Comparer $\omega$ à $\omega_0$ : si $\omega = \omega_0$, cas de résonance ($Z = R$).
6. Pour la puissance : $P = UI\cos\varphi$ avec $\cos\varphi = R/Z$.
7. Pour une courbe : lire $f_0$, descendre à $0{,}707 I_{\max}$, lire $\Delta f = f_0/Q$.

:::erreur Les erreurs qui coûtent des points
1. Oublier la racine dans $\omega_0 = 1/\sqrt{LC}$.
2. Additionner $R + X_L - X_C$ au lieu de $\sqrt{R^2 + (X_L - X_C)^2}$.
3. Oublier $\omega = 2\pi f$ quand $f$ est donnée en Hz.
4. Écrire $P = UI$ sans le facteur $\cos\varphi$ dans un circuit déphasé.
5. Croire qu’à la résonance $U_L$ et $U_C$ sont nulles : elles valent $QU$ mais sont en opposition de phase.
6. Croire qu’en régime forcé le circuit oscille à sa fréquence propre : il oscille à la fréquence du générateur.
:::

## Vocabulaire

- **Oscillations libres** : régime sans source, énergie échangée entre $L$ et $C$.
- **Pulsation propre $\omega_0$** : $1/\sqrt{LC}$, en rad·s$^{-1}$.
- **Régime forcé** : régime établi par la source sinusoïdale, à sa pulsation.
- **Réactance $X_L$, $X_C$** : opposition au courant, en ohms.
- **Impédance $Z$** : opposition totale du circuit, en ohms.
- **Déphasage $\varphi$** : angle entre tension et courant.
- **Résonance** : $X_L = X_C$, courant maximal, circuit résistif.
- **Bande passante $\Delta f$** : plage de fréquences transmise.
- **Facteur de qualité $Q$** : sélectivité du circuit, $\omega_0 L/R$.
- **Facteur de puissance $\cos\varphi$** : efficacité énergétique du circuit.
