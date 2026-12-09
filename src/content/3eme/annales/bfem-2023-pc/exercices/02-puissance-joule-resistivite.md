---
titre: Sujet type BFEM — Puissance, Joule et résistivité (d'après BFEM 2023)
difficulte: 3
type: bfem
annee: 2023
indices:
  - Passe par la chaîne U = RI, puis P = UI, puis E = Pt.
  - Convertis les minutes en secondes et les mm² en m².
  - Pour les associations, rappelle-toi : parallèle → R_eq plus petite que chaque résistance.
---

## Énoncé

On donne $e = 1{,}6\times10^{-19}$ C.

**1.** Une résistance chauffante de $120\ \Omega$ est branchée aux bornes d'une tension de 60 V.

a) Calcule l'intensité du courant qui la traverse. *(1 pt)*

b) Calcule la puissance électrique consommée. *(1 pt)*

c) Calcule l'énergie consommée pendant 10 minutes. *(1,5 pt)*

d) Détermine le nombre d'électrons qui traversent la résistance pendant cette durée. *(1 pt)*

**2.** Le conducteur est un fil de section $s = 1{,}5$ mm² et de résistivité $\rho = 1{,}7\times10^{-8}$ Ω·m.

a) Calcule la longueur du fil. *(1,5 pt)*

b) Exprime ce résultat en kilomètres. *(0,5 pt)*

**3.** La résistance de $120\ \Omega$ est associée à une seconde résistance de $60\ \Omega$.

a) Si l'association équivalente vaut $40\ \Omega$, de quel montage s'agit-il ? Justifie. *(1 pt)*

b) Vérifie le résultat par le calcul. *(1 pt)*

## Solution

**1. a)**

$$
I = \frac{U}{R} = \frac{60}{120} = 0{,}5\ \text{A}
$$

**b)**

$$
P = U \times I = 60 \times 0{,}5 = 30\ \text{W}
$$

(On retrouve $P = RI^2 = 120 \times 0{,}25 = 30$ W.)

**c)** $t = 10\ \text{min} = 600$ s :

$$
E = P \times t = 30 \times 600 = 18\,000\ \text{J}
$$

**d)** $q = I \times t = 0{,}5 \times 600 = 300$ C, donc

$$
n = \frac{q}{e} = \frac{300}{1{,}6\times10^{-19}} = 1{,}875\times10^{21}\ \text{électrons}
$$

**2. a)** Conversion : $s = 1{,}5\ \text{mm}^2 = 1{,}5\times10^{-6}$ m².

$$
R = \rho\frac{L}{s} \;\Longrightarrow\; L = \frac{R \times s}{\rho} = \frac{120 \times 1{,}5\times10^{-6}}{1{,}7\times10^{-8}} = \frac{1{,}8\times10^{-4}}{1{,}7\times10^{-8}} \approx 1{,}06\times10^{4}\ \text{m}
$$

**b)** $1{,}06\times10^{4}$ m $= 10\,600$ m, soit environ **10,6 km**.

**3. a)** $R_{eq} = 40\ \Omega$ est **plus petite** que chacune des résistances ($120\ \Omega$ et $60\ \Omega$) : le montage est **en parallèle**.

**b)**

$$
\frac{1}{R_{eq}} = \frac{1}{120} + \frac{1}{60} = \frac{1}{120} + \frac{2}{120} = \frac{3}{120} = \frac{1}{40}
$$

$$
R_{eq} = 40\ \Omega \quad\checkmark
$$
