---
titre: pH d’acides et bases forts, dosage par neutralisation
difficulte: 1
type: entrainement
indices:
  - Avant réaction : $[H^+] = C_a$ pour un acide fort, $[OH^-] = C_b$ pour une base forte.
  - Compare $n_a = C_aV_a$ et $n_b = C_bV_b$ pour trouver le réactif limitant.
  - Divise l’excès par le volume total $V_a + V_b$.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$, $\log 2 = 0{,}3$, $\log 5 = 0{,}7$.

**Partie A — pH des solutions simples**

1. Calculer le pH d’une solution d’acide nitrique $HNO_3$ à 0,001 mol·L$^{-1}$.
2. Calculer le pH d’une solution d’hydroxyde de potassium $KOH$ à 0,1 mol·L$^{-1}$.

**Partie B — Dosage**

On titre 20 mL d’une solution d’acide sulfurique $H_2SO_4$ à 0,05 mol·L$^{-1}$ par une solution de soude $NaOH$ à 0,1 mol·L$^{-1}$. (On considère le $H_2SO_4$ comme un acide fort diprotique : il fournit 2 mol de $H^+$ par molécule.)

3. Écrire l’équation-bilan de la réaction.
4. Calculer le volume de soude versé au point d’équivalence.
5. Calculer le pH du mélange après ajoutée de 10 mL de soude.
6. Calculer le pH du mélange après ajoutée de 30 mL de soude.

## Solution

**Partie A**

**1. pH du $HNO_3$ 0,001 mol·L$^{-1}$.**

$HNO_3$ est un acide fort : ionisation totale.

$$
[H^+] = C = 0{,}001 = 10^{-3}\ \text{mol·L}^{-1}
\Rightarrow pH = -\log 10^{-3} = 3{,}0
$$

**2. pH du $KOH$ 0,1 mol·L$^{-1}$.**

$KOH$ est une base forte : $[OH^-] = 0{,}1 = 10^{-1}$ mol·L$^{-1}$.

$$
pOH = -\log 10^{-1} = 1{,}0
\qquad
pH = 14 - pOH = 13{,}0
$$

**Partie B**

**3. Équation de neutralisation.**

$$
H_2SO_4 + 2\,NaOH \rightarrow Na_2SO_4 + 2\,H_2O
$$

(soit, sous forme nette : $H^+ + OH^- \rightarrow H_2O$)

**4. Volume à l’équivalence.**

Quantité de matière initiale en acide :

$$
n(H_2SO_4) = 0{,}05 \times 0{,}020 = 1{,}0 \times 10^{-3}\ \text{mol}
$$

Le $H_2SO_4$ fournit 2 protons par molécule :

$$
n(H^+) = 2 \times 1{,}0 \times 10^{-3} = 2{,}0 \times 10^{-3}\ \text{mol}
$$

À l’équivalence $n(OH^-) = n(H^+)$, donc $n(NaOH) = 2{,}0 \times 10^{-3}$ mol :

$$
V_{eq} = \frac{n}{C} = \frac{2{,}0 \times 10^{-3}}{0{,}1} = 0{,}020\ \text{L} = 20\ \text{mL}
$$

**5. pH après 10 mL de $NaOH$.**

$$
n(OH^-)_{\text{versés}} = 0{,}1 \times 0{,}010 = 1{,}0 \times 10^{-3}\ \text{mol}
$$

Comparaison : $n(H^+) = 2{,}0 \times 10^{-3}$ mol $> n(OH^-) = 1{,}0 \times 10^{-3}$ mol → **acide en excès**, de $1{,}0 \times 10^{-3}$ mol.

Volume total : $V_{tot} = 20 + 10 = 30$ mL = 0,030 L.

$$
[H^+] = \frac{1{,}0 \times 10^{-3}}{0{,}030} = 3{,}3 \times 10^{-2}\ \text{mol·L}^{-1}
$$

$$
pH = -\log(3{,}3 \times 10^{-2}) = 2 - \log 3{,}3 = 2 - 0{,}5 = 1{,}5
$$

($\log 3{,}3 \approx 0{,}5$.)

**6. pH après 30 mL de $NaOH$.**

$$
n(OH^-)_{\text{versés}} = 0{,}1 \times 0{,}030 = 3{,}0 \times 10^{-3}\ \text{mol}
$$

Comparaison : $n(OH^-) = 3{,}0 \times 10^{-3} > n(H^+) = 2{,}0 \times 10^{-3}$ → **base en excès**, de $1{,}0 \times 10^{-3}$ mol.

Volume total : $V_{tot} = 20 + 30 = 50$ mL = 0,050 L.

$$
[OH^-] = \frac{1{,}0 \times 10^{-3}}{0{,}050} = 0{,}020 = 2{,}0 \times 10^{-2}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(2{,}0 \times 10^{-2}) = 2 - 0{,}3 = 1{,}7
\qquad
pH = 14 - 1{,}7 = 12{,}3
$$

:::remarque Contrôle
À 10 mL (moitié de $V_{eq}$) le milieu est acide (pH 1,5), à 30 mL (1,5 $V_{eq}$) il est basique (pH 12,3) : le passage par l’équivalence (pH 7 à 20 mL) est cohérent avec la forme en S de la courbe de dosage. Résultats vérifiés.
:::
