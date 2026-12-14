## Dosage acide faible / base forte

:::formule Réaction
$$
\boxed{HA + OH^- \rightarrow A^- + H_2O}
$$

Réaction **totale** (base forte). Produit : sel $NaA$, base conjuguée de l’acide faible.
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
| $V = 0$ | pH de l’acide faible seul ($\sqrt{K_aC_a}$) |
| $0 < V < V^{eq}$ | plateau autour de $pK_a$ (tampon) |
| $V = V^{eq}/2$ | $pH = pK_a$ |
| $V = V^{eq}$ | saut (verticale), pH > 7 |
| $V > V^{eq}$ | plateau vers pH de la base |

La verticale (donc $V^{eq}$) est **décalée vers des pH plus bas** par rapport au cas fort/fort, et le plateau tampon remplace la progression initiale.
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
A^- + H^+ \rightarrow HA \quad (\text{absorbe l’acide ajouté})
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
| Capacité tampon | proportionnelle aux quantités $HA$ et $A^-$ (mmol) |
| Saturation | épuisement de l’une des espèces → dérive du pH |
| Condition | acide **faible** + conjuguée (pas d’acide fort !) |
:::

:::formule Tampons naturels
| Système | Couple | pH cible |
| --- | --- | --- |
| Sang | $H_2CO_3 / HCO_3^-$ ; $H_2PO_4^- / HPO_4^{2-}$ | 7,4 ± 0,05 |
| Eau de mer | $HCO_3^- / CO_3^{2-}$ | ≈ 8,1 |
| Estomac (après antiacide) | $HCO_3^- / H_2CO_3$ | ≈ 7 |
| Sols | sels de carbone / matière organique | 6 – 7 |
:::

:::remarque Exemple de capacité tampon
Un mélange de 0,1 mol de $CH_3COOH$ et 0,1 mol de $CH_3COONa$ dans 1 L : $pH = 4{,}75$. Il absorbera **0,1 mol** de base forte (→ tout le $HA$ neutralisé) ou 0,1 mol d’acide fort (→ tout l’$A^-$ protoné) avant de voir son pH dériver fortement : c’est sa capacité tampon.
:::
