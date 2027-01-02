## Structure et nomenclature

:::formule Familles d’amines
| Type | Formule | Exemple |
| --- | --- | --- |
| Primaire 1° | $R-NH_2$ | $CH_3NH_2$ méthylamine |
| Secondaire 2° | $R_2NH$ | $(CH_3)_2NH$ diméthylamine |
| Tertiaire 3° | $R_3N$ | $(CH_3)_3N$ triméthylamine |
| Aromatique | $Ar-NH_2$ | $C_6H_5NH_2$ aniline (phénylamine) |
:::

:::formule Règles de nommage
- Noms usuels : groupes alkyle + **amine** : éthylamine, phénylamine, diméthylamine.
- Noms systématiques : alcane avec le suffixe **-amine** : méthan**amine**, **propan-2-amine** ; groupes portés par l’azote précédés de $N$- : $N$-méthyléthanamine.
- Position obligatoire si la chaîne a plus de 2 carbones.
:::

## Ionisation dans l’eau

:::formule Équation et constante
$$
\boxed{RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-}
$$

$$
K_b = \frac{[RNH_3^+][OH^-]}{[RNH_2]}
\qquad
pK_b = -\log K_b
$$

| Grandeur | Unité / signification |
| --- | --- |
| $K_b$ | constante d’équilibre, sans unité |
| $pK_a(RNH_3^+/RNH_2)$ | $= 14 - pK_b$ à 25 °C |
| $pK_b$ | plus petit = base plus forte |
| $[OH^-]$ | mol·L$^{-1}$ |
:::

:::formule Calcul du pH (méthode)
Pour une base faible de concentration $C_0$ ($K_b \ll C_0$) :
$$
[OH^-] = \sqrt{K_b\,C_0}
$$
$$
pOH = -\log[OH^-],
\qquad
\boxed{pH = 14 - pOH}
$$

À 25 °C : $pH + pOH = 14$.
:::

:::exemple Application
Méthylamine à $C_0 = 0{,}1$ mol·L$^{-1}$, $K_b = 4 \times 10^{-4}$ :
$$
[OH^-] = \sqrt{4 \times 10^{-4} \times 0{,}1} = \sqrt{4 \times 10^{-5}} = 6{,}3 \times 10^{-3}\ \text{mol·L}^{-1}
$$
$$
pOH = 2{,}2 \Rightarrow pH = 11{,}8
$$

La solution est nettement basique.
:::

:::remarque Comparaison des forces basiques
| Composé | $K_b$ (approx.) | $pK_b$ | Remarque |
| --- | --- | --- | --- |
| méthylamine | $4 \times 10^{-4}$ | 3,4 | aliphatique |
| triméthylamine | $6 \times 10^{-5}$ | 4,2 | aliphatique |
| ammoniac | $1{,}6 \times 10^{-5}$ | 4,8 | référence |
| aniline | $4 \times 10^{-10}$ | 9,4 | doublet délocalisé dans le cycle |

Les groupes alkyle enrichissent l’azote en électrons : les amines aliphatiques sont plus basiques que l’ammoniac.
:::

## Réactions acido-basiques

:::formule Avec les acides (neutralisation)
$$
\boxed{RNH_2 + HCl \rightarrow RNH_3^+Cl^-}
$$
$$
(CH_3)_3N + H_2SO_4 \rightarrow [(CH_3)_3NH]^+HSO_4^-
$$

Le sel d’ammonium est **ionique**, soluble dans l’eau : c’est la forme utilisée dans les médicaments pour améliorer la solubilité.
:::

:::formule Titrage d’une amine par un acide fort
Au point d’équivalence, l’amine est entièrement convertie en sel d’ammonium $RNH_3^+$, acide faible :

$$
pH = \frac{1}{2}\left(pK_a(RNH_3^+) - \log C_{\text{sel}}\right)
\qquad
pK_a(RNH_3^+) = 14 - pK_b(RNH_2)
$$

Le milieu est **acide** (sel d’acide fort et de base faible) : l’indicateur adapté est le **rouge de méthyle** ou l’hélianthine (zones de virage 4,2 – 6,2 et 3,1 – 4,4).
:::

:::formule Réactions marquantes
| Amine | Réaction | Observabilité |
| --- | --- | --- |
| Aliphatique + $H_2SO_4$ | sel d’ammonium | dissolution |
| Aniline + $HBr$ (excès) | $C_6H_5NH_3^+Br^-$ | sel |
| Aniline + $NaNO_2/HCl$, 0–5 °C | diazonium $[C_6H_5N_2]^+Cl^-$ | colorants azoïques |
| Aniline + $Br_2$ eau | 2,4,6-tribromaniline | précipité blanc (test) |
:::

## Propriétés physiques

:::formule Points d’ébullition et solubilité
| Composé | $T_b$ (°C) | Solubilité |
| --- | --- | --- |
| méthylamine ($CH_3NH_2$) | −6 | gazeux, très soluble |
| éthylamine | 17 | gazeux, soluble |
| aniline | 184 | faiblement soluble |

Les amines simples forment des **liaisons hydrogène** entre elles (et avec l’eau) : ébullitions élevées par rapport aux alcanes, mais inférieures à celles des alcools (l’azote est moins électronégatif que l’oxygène).
:::

:::formule Caractère nucléophile
$$
RNH_2 + R'X \rightarrow RR'NH_2^+ + X^- \quad (\text{alkylation : amine de classe supérieure, puis } R_4N^+)
$$
$$
R'COCl + 2\,RNH_2 \rightarrow R'CONHR + RNH_3^+ + Cl^- \quad (\text{amide})
$$
:::

:::remarque Odeurs et usages
Petites amines : odeur d’ammoniac ; triméthylamine : poisson ; cadavérine et putrescine (diamines) : décomposition. Usages : aniline (colorants), médicaments (sels solubles), amines biologiques (neurotransmetteurs).
:::
