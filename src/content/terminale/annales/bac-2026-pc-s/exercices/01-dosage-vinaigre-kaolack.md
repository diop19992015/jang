---
titre: Sujet type BAC — Dosage du vinaigre et contrôle qualité (d'après BAC 2026)
difficulte: 2
type: bac
annee: 2026
indices:
  - À l'équivalence : n(acide) = n(NaOH), donc C_a = C_b × V_eq / V.
  - K_r = K_a / K_E : si K_r > 10⁴ la réaction de dosage est totale.
  - C_m = C_a × M ; compare ensuite à la norme de 12,0 g/L annoncée sur l'étiquette.
---

## Énoncé

**Sujet type BAC — Exercice (4 points).**

Une usine de condiments de Kaolack (Sénégal) fabrique un vinaigre à partir de la fermentation de canne à sucre. L'étiquette annonce une concentration massique en acide éthanoïque d'au moins 12,0 g/L. Le laboratoire contrôle qualité prélève $V_a = 10{,}0$ mL de vinaigre et les dose par une solution d'hydroxyde de sodium de concentration molaire volumique $C_b = 0{,}100$ mol/L. Le volume équivalent mesuré est $V_{eq} = 25{,}0$ mL.

*Données : masses molaires en g/mol : M(H) = 1 ; M(C) = 12 ; M(O) = 16. Constante d'acidité du couple acide éthanoïque/éthanoate : $K_a = 1{,}8\times10^{-5}$. Produit ionique de l'eau : $K_E = 1{,}0\times10^{-14}$.*

1. Écrire l'équation-bilan de la réaction support du dosage et préciser son type. — **0,5 pt**
2. Calculer la constante de réaction $K_r$ de cette réaction. Conclure sur son caractère total ou partiel. — **1 pt**
3. Déterminer la concentration molaire volumique $C_a$ en acide éthanoïque du vinaigre. — **1 pt**
4. Calculer la concentration massique $C_m$ du vinaigre. L'étiquette est-elle conforme ? Justifier. — **1 pt**
5. Justifier par les ordres de grandeur qu'on peut poser $[\mathrm{H_3O^+}] \approx \sqrt{K_a C_a}$ pour le vinaigre, puis calculer son pH. — **0,5 pt**

## Solution

**1. Équation-bilan et type de réaction.**

$$
\boxed{\mathrm{CH_3COOH + (Na^+ + OH^-) \;\longrightarrow\; (Na^+ + CH_3COO^-) + H_2O}}
$$

C'est une réaction de **neutralisation acido-basique** entre un acide faible et une base forte.

**2. Constante de réaction et caractère total.**

$$
K_r = \frac{[\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}][\mathrm{OH^-}]} = \frac{[\mathrm{CH_3COO^-}][\mathrm{H_3O^+}]}{[\mathrm{CH_3COOH}][\mathrm{OH^-}][\mathrm{H_3O^+}]} = \frac{K_a}{K_E}
$$

$$
K_r = \frac{1{,}8\times10^{-5}}{1{,}0\times10^{-14}}
$$

$$
\boxed{K_r = 1{,}8\times10^{9}}
$$

$K_r = 1{,}8\times10^{9} > 10^4$ donc **la réaction est totale** : le dosage est valide.

**3. Concentration molaire de l'acide éthanoïque.**

À l'équivalence acido-basique, $n(\mathrm{CH_3COOH}) = n(\mathrm{NaOH})$ :

$$
n(\mathrm{NaOH}) = C_b \times V_{eq} = 0{,}100 \times 25{,}0\times10^{-3} = 2{,}50\times10^{-3}\ \text{mol}
$$

$$
C_a = \frac{n(\mathrm{CH_3COOH})}{V_a} = \frac{2{,}50\times10^{-3}}{10{,}0\times10^{-3}}
$$

$$
\boxed{C_a = 0{,}250\ \text{mol/L}}
$$

**4. Concentration massique et conformité de l'étiquette.**

$M(\mathrm{CH_3COOH}) = 2\times12 + 4\times1 + 2\times16 = 60$ g/mol :

$$
C_m = C_a \times M = 0{,}250 \times 60
$$

$$
\boxed{C_m = 15{,}0\ \text{g/L}}
$$

$C_m = 15{,}0$ g/L $\geqslant$ 12,0 g/L : **l'étiquette est conforme** (la teneur réelle dépasse même l'annonce).

**5. pH du vinaigre.**

Pour un acide faible peu dissocié ($K_a C_a \gg K_E$, ici $1{,}8\times10^{-5} \times 0{,}250 = 4{,}5\times10^{-6} \gg 10^{-14}$), la dissociation de l'eau est négligeable et $[\mathrm{CH_3COO^-}] \approx [\mathrm{H_3O^+}]$, d'où bien $[\mathrm{H_3O^+}] \approx \sqrt{K_a C_a}$ :

$$
[\mathrm{H_3O^+}] \approx \sqrt{1{,}8\times10^{-5} \times 0{,}250} = \sqrt{4{,}5\times10^{-6}} \approx 2{,}1\times10^{-3}\ \text{mol/L}
$$

$$
\boxed{pH = -\log(2{,}1\times10^{-3}) \approx 2{,}7}
$$

Le vinaigre est bien acide, ce qui est cohérent avec un contrôle qualité de vinaigre (pH généralement compris entre 2 et 3).
