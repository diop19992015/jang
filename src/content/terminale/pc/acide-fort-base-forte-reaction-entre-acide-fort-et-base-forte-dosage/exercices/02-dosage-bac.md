---
titre: Sujet type BAC — Dosage acide fort / base forte et courbe
difficulte: 3
type: bac
annee: 2023
indices:
  - Traite les trois temps du dosage : avant équivalence, à l’équivalence, après équivalence.
  - À chaque étape, n’oublie pas de diviser par le volume total $V_a + V_b$.
  - Pour la courbe, repère la portion verticale : son abscisse est le volume équivalent.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$, $\log 2 = 0{,}3$, $\log 5 = 0{,}7$.

On dispose de 50 mL d’une solution d’acide chlorhydrique $HCl$ de concentration $C_a = 0{,}20$ mol·L$^{-1}$. On la titre par une solution d’hydroxyde de sodium $NaOH$ de concentration $C_b = 0{,}10$ mol·L$^{-1}$, ajoutée à l’aide d’une burette. On mesure le pH du mélange au fur et à mesure de l’ajout.

**Partie A — pH initial et réaction (3 points)**

1. Calculer le pH de la solution d’acide avant toute ajout de soude. **(1 pt)**
2. Écrire l’équation-bilan de la réaction entre $HCl$ et $NaOH$, puis la forme réduite (nétique). **(1 pt)**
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

Forme réduite (nétique) :

$$
\boxed{H^+ + OH^- \rightarrow H_2O}
$$

**3.** La réaction est **totale** car elle fait disparaître deux espèces très réactives ($H^+$ et $OH^-$) pour former un produit très peu dissocié, l’eau (le système tend vers l’état le plus stable — la formation d’eau est fortement favorable, $\Delta H$ très négatif). Le réactif limitant est intégralement consommé. Le sel $NaCl$ est **neutre** : l’ion $Na^+$ provient d’une base forte ($NaOH$) et l’ion $Cl^-$ d’un acide fort ($HCl$) ; ni l’un ni l’autre ne réagit avec l’eau (neutration), donc ils ne modifient pas $[H^+] = [OH^-]$ : le pH reste 7.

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

**6.** Au point d’équivalence, l’acide et la base sont **totalement neutralisés** : seuls restent $Na^+$, $Cl^-$ et l’eau. Ces ions ne hydrolysent pas, donc

$$
[H^+] = [OH^-] = 10^{-7}\ \text{mol·L}^{-1} \Rightarrow \boxed{pH = 7{,}0}\ (25\ ^\circ C)
$$

C’est une conséquence du couple fort/fort : il faut attendre le chapitre C8 pour des pH d’équivalence différents de 7.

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

La solution est nettement basique, comme l’attend d’un excès de soude (le pH tend vers 13,1 qui est celui du titrant pur à 0,1 mol·L$^{-1}$).

**9.** On choisit le **bleu de bromothymol** (zone de virage 6,0 – 7,6) ou le **tournesol** : le pH d’équivalence de ce dosage fort/fort vaut 7, donc l’indicateur doit virer autour de 7, dans la portion verticale de la courbe. La phénolphtaléin (virage 8 – 10) serait trop tardive et fausserait le relevé du volume équivalent.

:::methode Ce que le correcteur attend
- $pH_{\text{initial}} = 0{,}7$ avec $\log 2 = 0{,}3$.
- Les deux écritures de l’équation et la justification de la totalité (formation d’eau) / neutralité du sel (ions d’acide et de base forts).
- $n_a = 1{,}0 \times 10^{-2}$ mol, $V^{eq} = 100$ mL, $pH_{\text{éq}} = 7$.
- Excès de base de $2{,}0 \times 10^{-3}$ mol dans 170 mL → $[OH^-] \approx 1{,}2 \times 10^{-2}$ → $pH \approx 12{,}1$.
- Indicateur choisi (bleu de bromothymol / tournesol) justifié par le pH d’équivalence 7.
:::
