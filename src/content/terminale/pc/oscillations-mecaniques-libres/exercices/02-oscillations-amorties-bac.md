---
titre: Sujet type BAC — Pendule élastique amorti et analogie RLC
difficulte: 3
type: bac
indices:
  - Commence par convertir toutes les grandeurs en unités SI.
  - Pour l’amortissement, lis l’enveloppe $A(t) = A_0e^{-\alpha t}$.
  - Termine par le tableau d’analogie et ses conséquences.
---

## Énoncé

On donne : $\pi = 3{,}14$, $e = 2{,}72$.

Un système est composé d’une masse $m = 500$ g accrochée à un ressort de raideur $k = 200$ N·m$^{-1}$, pouvant glisser horizontalement sur un plan sans frottement.

**Partie A — Oscillations libres (5 points)**

1. Calculer la pulsation propre $\omega_0$ et la période propre $T_0$ du système. **(2 pts)**
2. On écarte la masse de $x_0 = 4{,}0$ cm puis on la relâche. Calculer l’énergie totale du système. **(1,5 pt)**
3. Calculer la vitesse maximale de la masse. **(1,5 pt)**

**Partie B — Oscillations amorties (4 points)**

On place maintenant le système sur un plan qui introduit un amortissement. On mesure l’amplitude à plusieurs instants :

| $t$ (s) | 0 | 0,5 | 1,0 | 1,5 |
| --- | --- | --- | --- | --- |
| $A$ (cm) | 4,0 | 2,4 | 1,45 | 0,88 |

4. Vérifier que l’enveloppe est bien une exponentielle décroissante et déterminer le coefficient d’amortissement $\alpha$. **(2 pts)**
5. Calculer le temps caractéristique $t_c = 1/\alpha$ et interpréter. **(1 pt)**
6. Que peut-on dire de la pulsation amortie $\omega_1$ par rapport à $\omega_0$ ? **(1 pt)**

**Partie C — Analogie électrique (2 points)**

7. À quelles grandeurs électriques correspondent $m$, $k$ et l’amortissement mécanique ? En déduire le circuit électrique équivalent et sa pulsation propre. **(2 pts)**

## Solution

**Partie A**

**1.** Conversion : $m = 500\ \text{g} = 0{,}50$ kg.
$$
\omega_0 = \sqrt{\frac{k}{m}} = \sqrt{\frac{200}{0{,}50}} = \sqrt{400} = 20\ \text{rad·s}^{-1}
$$
$$
T_0 = \frac{2\pi}{\omega_0} = \frac{2 \times 3{,}14}{20} = 0{,}31\ \text{s}
$$

**2.** Conversion : $x_0 = 4{,}0\ \text{cm} = 0{,}040$ m.
$$
W = \frac{1}{2}k x_0^{2} = \frac{1}{2} \times 200 \times (0{,}040)^{2} = 100 \times 1{,}6 \times 10^{-3} = 1{,}6 \times 10^{-1}\ \text{J} = 0{,}16\ \text{J}
$$

**3.** Au passage par l’équilibre, toute l’énergie est cinétique :
$$
W = \frac{1}{2}m v_{\max}^{2} \Rightarrow v_{\max} = \sqrt{\frac{2W}{m}} = \sqrt{\frac{2 \times 0{,}16}{0{,}50}} = \sqrt{0{,}64} = 0{,}80\ \text{m·s}^{-1}
$$

Vérification : $v_{\max} = x_0\,\omega_0 = 0{,}040 \times 20 = 0{,}80$ m·s$^{-1}$.

**Partie B**

**4.** On vérifie la loi $A(t) = A_0 e^{-\alpha t}$ en calculant le rapport entre deux instants successifs séparés de $\Delta t = 0{,}5$ s :
$$
\frac{A(0{,}5)}{A(0)} = \frac{2{,}4}{4{,}0} = 0{,}60, \qquad
\frac{A(1{,}0)}{A(0{,}5)} = \frac{1{,}45}{2{,}4} = 0{,}60, \qquad
\frac{A(1{,}5)}{A(1{,}0)} = \frac{0{,}88}{1{,}45} = 0{,}61
$$

Les rapports sont constants (≈ 0,60) : l’enveloppe est bien une exponentielle décroissante. On en déduit :
$$
e^{-\alpha \Delta t} = 0{,}60 \Rightarrow -\alpha \times 0{,}5 = \ln 0{,}60 = -0{,}51
$$
$$
\alpha = \frac{0{,}51}{0{,}5} = 1{,}0\ \text{s}^{-1}
$$

**5.**
$$
t_c = \frac{1}{\alpha} = \frac{1}{1{,}0} = 1{,}0\ \text{s}
$$

Au bout de $t_c = 1$ s, l’amplitude est divisée par $e$ : elle tombe à $37\,\%$ de sa valeur initiale, soit $0{,}37 \times 4{,}0 \approx 1{,}5$ cm, ce que confirme le tableau (1,45 cm). $t_c$ caractérise la rapidité de l’extinction des oscillations.

**6.** La pseudo-pulsation vérifie $\omega_1 = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{400 - 1} = 19{,}97$ rad·s$^{-1}$ : elle est **très légèrement inférieure** à $\omega_0 = 20$ rad·s$^{-1}$. Pour un amortissement aussi faible ($\alpha \ll \omega_0$), la différence est négligeable : la pseudo-période est pratiquement égale à $T_0$. Le facteur de qualité vaut $Q = \omega_0/(2\alpha) = 10$.

**Partie C**

**7.** Par l’analogie mécanique-électrique :
- la masse $m$ correspond à l’**inductance $L$** ;
- la raideur $k$ correspond à l’**inverse de la capacité $1/C$** ;
- l’amortissement mécanique correspond à la **résistance $R$**.

Le circuit équivalent est donc un **circuit RLC en série** en régime libre (condensateur chargé puis fermé sur la bobine et la résistance), de pulsation propre
$$
\omega_0 = \frac{1}{\sqrt{LC}} = 20\ \text{rad·s}^{-1}
$$
par exemple $L = 0{,}50$ H et $C = 1/(L\omega_0^2) = 5{,}0$ mF. L’élongation $x$ correspond à la charge $q$ et la vitesse $v$ à l’intensité $i$.

Toutes les propriétés du circuit RLC (résonance, bande passante, amortissement) s’appliquent donc directement au système mécanique.

:::methode Points clés
- Les conversions en unités SI et $\omega_0$, $T_0$ corrects.
- Le calcul de $W$ et $v_{\max}$ avec les étapes et les unités.
- La démonstration de l’exponentielle (rapports constants) avant de calculer $\alpha$.
- L’interprétation de $t_c$ (37 %) et la comparaison $\omega_1 < \omega_0$.
- Les trois correspondances $m \leftrightarrow L$, $k \leftrightarrow 1/C$, amortissement $\leftrightarrow R$ et le circuit RLC.
:::
