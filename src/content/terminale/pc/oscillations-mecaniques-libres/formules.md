## Pendule élastique

:::formule Loi de Hooke
$$
\vec{F} = -k\,\vec{x}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force élastique | $F$ | N |
| Raideur | $k$ | N·m$^{-1}$ |
| Élongation | $x$ | m |

Signe moins : force de rappel, toujours dirigée vers la position d’équilibre.
:::

:::formule Pulsation et période propres
$$
\boxed{\omega_0 = \sqrt{\frac{k}{m}} \ (\text{rad·s}^{-1})}
\qquad
\boxed{T_0 = 2\pi\sqrt{\frac{m}{k}} \ (\text{s})}
$$

$$
f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}} \ (\text{Hz})
$$

Équation du mouvement : $m\dfrac{d^{2}x}{dt^{2}} + kx = 0$, solution $x(t) = X_m\cos(\omega_0 t + \varphi)$, vitesse maximale $V_m = X_m\omega_0$.

Pendule vertical : à l’équilibre, $mg = k\,\Delta\ell_0$ ; même équation avec $x$ repéré depuis l’équilibre.
:::

:::formule Énergie du pendule élastique
$$
W_{\text{tot}} = \frac{1}{2}k x^{2} + \frac{1}{2}m v^{2} = \text{cte} \quad (\text{J})
$$

Énergie élastique maximale en bout de course ($v = 0$), énergie cinétique maximale au passage par l’équilibre ($x = 0$).
:::

:::formule Pendule simple (rappel)
$$
T_0 = 2\pi\sqrt{\frac{L}{g}}
$$

| Grandeur | Unité |
| --- | --- |
| $L$ (longueur) | m |
| $g$ | m·s$^{-2}$ |

Exemple : $L = 0{,}25$ m → $T_0 = 2\pi\sqrt{0{,}25/9{,}81} = 1{,}0$ s.

Pendule de torsion : $T_0 = 2\pi\sqrt{J_\Delta/C}$ ($J_\Delta$ en kg·m², $C$ en N·m·rad$^{-1}$).
:::

:::remarque Dépendances de $T_0$
- $m$ double → $T_0$ multiplié par $\sqrt{2} \approx 1{,}4$.
- $k$ double → $T_0$ divisé par $\sqrt{2}$.
- Amplitude doublée (petites oscillations) → $T_0$ inchangé.
:::

## Oscillations amorties

:::formule Solution amortie
$$
x(t) = A_0\,e^{-\alpha t}\cos(\omega_1 t + \varphi)
$$

$$
\omega_1 = \sqrt{\omega_0^{2} - \alpha^{2}} \quad (\text{rad·s}^{-1}),
\qquad
A(t) = A_0\,e^{-\alpha t}
$$

| Grandeur | Unité |
| --- | --- |
| $\alpha$ | s$^{-1}$ |
| $A_0$, $A(t)$ | m |
:::

:::formule Temps caractéristique et qualité
$$
t_c = \frac{1}{\alpha} \Rightarrow A(t_c) = \frac{A_0}{e} \approx 0{,}37\,A_0
$$

$$
\boxed{Q = \frac{\omega_0}{2\alpha} \approx \frac{\pi}{\delta} = \pi N}
$$

$\delta$ : décrément logarithmique, $\delta = \ln(A_n/A_{n+1}) = \alpha T$ ;
$N = 1/\delta$ : nombre d’oscillations pendant lequel l’amplitude est divisée par $e$.
Pour un frottement fluide $\vec{f} = -b\vec{v}$ : $\alpha = \dfrac{b}{2m}$.
:::

:::remarque Mesure expérimentale de $\alpha$
En traçant $\ln A$ en fonction de $t$, on obtient une droite de pente $-\alpha$ : c’est la méthode classique pour caractériser l’amortissement d’un système (TP de Terminale).
:::

:::formule Cas limites
| Condition | Régime | Comportement |
| --- | --- | --- |
| $\alpha < \omega_0$ | pseudo-périodique | oscillations décroissantes |
| $\alpha = \omega_0$ | critique | retour le plus rapide, sans oscillation |
| $\alpha > \omega_0$ | apériodique | retour lent, monotone |
:::

## Analogie mécanique — électrique

:::formule Équations identiques
$$
m\frac{d^{2}x}{dt^{2}} + b\frac{dx}{dt} + kx = F(t)
\qquad\longleftrightarrow\qquad
L\frac{d^{2}q}{dt^{2}} + R\frac{dq}{dt} + \frac{q}{C} = \mathcal{E}(t)
$$
:::

:::formule Tableau de correspondance
| Mécanique | Électrique | Unités |
| --- | --- | --- |
| Masse $m$ | Inductance $L$ | kg ↔ H |
| Raideur $k$ | $1/C$ | N·m$^{-1}$ ↔ F$^{-1}$ |
| Élongation $x$ | Charge $q$ | m ↔ C |
| Vitesse $v$ | Courant $i$ | m·s$^{-1}$ ↔ A |
| Force $F$ | Fem $\mathcal{E}$ | N ↔ V |
| Amortissement $b$ | Résistance $R$ | ↔ $\Omega$ |
| $\omega_0 = \sqrt{k/m}$ | $\omega_0 = 1/\sqrt{LC}$ | rad·s$^{-1}$ |
| $Q = \frac{\sqrt{mk}}{b}$ | $Q = \frac{1}{R}\sqrt{L/C}$ | sans unité |
:::

:::remarque Ce que l’analogie apporte
Toutes les propriétés du circuit RLC (amortissement, résonance, bande passante) se transposent telles quelles au système mécanique. Pour un bâtiment ou un pont, on calcule ainsi sa fréquence propre sans résoudre l’équation complète du mouvement.
:::
