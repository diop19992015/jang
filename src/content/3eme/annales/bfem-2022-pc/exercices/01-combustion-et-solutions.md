---
titre: Sujet type BFEM — Combustion et solutions (d'après BFEM 2022)
difficulte: 2
type: bfem
annee: 2022
indices:
  - Écris l'équation bilan avant tout calcul numérique.
  - Les coefficients stœchiométriques donnent les rapports entre quantités de matière.
  - Convertis le volume en litres avant d'utiliser le volume molaire.
---

## Énoncé

Données : $M(\text{Mg}) = 24$ g·mol⁻¹ ; $M(\text{O}) = 16$ g·mol⁻¹ ; $M(\text{S}) = 32$ g·mol⁻¹ ; $M(\text{H}) = 1$ g·mol⁻¹ ; $V_m = 24$ L·mol⁻¹.

**1.** Équilibre les équations des réactions suivantes. *(0,5 pt × 3)*

a) $\text{Mg} + \text{O}_2 \rightarrow \text{MgO}$

b) $\text{H}_2\text{S} + \text{O}_2 \rightarrow \text{SO}_2 + \text{H}_2\text{O}$

c) $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$

**2.** On brûle 4,8 g de magnésium dans le dioxygène.

a) Calcule la quantité de matière de magnésium brûlé. *(1 pt)*

b) Détermine la masse d'oxyde de magnésium formée. *(1 pt)*

c) Calcule le volume de dioxygène consommé dans les conditions de l'expérience, où $V_m = 24$ L·mol⁻¹. *(1 pt)*

**3.** On prépare 250 mL d'une solution de soude de concentration massique 8 g·L⁻¹.

a) Calcule la masse de NaOH contenue dans 250 mL de solution. *(1 pt)*

b) Calcule la concentration molaire de cette solution ($M(\text{NaOH}) = 40$ g/mol). *(1 pt)*

## Solution

**1.**

a) $2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO}$

b) $2\text{H}_2\text{S} + 3\text{O}_2 \rightarrow 2\text{SO}_2 + 2\text{H}_2\text{O}$

c) $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$ (déjà équilibrée)

**2. a)**

$$
n(\text{Mg}) = \frac{4{,}8}{24} = 0{,}2\ \text{mol}
$$

**b)** D'après l'équation, $n(\text{MgO}) = n(\text{Mg}) = 0{,}2$ mol.

$$
M(\text{MgO}) = 24+16 = 40\ \text{g/mol} \;\Longrightarrow\; m = 0{,}2 \times 40 = 8\ \text{g}
$$

**c)** $n(\text{O}_2) = \dfrac{n(\text{Mg})}{2} = 0{,}1$ mol, donc

$$
V = 0{,}1 \times 24 = 2{,}4\ \text{L}
$$

**3. a)** La concentration massique s'exprime en g/L : $V = 0{,}25$ L, donc

$$
m = C_m \times V = 8 \times 0{,}25 = 2\ \text{g}
$$

**b)**

$$
n = \frac{m}{M} = \frac{2}{40} = 0{,}05\ \text{mol}
\qquad
C = \frac{n}{V} = \frac{0{,}05}{0{,}25} = 0{,}2\ \text{mol/L}
$$

(On retrouve $C=\dfrac{C_m}{M}=\dfrac{8}{40}=0{,}2$ mol/L.)
