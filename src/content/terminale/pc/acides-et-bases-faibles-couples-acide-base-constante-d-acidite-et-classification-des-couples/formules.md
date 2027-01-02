## Couples acide-base

:::formule Définition
$$
\boxed{\text{Acide} \rightleftharpoons H^+ + \text{Base conjuguée}}
$$

| Acide | Base conjuguée |
| --- | --- |
| $HCl$ | $Cl^-$ |
| $H_2SO_4$ | $HSO_4^-$ |
| $H_3PO_4$ | $H_2PO_4^-$ |
| $CH_3COOH$ | $CH_3COO^-$ |
| $H_2CO_3$ | $HCO_3^-$ |
| $HCO_3^-$ | $CO_3^{2-}$ |
| $NH_4^+$ | $NH_3$ |
| $H_3O^+$ | $H_2O$ |
| $H_2O$ | $OH^-$ |
:::

:::formule Réaction acido-basique générique
$$
\boxed{\text{Acide}_1 + \text{Base}_2 \rightleftharpoons \text{Base}_1 + \text{Acide}_2}
$$

Réaction d’autant plus avancée que l’**acide 1 est plus fort que l’acide 2** :

$$
K = \frac{K_{a1}}{K_{a2}} = 10^{\,pK_{a2} - pK_{a1}}
$$

Pratiquement totale si $K > 10^4$ environ.

:::

:::formule Domaines de prédominance
$$
\boxed{pH = pK_a + \log \frac{[A^-]}{[HA]}}
$$

$pH < pK_a$ : $HA$ prédomine ; $pH > pK_a$ : $A^-$ prédomine.
:::

## Constantes

:::formule Constante d’acidité
$$
HA + H_2O \rightleftharpoons H_3O^+ + A^-
$$

$$
\boxed{K_a = \frac{[H_3O^+][A^-]}{[HA]}}
\qquad
\boxed{pK_a = -\log K_a}
$$

| Grandeur | Signification |
| --- | --- |
| $K_a$ grande ($pK_a$ petite) | acide **fort** (ionisation avancée) |
| $K_a$ petite ($pK_a$ grande) | acide **faible** |
:::

:::formule Constante de basicité
$$
B + H_2O \rightleftharpoons BH^+ + OH^-
$$

$$
\boxed{K_b = \frac{[BH^+][OH^-]}{[B]}}
\qquad
\boxed{pK_b = -\log K_b}
$$
:::

:::formule Relation des constantes conjuguées
Pour un couple $HA / A^-$ :

$$
\boxed{K_a \times K_b = K_w = 1{,}0 \times 10^{-14}}\ (25\ ^\circ C)
$$

$$
\boxed{pK_a + pK_b = 14}
$$

Exemple : $pK_a(CH_3COOH) = 4{,}75$ ⇒ $pK_b(CH_3COO^-) = 9{,}25$.
:::

:::formule Valeurs de référence
| Couple | $K_a$ | $pK_a$ |
| --- | --- | --- |
| $HCl / Cl^-$ | $\sim 10^{6}$ | −6 (fort) |
| $H_3PO_4 / H_2PO_4^-$ | $7{,}5 \times 10^{-3}$ | 2,1 |
| $HF / F^-$ | $6{,}3 \times 10^{-4}$ | 3,2 |
| $CH_3COOH / CH_3COO^-$ | $1{,}8 \times 10^{-5}$ | 4,75 |
| $H_2CO_3 / HCO_3^-$ | $4{,}3 \times 10^{-7}$ | 6,4 |
| $NH_4^+ / NH_3$ | $5{,}6 \times 10^{-10}$ | 9,2 |
| $HCO_3^- / CO_3^{2-}$ | $5{,}6 \times 10^{-11}$ | 10,3 |
| $H_2O / OH^-$ | $10^{-14}$ | 14 |
:::

## pH des espèces faibles

:::formule Acide faible
$$
\boxed{[H^+] = \sqrt{K_a\,C_0}} \quad \text{si } K_a \ll C_0
$$

$$
pH = -\log[H^+]
$$

Condition de validité : $C_0/K_a \geq 100$ (degré d’ionisation $\alpha < 10\,\%$).
:::

:::formule Base faible
$$
\boxed{[OH^-] = \sqrt{K_b\,C_0}} \quad \text{si } K_b \ll C_0
$$

$$
pOH = -\log[OH^-]
\qquad
pH = 14 - pOH
$$
:::

:::remarque Exemples numériques
- $CH_3COOH$ 0,1 M : $[H^+] = \sqrt{1{,}8 \times 10^{-6}} = 1{,}3 \times 10^{-3}$ → $pH = 2{,}9$ (un acide fort donnerait 1).
- $NH_3$ 0,1 M ($K_b = 1{,}8 \times 10^{-5}$) : $[OH^-] = 1{,}3 \times 10^{-3}$ → $pOH = 2{,}9$ → $pH = 11{,}1$.
- $CH_3COONa$ 0,1 M : $CH_3COO^-$ est une base faible, $K_b = 10^{-14}/(1{,}8 \times 10^{-5}) = 5{,}6 \times 10^{-10}$ → $[OH^-] = 7{,}5 \times 10^{-6}$ → $pOH = 5{,}1$ → $pH = 8{,}9$.
:::

## Classification et indicateurs

:::formule Grille des couples de dosage
| Dosage | $pH_{\text{éq}}$ | Indicateur adapté |
| --- | --- | --- |
| acide fort / base forte | 7 | bleu de bromothymol |
| acide fort / base faible | $< 7$ | rouge de méthyle |
| acide faible / base forte | $> 7$ | phénolphtaléine |
:::

:::remarque Force des bases
| Base | $K_b$ | $pK_b$ | Remarque |
| --- | --- | --- | --- |
| $OH^-$ (NaOH) | $\gg 1$ | < 0 | base forte |
| $NH_3$ | $1{,}8 \times 10^{-5}$ | 4,75 | base faible |
| $CH_3COO^-$ | $5{,}6 \times 10^{-10}$ | 9,25 | base très faible |
| $Cl^-$ | négligeable | — | indifférente (conjuguée d’un acide fort) |

Un sel de carbonate ($Na_2CO_3$) est basique : $CO_3^{2-}$, base conjuguée de $HCO_3^-$ ($pK_a = 10{,}3$), réagit avec l’eau ($K_b = 10^{-14}/10^{-10{,}3} \approx 2 \times 10^{-4}$).
:::
