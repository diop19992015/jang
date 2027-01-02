---
titre: Couples, $K_a$ et pH d’acides faibles
difficulte: 1
type: entrainement
indices:
  - Identifie le couple en retirant un $H^+$ à l’acide et en ajustant la charge.
  - Vérifie $K_a \ll C_0$ avant d’utiliser $[H^+] = \sqrt{K_aC_0}$.
  - Pour les bases, calcule d’abord $[OH^-]$, puis $pOH$ et $pH$.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$, $K_a(CH_3COOH) = 1{,}8 \times 10^{-5}$, $K_a(HF) = 6{,}3 \times 10^{-4}$, $K_b(NH_3) = 1{,}8 \times 10^{-5}$, $\log 1{,}34 = 0{,}13$, $\log 6{,}3 = 0{,}80$, $\log 7{,}9 = 0{,}90$.

1. Écrire les couples acide-base conjugués suivants : $HF$, $NH_4^+$, $HCO_3^-$ (donner les deux espèces du couple).
2. Ranger les acides $HF$ et $CH_3COOH$ par force décroissante, en justifiant par les $pK_a$.
3. Calculer le pH d’une solution d’acide fluorhydrique $HF$ à 0,10 mol·L$^{-1}$.
4. Calculer le $pOH$ puis le $pH$ d’une solution d’ammoniac $NH_3$ à 0,10 mol·L$^{-1}$.
5. Calculer la constante de basicité $K_b$ de l’ion éthanoate $CH_3COO^-$ et expliquer pourquoi une solution de $CH_3COONa$ est légèrement basique.

## Solution

**1. Couples.**

- $HF$ (acide) perd un $H^+$ → base conjuguée $F^-$ : couple $\boxed{HF / F^-}$.
- $NH_4^+$ (acide) perd un $H^+$ → base conjuguée $NH_3$ : couple $\boxed{NH_4^+ / NH_3}$.
- $HCO_3^-$ est un **ampholyte** : couple $\boxed{HCO_3^- / CO_3^{2-}}$ où il est l’acide (il cède un $H^+$) et couple $\boxed{H_2CO_3 / HCO_3^-}$ où il est la base (il en capte un).

**2. Comparaison de force acide.**

$$
pK_a(HF) = -\log(6{,}3 \times 10^{-4}) = 4 - 0{,}8 = 3{,}2
$$
$$
pK_a(CH_3COOH) = -\log(1{,}8 \times 10^{-5}) = 5 - 0{,}26 = 4{,}75
$$

Comme $pK_a(HF) = 3{,}2 < pK_a(CH_3COOH) = 4{,}75$, la $K_a$ du $HF$ est plus grande : **le $HF$ est l’acide le plus fort** des deux, donc l’acide fluorhydrique se dissocie davantage que l’acide éthanoïque à concentration égale.

**3. pH du $HF$ 0,10 mol·L$^{-1}$.**

Condition : $K_a = 6{,}3 \times 10^{-4} \ll 0{,}10$ (rapport $C_0/K_a \approx 160 > 100$) : l’approximation est valable.

$$
[H^+] = \sqrt{K_aC_0} = \sqrt{6{,}3 \times 10^{-4} \times 0{,}10} = \sqrt{6{,}3 \times 10^{-5}}
$$

$$
[H^+] = \sqrt{63 \times 10^{-6}} = 7{,}9 \times 10^{-3}\ \text{mol·L}^{-1}
$$

$$
pH = -\log(7{,}9 \times 10^{-3}) = 3 - 0{,}9 = 2{,}1
$$

Le $HF$ est donc nettement plus dissocié que l’acide éthanoïque (pH 2,1 contre 2,9 ; $\alpha \approx 8\,\%$ contre 1,3 %).

**4. pH de l’ammoniac 0,10 mol·L$^{-1}$.**

Base faible : $K_b = 1{,}8 \times 10^{-5} \ll 0{,}10$, l’approximation est valable.

$$
[OH^-] = \sqrt{K_bC_0} = \sqrt{1{,}8 \times 10^{-5} \times 0{,}10} = \sqrt{1{,}8 \times 10^{-6}} = 1{,}34 \times 10^{-3}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(1{,}34 \times 10^{-3}) = 3 - 0{,}13 = 2{,}87 \approx 2{,}9
$$

$$
pH = 14 - pOH = 14 - 2{,}9 = 11{,}1
$$

La solution est franchement basique.

**5. $K_b$ de l’éthanoate et caractère basique du sel.**

L’éthanoate est la base conjuguée de l’acide éthanoïque :

$$
K_b(CH_3COO^-) = \frac{K_w}{K_a(CH_3COOH)} = \frac{10^{-14}}{1{,}8 \times 10^{-5}} = 5{,}6 \times 10^{-10}
$$

Dissous dans l’eau, le $CH_3COONa$ libère l’ion $CH_3COO^-$, qui est une base : il capte un proton de l’eau,

$$
CH_3COO^- + H_2O \rightleftharpoons CH_3COOH + OH^-
$$

et produit des ions $OH^-$ : la solution est donc **légèrement basique** ($K_b$ petite → réaction très limitée ; à 0,1 mol·L$^{-1}$, $[OH^-] = \sqrt{K_bC} = 7{,}5 \times 10^{-6}$ mol·L$^{-1}$, pH ≈ 8,9). C’est l’explication du caractère basique des solutions de bases conjuguées d’acides faibles.

:::remarque Contrôle
Le rangement $HF > CH_3COOH$ correspond au rang des $pK_a$ ; les pH calculés (2,1 et 11,1) sont cohérents avec un acide faible assez ionisé et une base faible. Résultats vérifiés.
:::
