## Autoprotolyse de l’eau

:::formule Réaction et produit ionique
$$
2\,H_2O \rightleftharpoons H_3O^+ + OH^-
$$

$$
\boxed{K_w = [H_3O^+][OH^-] = 1{,}0 \times 10^{-14}\ (\text{mol·L}^{-1})^2} \quad (25\ ^\circ C)
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| $[H_3O^+]$, $[OH^-]$ | mol·L$^{-1}$ | concentration molaire |
| $K_w$ | (mol·L$^{-1}$)$^2$ | produit ionique |
:::

:::formule Conséquences pour les trois milieux
| Milieu | $[H^+]$ vs $[OH^-]$ | $[H^+]$ à 25 °C | pH |
| --- | --- | --- | --- |
| acide | $[H^+] > [OH^-]$ | $> 10^{-7}$ | $< 7$ |
| neutre | $[H^+] = [OH^-]$ | $10^{-7}$ | $7$ |
| basique | $[H^+] < [OH^-]$ | $< 10^{-7}$ | $> 7$ |

$[OH^-] = K_w / [H^+]$ : toute connaissance de l’une donne l’autre.
:::

:::remarque Température
$K_w$ augmente quand la température augmente (autoprotolyse endothermique) :
- 25 °C : $K_w = 1{,}0 \times 10^{-14}$ (neutralité à pH 7) ;
- 50 °C : $K_w \approx 5{,}5 \times 10^{-14}$ (neutralité à pH ≈ 6,6).
:::

## pH et pOH

:::formule Définitions
$$
\boxed{pH = -\log[H^+]} \qquad \boxed{pOH = -\log[OH^-]}
$$

$$
pH + pOH = 14 \quad (25\ ^\circ C)
$$
:::

:::formule Passages inverses
$$
[H^+] = 10^{-pH}\ \text{mol·L}^{-1}
\qquad
[OH^-] = 10^{-pOH}\ \text{mol·L}^{-1}
$$

$$
[OH^-] = \frac{K_w}{[H^+]} = \frac{10^{-14}}{[H^+]}
$$
:::

:::formule Échelle et logarithmes
| pH | $[H^+]$ (mol·L$^{-1}$) | Nature |
| --- | --- | --- |
| 1 | $10^{-1}$ | très acide |
| 3 | $10^{-3}$ | acide |
| 7 | $10^{-7}$ | neutre (25 °C) |
| 11 | $10^{-11}$ | basique |
| 14 | $10^{-14}$ | très basique |

- 1 unité de pH = facteur **10** en concentration.
- $-\log(2 \times 10^{-3}) = 3 - \log 2 = 2{,}7$ (car $\log 2 = 0{,}3$).
:::

:::remarque Valeurs repères à mémoriser
| Solution | pH |
| --- | --- |
| HCl 0,1 mol·L$^{-1}$ | 1 |
| CH$_3$COOH 0,1 mol·L$^{-1}$ | ≈ 2,9 |
| Eau de pluie | ≈ 5,6 |
| Eau pure (25 °C) | 7 |
| Sang | 7,4 |
| NaHCO$_3$ (eau) | ≈ 8,3 |
| NaOH 0,1 mol·L$^{-1}$ | 13 |
:::

## Mesure du pH

:::formule Méthodes de mesure
| Méthode | Principe | Précision |
| --- | --- | --- |
| Papier universel | coloration comparée à l’échelle | ± 0,5 unité |
| Papier au tournesol | rouge → bleu (virage ~7) | qualitative |
| pH-mètre (étalonné) | sonde dont la tension est une fonction affine du pH | ± 0,1 à ± 0,01 unité |

Protocole : goutte d’échantillon sur le papier, comparaison avec l’échelle de teintes.
:::

## Indicateurs colorés

:::formule Couple indicateur
$$
\boxed{\text{HIn} \rightleftharpoons H^+ + \text{In}^-}
$$

- **HIn** : forme acide → couleur A.
- **In$^-$** : forme basique → couleur B.
- **Zone de virage** : $[pK_i - 1\ ;\ pK_i + 1]$ environ ($pK_i$ : $pK_a$ du couple de l’indicateur).
:::

:::formule Tableau des indicateurs
| Indicateur | Couleur acide | Couleur basique | Zone de virage |
| --- | --- | --- | --- |
| Orange de méthyle (hélianthine) | rouge | jaune | 3,1 – 4,4 |
| Rouge de méthyle | rouge | jaune | 4,2 – 6,2 |
| Tournesol | rouge | bleu | 5 – 8 |
| Bleu de bromothymol | jaune | bleu | 6,0 – 7,6 |
| Phénolphtaléine | incolore | rose | 8,2 – 10 |
| Vert de bromocrésol | jaune | bleu | 3,8 – 5,4 |

Exemple : équivalence d’un dosage à pH 8,7 → **phénolphtaléine** (virage incolore → rose entre 8,2 et 10).
:::

:::remarque Indicateurs naturels
Jus de chou rouge (rouge en acide, vert puis jaune en milieu basique), curcumine (jaune → rouge, virage ≈ 7,4 – 8,6), bougainvillier, hibiscus : utilisables pour une estimation qualitative du pH.
:::

:::remarque Choix de l’indicateur pour un dosage
L’indicateur convient si sa **zone de virage** est comprise dans la portion **verticale** de la courbe de dosage :
- acide fort / base forte : équivalence pH 7 → bleu de bromothymol ;
- base faible / acide fort : équivalence acide (pH ≈ 5) → rouge de méthyle ;
- acide faible / base forte : équivalence basique (pH ≈ 9) → phénolphtaléine.
:::
