---
titre: Sujet type BAC — Dosage acide faible, courbe et solutions tampons
difficulte: 3
type: bac
annee: 2023
indices:
  - Sépare les trois parties : avant équivalence (tampon), à l’équivalence, puis rédaction sur l’effet tampon.
  - À l’équivalence, pense à la dilution : $C_{A^-} = n/(V_a + V_b)$.
  - Utilise $pH = pK_a$ à la demi-équivalence comme donnée directe de la courbe.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$, $K_a(CH_3COOH) = 1{,}8 \times 10^{-5}$ ($pK_a = 4{,}75$), $\log 1{,}8 = 0{,}26$, $\log 2 = 0{,}3$.

On dispose de 50 mL d’une solution d’acide éthanoïque $CH_3COOH$ de concentration $C_a = 0{,}10$ mol·L$^{-1}$, que l’on titre par une solution d’hydroxyde de sodium $NaOH$ à 0,10 mol·L$^{-1}$. On mesure le pH au fur et à mesure de l’ajout de base.

**Partie A — Avant le point d’équivalence (4 points)**

1. Écrire l’équation de la réaction entre l’acide éthanoïque et l’ion hydroxyde, et indiquer si elle est totale. **(1 pt)**
2. Calculer le pH de la solution d’acide éthanoïque avant tout ajout de soude. **(1,5 pts)**
3. Justifier : à mi-chemin du point d’équivalence, que vaut le pH ? **(1,5 pts)**

**Partie B — Le point d’équivalence (5 points)**

4. Calculer le volume de soude versé au point d’équivalence. **(1 pt)**
5. Calculer la concentration en ions éthanoate à l’équivalence (tenir compte de la dilution). **(1 pt)**
6. Calculer le pH au point d’équivalence et justifier qu’il est supérieur à 7. **(2 pts)**
7. Quel indicateur coloré convient pour ce dosage ? Justifier. **(1 pt)**

**Partie C — Solutions tampons (3 points)**

8. Définir une solution tampon. **(1 pt)**
9. Expliquer le mécanisme par lequel un mélange $CH_3COOH / CH_3COONa$ absorbe un ajout de $HCl$ (donner l’équation). **(1 pt)**
10. Citer un exemple de tampon biologique et son importance. **(1 pt)**

## Solution

**Partie A**

**1.**
$$
CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O
$$

La réaction est **totale** : l’ion hydroxyde (base forte) arrache le proton à l’acide éthanoïque pour former l’eau ; le transfert de proton est complet, le réactif limitant disparaît entièrement. On le vérifie en comparant $n(CH_3COOH)$ et $n(OH^-)$.

**2.** Avant ajout de soude, on a une solution d’acide faible : $K_a = 1{,}8 \times 10^{-5} \ll C_0 = 0{,}10$ (rapport $\approx$ 5 500) :

$$
[H^+] = \sqrt{K_aC_0} = \sqrt{1{,}8 \times 10^{-5} \times 0{,}10} = \sqrt{1{,}8 \times 10^{-6}} = 1{,}34 \times 10^{-3}\ \text{mol·L}^{-1}
$$

$$
pH = -\log(1{,}34 \times 10^{-3}) = 3 - 0{,}13 = 2{,}87 \approx 2{,}9
$$

(Un acide fort à 0,1 mol·L$^{-1}$ donnerait pH = 1 : l’écart illustre le caractère faible.)

**3.** À la demi-équivalence, la moitié de l’acide a été neutralisée :

$$
n(CH_3COOH) = n(CH_3COO^-) = \frac{n_{\text{initial}}}{2}
$$

Dans la relation de Henderson-Hasselbalch $pH = pK_a + \log([A^-]/[HA])$, le rapport des concentrations vaut 1 et $\log 1 = 0$ :

$$
\boxed{pH = pK_a = 4{,}75}
$$

Le pH vaut donc exactement le $pK_a$ de l’acide : c’est la méthode expérimentale de détermination du $pK_a$ (lecture sur la courbe à $V_{eq}/2$).

**Partie B**

**4.**
$$
n(CH_3COOH) = 0{,}10 \times 0{,}050 = 5{,}0 \times 10^{-3}\ \text{mol}
$$

À l’équivalence $n(NaOH) = n(CH_3COOH)$ (coefficients égaux) :

