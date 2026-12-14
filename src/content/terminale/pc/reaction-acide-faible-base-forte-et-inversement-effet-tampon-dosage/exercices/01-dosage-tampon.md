---
titre: Dosage acide faible, demi-équivalence et solution tampon
difficulte: 1
type: entrainement
indices:
  - Écris $HA + OH^- \rightarrow A^- + H_2O$ et compare les quantités de matière.
  - À l’équivalence, utilise $K_b = K_w/K_a$ et n’oublie pas la dilution.
  - À la demi-équivalence, $pH = pK_a$ : c’est la lecture directe de la courbe.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$, $K_a(CH_3COOH) = 1{,}8 \times 10^{-5}$ ($pK_a = 4{,}75$), $\log 5{,}3 = 0{,}72$.

On titre 40 mL d’une solution d’acide éthanoïque de concentration $C_a = 0{,}10$ mol·L$^{-1}$ par une solution de soude $NaOH$ à 0,10 mol·L$^{-1}$.

1. Écrire l’équation de la réaction acido-basique et indiquer si elle est totale.
2. Calculer le volume de soude versé au point d’équivalence, puis la concentration en sel d’éthanoate à l’équivalence.
3. Calculer le pH au point d’équivalence.
4. Calculer le pH à la demi-équivalence et expliquer ce résultat.
5. On ajoute 2 mL de $NaOH$ 0,10 mol·L$^{-1}$ au mélange obtenu à la demi-équivalence. Expliquer pourquoi le pH ne change presque pas (notion de solution tampon).

## Solution

**1. Réaction.**

$$
CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O
$$

La réaction est **totale** : la base forte $OH^-$ consomme intégralement l’acide faible, l’équilibre est déplacé complètement vers les produits (formation d’eau et de la base conjuguée relativement stable). On compare ensuite les quantités de matière pour trouver le réactif limitant.

**2. Volume équivalent et concentration en sel.**

$$
n(CH_3COOH) = 0{,}10 \times 0{,}040 = 4{,}0 \times 10^{-3}\ \text{mol}
$$

À l’équivalence, $n(NaOH) = n(CH_3COOH) = 4{,}0 \times 10^{-3}$ mol :

$$
V_{eq} = \frac{4{,}0 \times 10^{-3}}{0{,}10} = 0{,}040\ \text{L} = 40\ \text{mL}
$$

Volume total à l’équivalence : $V_{tot} = 40 + 40 = 80$ mL (dilution par 2) :

$$
C_{CH_3COO^-} = \frac{4{,}0 \times 10^{-3}}{0{,}080} = 0{,}050\ \text{mol·L}^{-1}
$$

**3. pH à l’équivalence.**

À l’équivalence, il ne reste que l’ion éthanoate (base conjuguée de l’acide éthanoïque) :

$$
K_b(CH_3COO^-) = \frac{K_w}{K_a} = \frac{10^{-14}}{1{,}8 \times 10^{-5}} = 5{,}6 \times 10^{-10}
$$

$K_b \ll C$ : approximation valable.

$$
[OH^-] = \sqrt{K_b\,C} = \sqrt{5{,}6 \times 10^{-10} \times 0{,}050} = \sqrt{2{,}8 \times 10^{-11}} = 5{,}3 \times 10^{-6}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(5{,}3 \times 10^{-6}) = 6 - 0{,}72 = 5{,}28 \approx 5{,}3
$$

$$
\boxed{pH = 14 - 5{,}3 = 8{,}7}
$$

Le pH d’équivalence est bien **supérieur à 7** : le sel d’éthanoate hydrolyse l’eau en produisant des $OH^-$. L’indicateur adapté est la **phénolphtaléine** (virage 8 – 10).

**4. pH à la demi-équivalence.**

À la demi-équivalence, $V = 20$ mL de soude versés : la moitié de l’acide a été neutralisée.

$$
n(CH_3COOH)_{\text{restant}} = \frac{4{,}0 \times 10^{-3}}{2} = 2{,}0 \times 10^{-3}\ \text{mol}
\qquad
n(CH_3COO^-)_{\text{formé}} = 2{,}0 \times 10^{-3}\ \text{mol}
$$

Les deux espèces du couple sont donc en **quantités égales**, dans le même volume. La relation de Henderson-Hasselbalch donne :

$$
pH = pK_a + \log\frac{n_{A^-}}{n_{HA}} = 4{,}75 + \log 1 = \boxed{4{,}75}
$$

C’est la relation fondamentale du dosage d’un acide faible : **à la demi-équivalence, $pH = pK_a$**. Elle permet de déterminer expérimentalement le $pK_a$ sans calcul : on lit le pH de la courbe à $V_{eq}/2$.

**5. Solution tampon.**

À la demi-équivalence, le mélange contient $CH_3COOH$ et $CH_3COO^-$ en quantités comparables : c’est une **solution tampon**. Si l’on ajoute 0,2 mmol de $OH^-$ (2 mL × 0,1 M), ceux-ci réagissent **totalement** avec l’acide présent en excès relatif :

$$
CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O
$$

Le $OH^-$ ajouté est ainsi transformé en éthanoate : le rapport $[A^-]/[HA]$ ne varie que faiblement ($2{,}2/1{,}8$ au lieu de 1), et la relation de Henderson ne fait varier le pH que de $\log(2{,}2/1{,}8) \approx 0{,}09$ unité. Le pH reste donc proche de 4,75 : c’est **l’effet tampon**. La solution résisterait d’ailleurs à l’ajout d’une base jusqu’à épuisement complet de l’acide (0,4 mmol), sa capacité tampon étant de l’ordre de la millimole.

:::remarque Contrôle
$V_{eq} = 40$ mL, pH d’équivalence 8,7 > 7 (sel basique), $pH_{1/2} = 4{,}75 = pK_a$ : les trois résultats sont cohérents avec la théorie des couples. Résultats vérifiés.
:::
