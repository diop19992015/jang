---
titre: Force de Coulomb et champ électrostatique
difficulte: 1
type: entrainement
indices:
  - Convertis les charges en coulombs (µC → 10⁻⁶ C) et les distances en mètres.
  - F = k|q1·q2|/d² donne une valeur positive : le sens vient des signes.
  - E = k|q|/d² puis F = q0·E pour la force sur une charge test.
---

## Énoncé

On prend $k = 9 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2} \\cdot C^{-2}}$.

1. Énoncer la loi de Coulomb et préciser le sens de la force selon les signes des charges.
2. Calculer la force qui s’exerce entre deux charges $q_1 = +3\\ \\mathrm{\\mu C}$ et $q_2 = +5\\ \\mathrm{\\mu C}$ séparées de $d = 0{,}40\\ \\mathrm{m}$.
3. Recalculer cette force si les deux charges sont $-3\\ \\mathrm{\\mu C}$ et $+5\\ \\mathrm{\\mu C}$ à la même distance : que change-t-il ?
4. Définir le champ électrostatique et donner son unité SI.
5. Calculer le champ créé à $0{,}25\\ \\mathrm{m}$ d’une charge ponctuelle $q = +8\\ \\mathrm{nC}$.
6. Quelle force subit une charge test $q_0 = +2\\ \\mathrm{nC}$ placée dans ce champ ?
7. Une charge test de $-2\\ \\mathrm{nC}$ est placée au même point : comparer la force obtenue avec celle de la question 6 (valeur et sens).
8. Entre deux armatures d’un condensateur plan sous $U = 24\\ \\mathrm{V}$ séparées de $4{,}0\\ \\mathrm{cm}$, calculer le champ et la force sur un ion $\\mathrm{H^+}$ ($q = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$).

## Solution

**1. Loi de Coulomb.**

$$
F = k \frac{|q_1 q_2|}{d^{2}}
$$

Si les charges ont le **même signe**, la force est **répulsive** ; si elles sont de **signes contraires**, elle est **attractive**.

**2. Force entre deux charges positives.**

$3\\ \\mathrm{\\mu C} = 3 \\times 10^{-6}\\ \\mathrm{C}$, $5\\ \\mathrm{\\mu C} = 5 \\times 10^{-6}\\ \\mathrm{C}$ :

$$
F = 9 \times 10^{9} \times \frac{3 \times 10^{-6} \times 5 \times 10^{-6}}{(0{,}40)^{2}} = 9 \times 10^{9} \times \frac{15 \times 10^{-12}}{0{,}16}
$$

$$
F = 9 \times 10^{9} \times 9{,}375 \times 10^{-11} = 0{,}84\ \mathrm{N}
$$

Force **répulsive** (deux charges positives).

**3. Charges de signes contraires.**

La valeur est **identique** : $F = 0{,}84\\ \\mathrm{N}$ (les valeurs absolues des charges et la distance ne changent pas). Seul le **sens** change : la force devient **attractive**.

**4. Champ électrostatique.**

Le champ électrostatique $\\vec{E}$ en un point est la force subie par une charge test $q_0$ rapportée à cette charge : $\\vec{E} = \\vec{F}/q_0$. Son unité SI est le **volt par mètre** ($\\mathrm{V \\cdot m^{-1}}$), équivalent au newton par coulomb ($\\mathrm{N \\cdot C^{-1}}$).

**5. Champ d’une charge ponctuelle.**

$q = 8\\ \\mathrm{nC} = 8 \\times 10^{-9}\\ \\mathrm{C}$ :

$$
E = k\frac{|q|}{d^{2}} = 9 \times 10^{9} \times \frac{8 \times 10^{-9}}{(0{,}25)^{2}} = \frac{72}{0{,}0625} = 1152\ \mathrm{V \cdot m^{-1}} \approx 1{,}15 \times 10^{3}\ \mathrm{V \cdot m^{-1}}
$$

Sens : radial, **extérieur** (car $q > 0$).

**6. Force sur la charge test.**

$$
F = q_0 E = 2 \times 10^{-9} \times 1152 = 2{,}3 \times 10^{-6}\ \mathrm{N}
$$

La force est dirigée **radialement vers l’extérieur** (charge test positive repoussée).

**7. Charge test négative.**

La valeur est la **même** : $F = |q_0|E = 2{,}3 \\times 10^{-6}\\ \\mathrm{N}$. Le **sens** est inverse : la charge négative est **attirée** vers la charge source (force dirigée vers l’intérieur).

**8. Condensateur plan.**

$d = 4{,}0\\ \\mathrm{cm} = 0{,}04\\ \\mathrm{m}$ :

$$
E = \frac{U}{d} = \frac{24}{0{,}04} = 600\ \mathrm{V \cdot m^{-1}}
$$

$$
F = qE = 1{,}6 \times 10^{-19} \times 600 = 9{,}6 \times 10^{-17}\ \mathrm{N}
$$

Le champ étant **uniforme**, la force est constante en valeur et en direction entre les armatures.
