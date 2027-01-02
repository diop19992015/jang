---
titre: P11. Oscillations mécaniques libres
accroche: Pendule élastique, période propre · Oscillations amorties · Analogie électrique-mécanique
series: S1, S2, S3, S4, S5, STIDD
ordre: 21
duree: 40
demo: false
statut: publie
objectifs:
  - Pendule élastique, période propre
  - Oscillations amorties
  - Analogie électrique-mécanique
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Pendule élastique
$$
\vec{F} = -k\,\vec{x}
\qquad
\omega_0 = \sqrt{\frac{k}{m}} \ (\text{rad·s}^{-1}),
\qquad
\boxed{T_0 = 2\pi\sqrt{\frac{m}{k}}}
$$

Équation : $\ddot{x} + \dfrac{k}{m}x = 0$, solution $x = X_m\cos(\omega_0 t + \varphi)$ ; $X_m$ et $\varphi$ fixés par les conditions initiales.

$T_0$ croît avec $m$, décroît avec $k$, et ne dépend **pas de l’amplitude**. Énergie : $E_m = \frac{1}{2}kX_m^2 = \frac{1}{2}mV_m^2$, avec $V_m = X_m\omega_0$.
:::

:::formule Pendule simple
$$
T_0 = 2\pi\sqrt{\frac{L}{g}} \quad (\text{s}, \text{ petits angles})
$$
Pendule de torsion : $T_0 = 2\pi\sqrt{J_\Delta/C}$.
:::

:::formule Oscillations amorties
$$
x(t) = A_0\,e^{-\alpha t}\cos(\omega_1 t + \varphi),
\qquad
A(t) = A_0\,e^{-\alpha t}
$$

$$
\omega_1 = \sqrt{\omega_0^{2} - \alpha^{2}} \leq \omega_0,
\qquad
Q = \frac{\omega_0}{2\alpha} \approx \frac{\pi}{\delta}, \qquad \delta = \ln\frac{A_n}{A_{n+1}}
$$
Régimes : pseudo-périodique ($\alpha < \omega_0$), critique ($\alpha = \omega_0$), apériodique ($\alpha > \omega_0$).
:::

:::formule Analogie mécanique — électrique
| Mécanique | Électrique |
| --- | --- |
| $m$ (kg) | $L$ (H) |
| $k$ (N·m$^{-1}$) | $1/C$ (F$^{-1}$) |
| $x$ (m) | $q$ (C) |
| $v$ (m·s$^{-1}$) | $i$ (A) |
| amortissement $b$ | $R$ ($\Omega$) |
| $\omega_0 = \sqrt{k/m}$ | $\omega_0 = 1/\sqrt{LC}$ |
:::

## Méthode express

1. Identifier le système : ressort ($T_0 = 2\pi\sqrt{m/k}$) ou pendule simple ($T_0 = 2\pi\sqrt{L/g}$).
2. Convertir les unités : $k$ en N·m$^{-1}$, $m$ en kg, $L$ en m.
3. Calculer $\omega_0$ puis $T_0 = 2\pi/\omega_0$ (ou directement la formule).
4. Pour les amorties : écrire l’enveloppe $A(t) = A_0e^{-\alpha t}$, lire $\alpha$ sur $\ln A(t)$.
5. Pour l’analogie : transporter $m \to L$, $k \to 1/C$, $b \to R$ et réutiliser les résultats électriques.
6. Vérifier la vraisemblance : un ressort raide oscille vite, une masse lourde oscille lentement.

:::erreur Les erreurs qui coûtent des points
1. Écrire $T_0 = 2\pi\sqrt{k/m}$ : c’est $\sqrt{m/k}$ (l’inertie ralentit, la raideur accélère).
2. Oublier $2\pi$ ou confondre $f_0$ et $\omega_0$.
3. Croire que la période dépend de l’amplitude.
4. Utiliser l’analogie sans convertir : $k$ s’identifie à $1/C$, pas à $C$.
:::

## Vocabulaire

- **Pendule élastique** : masse et ressort, oscillations autour de l’équilibre.
- **Raideur $k$** : force nécessaire pour étirer d’un mètre, en N·m$^{-1}$.
- **Période propre $T_0$** : durée d’un cycle sans amortissement.
- **Amplitude** : élongation maximale, en mètres.
- **Amortissement** : décroissance de l’amplitude due aux frottements.
- **Coefficient d’amortissement $\alpha$** : en s$^{-1}$, vitesse de l’enveloppe.
- **Facteur de qualité $Q$** : environ $\pi$ fois le nombre d’oscillations au bout duquel l’amplitude est divisée par $e$.
- **Décrément logarithmique $\delta$** : $\ln(A_n/A_{n+1})$, logarithme du rapport de deux amplitudes successives.
- **Résonance** : excitation à la fréquence propre → amplitude maximale.
- **Analogie mécanique-électrique** : correspondance $m \leftrightarrow L$, $k \leftrightarrow 1/C$.