$$
V^{eq} = \frac{5{,}0 \times 10^{-3}}{0{,}10} = 0{,}050\ \text{L} = 50\ \text{mL}
$$

**5.** Volume total à l’équivalence : $V_{tot} = 50 + 50 = 100$ mL (dilution par 2) :

$$
C_{CH_3COO^-} = \frac{n}{V_{tot}} = \frac{5{,}0 \times 10^{-3}}{0{,}100} = 0{,}050\ \text{mol·L}^{-1}
$$

**6.** À l’équivalence, il ne reste que l’ion éthanoate, base conjuguée de l’acide éthanoïque :

$$
K_b(CH_3COO^-) = \frac{K_w}{K_a} = \frac{10^{-14}}{1{,}8 \times 10^{-5}} = 5{,}6 \times 10^{-10}
$$

$K_b \ll C$ : approximation valide.

$$
[OH^-] = \sqrt{K_bC} = \sqrt{5{,}6 \times 10^{-10} \times 0{,}050} = \sqrt{2{,}8 \times 10^{-11}} = 5{,}3 \times 10^{-6}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(5{,}3 \times 10^{-6}) = 6 - 0{,}72 = 5{,}28 \approx 5{,}3
$$

$$
\boxed{pH = 14 - 5{,}3 = 8{,}7 > 7}
$$

Le pH d’équivalence est supérieur à 7 car l’ion éthanoate **hydrolyse l’eau** : $CH_3COO^- + H_2O \rightleftharpoons CH_3COOH + OH^-$ ; les ions $OH^-$ produits rendent le milieu basique. C’est le sel d’une base faible et d’un acide fort : contrairement au cas fort/fort (pH 7), le sel n’est pas neutre.

**7.** La **phénolphtaléin** convient (incolore → rose entre pH 8 et 10) : sa zone de virage contient le pH d’équivalence (8,7) et se situe dans la portion verticale de la courbe de dosage. Le bleu de bromothymol (virage 6,0 – 7,6) aurait viré avant le point d’équivalence et faussé le relevé du volume équivalent.

**Partie C**

**8.** Une **solution tampon** est un mélange qui résiste aux variations de pH lors de l’ajout de faibles quantités d’acide fort ou de base forte. Elle associe un **acide faible** et sa **base conjuguée** en quantités comparables (ex. $CH_3COOH$ et $CH_3COONa$). Son pH, donné par Henderson, est proche de $pK_a$ et reste stable dans la fenêtre $pK_a \pm 1$.

**9.** Lors de l’ajout de $HCl$, les ions $H^+$ ajoutés sont **absorbés** par la base conjuguée du couple :

$$
CH_3COO^- + H^+ \rightarrow CH_3COOH
$$

Les protons fortissants deviennent des molécules d’acide faible : la concentration en espèces « chargées » diminue à peine et le rapport $[A^-]/[HA]$ ne change que faiblement, donc le pH reste quasi constant. Symétriquement, un ajout de base forte serait consommé par $CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O$.

**10.** Exemple : le couple **$H_2CO_3 / HCO_3^-$** du **sang**, qui maintient le pH à 7,4 ± 0,05. Son importance est vitale : les enzymes et l’hémoglobine ne fonctionnent correctement que dans cette plage étroite ; un écart de 0,4 unité (pH 7,0 ou 7,8) mettrait la vie en danger. En cas d’acidose (excès de $CO_2$ ou de lactate), l’ion bicarbonate neutralise les protons excédentaires et le $CO_2$ résiduel est expiré par les poumons.

:::methode Ce que le correcteur attend
- Équation $CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O$, réaction totale argumentée.
- $pH_{\text{initial}} = 2{,}9$ avec le détail de $\sqrt{K_aC}$.
- $pH = pK_a = 4{,}75$ à la demi-équivalence ($\log 1 = 0$).
- $V^{eq} = 50$ mL, $C_{A^-} = 0{,}05$ mol·L$^{-1}$ (dilution explicitée).
- $pH_{\text{éq}} = 8{,}7$ avec $K_b = K_w/K_a$ et l’explication de l’hydrolyse.
- Phénolphtaléin justifiée par la zone de virage 8 – 10.
- Définition du tampon, équation d’absorption des $H^+$, exemple du sang avec rôle physiologique.
:::
