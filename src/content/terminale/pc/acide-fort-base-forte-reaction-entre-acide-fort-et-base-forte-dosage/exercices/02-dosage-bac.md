---
titre: Sujet type BAC — Dosage acide fort / base forte et courbe
difficulte: 3
type: bac
indices:
  - Traite les trois temps du dosage : avant équivalence, à l’équivalence, après équivalence.
  - À chaque étape, n’oublie pas de diviser par le volume total $V_a + V_b$.
  - Pour la courbe, repère la portion verticale : son abscisse est le volume équivalent.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$, $\log 2 = 0{,}3$, $\log 5 = 0{,}7$.

On dispose de 50 mL d’une solution d’acide chlorhydrique $HCl$ de concentration $C_a = 0{,}20$ mol·L$^{-1}$. On la titre par une solution d’hydroxyde de sodium $NaOH$ de concentration $C_b = 0{,}10$ mol·L$^{-1}$, ajoutée à l’aide d’une burette. On mesure le pH du mélange au fur et à mesure de l’ajout.

**Partie A — pH initial et réaction (3 points)**

1. Calculer le pH de la solution d’acide avant tout ajout de soude. **(1 pt)**
2. Écrire l’équation-bilan de la réaction entre $HCl$ et $NaOH$, puis l’équation simplifiée (sans les ions spectateurs). **(1 pt)**
3. Justifier que cette réaction est totale et que le sel obtenu est neutre. **(1 pt)**

**Partie B — Point d’équivalence (4 points)**

4. Calculer la quantité de matière initiale en acide. **(1 pt)**
5. Calculer le volume de soude à verser pour atteindre le point d’équivalence. **(1,5 pts)**
6. Calculer le pH au point d’équivalence et justifier ce résultat. **(1,5 pts)**

**Partie C — Après le point d’équivalence (5 points)**

7. On ajoute 120 mL de soude. Dire quel réactif est en excès et calculer sa quantité de matière en excès. **(2 pts)**
8. Calculer le pH du mélange obtenu. **(2 pts)**
9. Indiquer l’indicateur coloré approprié pour ce dosage et justifier en une phrase. **(1 pt)**

## Solution

**Partie A**

**1.** Le $HCl$ est un acide fort : ionisation totale, $[H^+] = C_a = 0{,}20$ mol·L$^{-1}$.

$$
pH = -\log(0{,}20) = -\log(2{,}0 \times 10^{-1}) = 1 - \log 2 = 1 - 0{,}3 = 0{,}7
$$

Le pH initial vaut **0,7** : solution très acide.

**2.**

$$
HCl + NaOH \rightarrow NaCl + H_2O
$$

Équation simplifiée (les ions $Na^+$ et $Cl^-$ sont spectateurs) :

$$
\boxed{H^+ + OH^- \rightarrow H_2O}
$$

**3.** La réaction $H_3O^+ + OH^- \rightarrow 2\,H_2O$ est la réaction inverse de l’autoprotolyse de l’eau ; sa constante vaut $K = \dfrac{1}{K_e} = 10^{14}$, valeur très grande : la réaction est **totale**, le réactif limitant est intégralement consommé. La solution de chlorure de sodium est **neutre** : les ions $Na^+$ et $Cl^-$ sont indifférents (ils ne réagissent pas avec l’eau), donc ils ne modifient pas l’égalité $[H_3O^+] = [OH^-]$ de l’eau pure : le pH vaut 7 à 25 °C.

**Partie B**

**4.**
$$
n_a = C_aV_a = 0{,}20 \times 0{,}050 = 1{,}0 \times 10^{-2}\ \text{mol}
$$

**5.** À l’équivalence, $n_b = n_a$ (coefficients égaux) :

$$
n_b = 1{,}0 \times 10^{-2}\ \text{mol}
\qquad
V^{eq} = \frac{n_b}{C_b} = \frac{1{,}0 \times 10^{-2}}{0{,}10} = 0{,}100\ \text{L} = 100\ \text{mL}
$$

**6.** Au point d’équivalence, l’acide et la base sont **totalement neutralisés** : seuls restent $Na^+$, $Cl^-$ et l’eau. Ces ions sont indifférents, donc

$$
[H^+] = [OH^-] = 10^{-7}\ \text{mol·L}^{-1} \Rightarrow \boxed{pH = 7{,}0}\ (25\ ^\circ C)
$$

C’est propre au dosage acide fort / base forte : lorsqu’un acide faible ou une base faible intervient, le pH à l’équivalence est différent de 7.

**Partie C**

**7.** Ajout de 120 mL de $NaOH$ :

$$
n_b = 0{,}10 \times 0{,}120 = 1{,}2 \times 10^{-2}\ \text{mol}
$$

Puisque $n_b = 1{,}2 \times 10^{-2} > n_a = 1{,}0 \times 10^{-2}$, la **base est en excès**, l’acide est le réactif limitant :

$$
n_{\text{excès}}(OH^-) = 1{,}2 \times 10^{-2} - 1{,}0 \times 10^{-2} = 2{,}0 \times 10^{-3}\ \text{mol}
$$

**8.** Volume total (attention : les volumes s’ajoutent) :

$$
V_{\text{tot}} = 50 + 120 = 170\ \text{mL} = 0{,}170\ \text{L}
$$

$$
[OH^-] = \frac{2{,}0 \times 10^{-3}}{0{,}170} = 1{,}18 \times 10^{-2}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(1{,}18 \times 10^{-2}) = 2 - 0{,}07 \approx 1{,}9
$$

$$
\boxed{pH = 14 - 1{,}9 = 12{,}1}
$$

La solution est nettement basique, comme on l’attend d’un excès de soude (le pH tend vers 13, celui de la soude à 0,10 mol·L$^{-1}$, si l’on continue d’en ajouter).

**9.** On choisit le **bleu de bromothymol** (zone de virage 6,0 – 7,6) : le pH d’équivalence de ce dosage acide fort / base forte vaut 7 et la zone de virage de l’indicateur doit être contenue dans la portion verticale de la courbe ; celle du bleu de bromothymol est centrée sur 7. (Vu l’ampleur du saut à ces concentrations, la phénolphtaléine, 8,2 – 10, conviendrait aussi, avec une erreur très faible.)

:::methode Points clés
- $pH_{\text{initial}} = 0{,}7$ avec $\log 2 = 0{,}3$.
- Les deux écritures de l’équation, la justification de la totalité ($K = 10^{14}$) et de la neutralité (ions indifférents).
- $n_a = 1{,}0 \times 10^{-2}$ mol, $V^{eq} = 100$ mL, $pH_{\text{éq}} = 7$.
- Excès de base de $2{,}0 \times 10^{-3}$ mol dans 170 mL → $[OH^-] \approx 1{,}2 \times 10^{-2}$ → $pH \approx 12{,}1$.
- Indicateur choisi (bleu de bromothymol) justifié par la position de sa zone de virage dans le saut de pH.
:::
