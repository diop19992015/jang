---
titre: Calorimétrie : chaleur sensible, mélange et chaleur latente
difficulte: 1
type: entrainement
indices:
  - Convertis les masses en kg avant tout calcul.
  - Calorimétrie : Q_cédé + Q_reçu = 0, avec ΔT = T_final − T_initial.
  - Pendant un changement d’état, utilise Q = mL (pas de ΔT).
---

## Énoncé

On prend $c_{\text{eau}} = 4180\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$, $c_{\text{cuivre}} = 385\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$, $c_{\text{aluminium}} = 900\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$. Toutes les températures sont en ${}^{\circ}\mathrm{C}$.

1. Calculer la chaleur nécessaire pour échauffer $1{,}5\ \mathrm{kg}$ d’eau de $15\ {}^{\circ}\mathrm{C}$ à $75\ {}^{\circ}\mathrm{C}$.
2. Calculer la chaleur cédée par $0{,}20\ \mathrm{kg}$ de cuivre qui refroidit de $90\ {}^{\circ}\mathrm{C}$ à $30\ {}^{\circ}\mathrm{C}$ (donner le signe).
3. On plonge une pièce d’aluminium de $0{,}50\ \mathrm{kg}$ à $200\ {}^{\circ}\mathrm{C}$ dans $2{,}0\ \mathrm{kg}$ d’eau à $20\ {}^{\circ}\mathrm{C}$ (calorimètre négligé). Calculer la température finale $T_f$ du mélange.
4. Calculer la chaleur nécessaire pour faire fondre $0{,}40\ \mathrm{kg}$ de glace à $0\ {}^{\circ}\mathrm{C}$ ($L_f = 3{,}34 \times 10^{5}\ \mathrm{J \cdot kg^{-1}}$).
5. Calculer la chaleur nécessaire pour vaporiser $0{,}15\ \mathrm{kg}$ d’eau à $100\ {}^{\circ}\mathrm{C}$ ($L_v = 2{,}26 \times 10^{6}\ \mathrm{J \cdot kg^{-1}}$).
6. Combien de temps faut-il à un chauffe-eau de $1000\ \mathrm{W}$ pour fournir la chaleur de la question 1 ?
7. Convertir le résultat de la question 1 en $\mathrm{kWh}$ ($1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$).

## Solution

**1. Chaleur pour l’eau.**

$$
Q = mc\Delta T = 1{,}5 \times 4180 \times (75 - 15) = 1{,}5 \times 4180 \times 60 = 376\,200\ \mathrm{J} \approx 3{,}76 \times 10^{5}\ \mathrm{J}
$$

**2. Chaleur cédée par le cuivre.**

$$
\Delta T = 30 - 90 = -60\ \mathrm{K}
$$

$$
Q = mc\Delta T = 0{,}20 \times 385 \times (-60) = -4620\ \mathrm{J}
$$

Le signe est **négatif** : le cuivre **cède** $4620\ \mathrm{J}$ à son environnement.

**3. Température finale du mélange.**

Équation : $Q_{\text{cédé}} + Q_{\text{reçu}} = 0$ :

$$
m_a c_a (T_f - 200) + m_w c_w (T_f - 20) = 0
$$

$$
0{,}50 \times 900 \times (T_f - 200) + 2{,}0 \times 4180 \times (T_f - 20) = 0
$$

$$
450\,T_f - 90\,000 + 8360\,T_f - 167\,200 = 0
$$

$$
8810\,T_f = 257\,200 \Rightarrow T_f = \frac{257\,200}{8810} \approx 29{,}2\ {}^{\circ}\mathrm{C}
$$

$20 < 29{,}2 < 200$ : résultat plausible ✓ (l’eau, très énergivore, a à peine chauffé).

**4. Fonte de la glace.**

$$
Q = m L_f = 0{,}40 \times 3{,}34 \times 10^{5} = 1{,}336 \times 10^{5}\ \mathrm{J}
$$

**5. Vaporisation de l’eau.**

$$
Q = m L_v = 0{,}15 \times 2{,}26 \times 10^{6} = 3{,}39 \times 10^{5}\ \mathrm{J}
$$

**6. Temps de chauffe.**

$P = 1000\ \mathrm{W} = 1000\ \mathrm{J \cdot s^{-1}}$ :

$$
t = \frac{Q}{P} = \frac{376\,200}{1000} = 376{,}2\ \mathrm{s} \approx 6{,}3\ \mathrm{min}
$$

**7. Conversion en kWh.**

$$
E = \frac{376\,200}{3{,}6 \times 10^{6}} \approx 0{,}105\ \mathrm{kWh}
$$

Environ $0{,}1\ \mathrm{kWh}$ : c’est l’ordre de grandeur de la facture pour chauffer un réservoir d’eau (contexte des chauffe-eau solaires au Sénégal).
