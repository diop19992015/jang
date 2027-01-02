## Dosage acide faible / base forte

:::formule Réaction
$$
\boxed{HA + OH^- \rightarrow A^- + H_2O}
$$

Réaction **totale** ($K = K_a/K_e = 10^{14 - pK_a}$). Produit : $A^-$, base conjuguée de l’acide faible.
:::

:::formule Les trois temps du dosage
| Moment | Espèces | Formule du pH |
| --- | --- | --- |
| $V < V^{eq}$ | $HA + A^-$ (tampon) | $pH = pK_a + \log\dfrac{n_{A^-}}{n_{HA}}$ |
| $V = V^{eq}$ | $A^-$ seul | $[OH^-] = \sqrt{K_bC_{A^-}}$, $pH = 14 + \log[OH^-]$ |
| $V > V^{eq}$ | $OH^-$ excès + $A^-$ | $[OH^-] = \dfrac{n_{\text{excès}}}{V_{tot}}$ |

$$
K_b(A^-) = \frac{K_w}{K_a(HA)} \qquad pK_a + pK_b = 14
$$
:::

:::formule Point d’équivalence (général)
$$
n(HA) = n(OH^-) \Leftrightarrow C_aV_a = C_bV_b
$$

$$
C_{A^-} = \frac{C_aV_a}{V_a + V_b} \quad (\text{dilution !})
$$

$$
\boxed{pH_{\text{éq}} > 7} \quad (\text{sel basique, hydrolyse})
$$
:::

:::remarque Exemple chiffré
Éthanoïque 0,1 M (25 mL) titré par $NaOH$ 0,1 M :
- $V^{eq} = 25$ mL, $C_{A^-} = 0{,}05$ M ;
- $K_b = 10^{-14}/(1{,}8 \times 10^{-5}) = 5{,}6 \times 10^{-10}$ ;
- $[OH^-] = \sqrt{5{,}6 \times 10^{-10} \times 0{,}05} = 5{,}3 \times 10^{-6}$ mol·L$^{-1}$ ;
- $pOH = 5{,}3$ → $pH = 8{,}7$ → indicateur : **phénolphtaléine**.
:::

## Demi-équivalence et Henderson

:::formule Relation d’Henderson-Hasselbalch
$$
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]}}
\qquad
\left(= pK_a + \log\frac{n_{A^-}}{n_{HA}}\right)
$$
:::

:::formule Cas particulier de la demi-équivalence
$$
V = \frac{V^{eq}}{2}
\Rightarrow n_{A^-} = n_{HA}
\Rightarrow \boxed{pH = pK_a}
$$

Méthode expérimentale : lire $pH$ à la moitié du volume équivalent sur la courbe de dosage → $pK_a$ de l’acide titré.
:::

:::formule Lecture de la courbe
| Zone de la courbe | pH |
| --- | --- |
| $V = 0$ | pH de l’acide faible seul : $\frac{1}{2}(pK_a - \log C_a)$ |
| $0 < V < V^{eq}$ | variation lente autour de $pK_a$ (zone tampon) |
| $V = V^{eq}/2$ | $pH = pK_a$ (point d’inflexion) |
| $V = V^{eq}$ | saut de pH, $pH_{\text{éq}} > 7$ |
| $V > V^{eq}$ | le pH tend vers celui de la soude |

Par rapport au dosage d’un acide fort de même concentration, le volume équivalent est le même, mais le début de courbe est plus haut, le saut de pH est moins ample et le point d’équivalence est déplacé vers les pH basiques (8,7 au lieu de 7).
:::

## Base faible / acide fort

:::formule Dosage de l’ammoniac par l’acide chlorhydrique
$$
NH_3 + H_3O^+ \rightarrow NH_4^+ + H_2O \qquad K = 10^{pK_a} = 10^{9{,}2}
$$

| Moment | pH |
| --- | --- |
| $V = 0$ | $\frac{1}{2}(14 + pK_a + \log C_b)$ |
| $V = V^{eq}/2$ | $pH = pK_a = 9{,}2$ |
| $V = V^{eq}$ | $\frac{1}{2}(pK_a - \log C)$, **< 7** |

Indicateur : rouge de méthyle (4,2 – 6,2).
:::

## Solutions tampons

:::formule Composition et fonctionnement
$$
\text{Tampon} = HA\ (\text{acide faible}) + A^-\ (\text{base conjuguée, ex. sel } NaA)
$$

$$
HA + OH^- \rightarrow A^- + H_2O \quad (\text{absorbe la base ajoutée})
$$
$$
A^- + H_3O^+ \rightarrow HA + H_2O \quad (\text{absorbe l’acide ajouté})
$$

$$
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]}}
\qquad
\boxed{pH \approx pK_a \ \text{si } [A^-] = [HA]}
$$
:::

:::formule Propriétés
| Propriété | Valeur |
| --- | --- |
| Zone d’efficacité | $pH \in [pK_a - 1\ ;\ pK_a + 1]$ |
| Pouvoir tampon | d’autant plus grand que $[HA]$ et $[A^-]$ sont élevées |
| Dilution modérée | pH inchangé (le rapport $[A^-]/[HA]$ est conservé) |
| Limite | épuisement de l’une des espèces → forte variation du pH |
| Condition | acide **faible** + conjuguée (pas d’acide fort !) |
:::

:::formule Tampons naturels
| Système | Couple | pH cible |
| --- | --- | --- |
| Sang | $H_2CO_3 / HCO_3^-$ ; $H_2PO_4^- / HPO_4^{2-}$ | 7,4 ± 0,05 |
| Eau de mer | $HCO_3^- / CO_3^{2-}$ | ≈ 8,1 |
| Sols | carbonates, argiles, humus | variable (souvent 5 – 8) |
:::

:::remarque Exemple de capacité tampon
Un mélange de 0,10 mol de $CH_3COOH$ et 0,10 mol de $CH_3COONa$ dans 1 L a un pH de 4,75. Après ajout de 0,010 mol de soude : $pH = 4{,}75 + \log(0{,}11/0{,}09) = 4{,}84$. La même quantité de soude dans 1 L d’eau pure ferait passer le pH de 7 à 12. Le pH ne variera fortement que lorsque l’une des deux espèces (0,10 mol chacune) sera presque épuisée.
:::
