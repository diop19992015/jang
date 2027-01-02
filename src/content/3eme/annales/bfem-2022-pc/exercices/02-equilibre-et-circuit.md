---
titre: Sujet type BFEM — Forces en équilibre et circuit (d'après BFEM 2022)
difficulte: 3
type: bfem
annee: 2022
indices:
  - Identifie d'abord toutes les forces, puis écris la relation d'équilibre.
  - Représente les vecteurs à l'échelle donnée : longueur = force × échelle.
  - Distingue série et parallèle en comparant R_eq à chaque résistance.
---

## Énoncé

On donne $g = 10$ N·kg⁻¹ et $e = 1{,}6\times10^{-19}$ C.

**1.** Un enfant de masse 35 kg est assis, immobile, sur une balançoire de masse négligeable suspendue à deux cordes verticales. On étudie le système {enfant + balançoire}.

a) Quelles sont les forces qui s'appliquent sur ce système ? *(1 pt)*

b) Écris la relation d'équilibre et calcule l'intensité de la tension totale $\vec T$ exercée par les deux cordes. *(1,5 pt)*

c) Représente les forces à l'échelle 0,5 cm → 10 N. *(1,5 pt)*

**2.** Un résistor de résistance $R_1 = 90\ \Omega$ est parcouru par un courant de 100 mA.

a) Calcule la tension à ses bornes. *(1 pt)*

b) Calcule l'énergie dégagée en 4 minutes. *(1,5 pt)*

**3.** Ce résistor $R_1$ est associé à un résistor $R_2$ pour former une association dont la résistance équivalente vaut $R_{eq} = 60\ \Omega$.

a) Sont-ils associés en série ou en parallèle ? Justifie. *(1 pt)*

b) Détermine $R_2$. *(1 pt)*

**4.** Calcule le nombre d'électrons ayant traversé $R_1$ pendant ces 4 minutes. *(1 pt)*

## Solution

**1. a)** Le poids $\vec{P}$ de l'enfant (force à distance, verticale vers le bas) et les tensions des deux cordes (forces de contact, verticales vers le haut). Comme les cordes sont verticales, on peut les remplacer par leur somme $\vec{T}$, la tension totale.

**b)** À l'équilibre :

$$
\vec{P} + \vec{T} = \vec{0} \;\Longrightarrow\; T = P = m\times g = 35 \times 10 = 350\ \text{N}
$$

**c)** Échelle 0,5 cm → 10 N, soit 1 cm → 20 N :

- $\vec{P}$ : longueur $350\div20\times1 = 17{,}5$ cm, dirigé **vers le bas**, appliqué au centre de gravité ;
- $\vec{T}$ : même longueur 17,5 cm, dirigé **vers le haut**, appliqué au point d'attache.

Les deux vecteurs ont donc la même longueur et des sens opposés.

**2. a)** Conversion : $I = 100\ \text{mA} = 0{,}1$ A.

$$
U = R_1 \times I = 90 \times 0{,}1 = 9\ \text{V}
$$

**b)** $t = 4\ \text{min} = 240$ s :

$$
Q = R \times I^2 \times t = 90 \times 0{,}01 \times 240 = 216\ \text{J}
$$

(On vérifie : $Q = UIt = 9\times0{,}1\times240 = 216$ J.)

**3. a)** $R_{eq} = 60\ \Omega$ est **inférieure** à $R_1 = 90\ \Omega$ : les résistors sont montés **en parallèle** (en série, $R_{eq}$ serait supérieure à chacune des résistances).

**b)**

$$
\frac{1}{R_2} = \frac{1}{R_{eq}} - \frac{1}{R_1} = \frac{1}{60} - \frac{1}{90} = \frac{3-2}{180} = \frac{1}{180}
$$

$$
R_2 = 180\ \Omega
$$

**4.** $q = I \times t = 0{,}1 \times 240 = 24$ C, donc

$$
n = \frac{q}{e} = \frac{24}{1{,}6\times10^{-19}} = 1{,}5\times10^{20}\ \text{électrons}
$$
