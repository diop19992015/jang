---
titre: C2. Amines
accroche: Nomenclature et trois classes · Ionisation dans l’eau · Propriétés basiques
series: S1, S2, S3, S4, S5, STIDD
ordre: 27
duree: 40
demo: false
statut: publie
objectifs:
  - Nomenclature et trois classes
  - Ionisation dans l’eau
  - Propriétés basiques
partie: Chimie organique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Les amines sont des **bases organiques** : elles relient la chimie organique aux couples acide-base. Il faut savoir **classer et nommer** une amine, écrire sa **réaction avec l’eau** (qui libère des ions $OH^-$), calculer le pH d’une solution, expliquer sa réaction avec un acide (ion ammonium) et connaître son caractère **nucléophile** (réactions avec les halogénoalcanes et les chlorures d’acyle).

:::

## Structure, nomenclature et classes

:::definition Amine
Une **amine** dérive de l’ammoniac $NH_3$ par remplacement d’un ou plusieurs hydrogènes par des groupements alkyle ($R$) ou aryle ($Ar$) :

$$
NH_3 \rightarrow RNH_2 \rightarrow R_2NH \rightarrow R_3N
$$

L’atome d’azote est lié à un, deux ou trois atomes de carbone : groupes $-NH_2$, $-NH-$ ou $-N<$. Il possède toujours un **doublet non liant**.
:::

:::formule Les trois classes d’amines
La classe compte le nombre de carbones liés à l’**azote** (et non à un carbone donné) :

| Classe | Structure | Exemple | Nomenclature |
| --- | --- | --- | --- |
| **Primaire** (1°) | $R-NH_2$ | $CH_3NH_2$ | méthylamine ou méthanamine |
| **Secondaire** (2°) | $R_2NH$ | $(CH_3)_2NH$ | diméthylamine ou $N$-méthylméthanamine |
| **Tertiaire** (3°) | $R_3N$ | $(CH_3)_3N$ | triméthylamine ou $N,N$-diméthylméthanamine |

Formule générale d’une monoamine saturée non cyclique : $C_nH_{2n+3}N$.
:::

:::formule Nomenclature
Deux méthodes :
1. **Noms usuels** : noms des groupes alkyle liés à l’azote + **amine** → éthylamine, diméthylamine, éthylméthylamine.
2. **Noms systématiques** : on remplace le « e » final de l’alcane de la chaîne principale par **-amine**, avec l’indice de position → éthan**amine** ($CH_3CH_2NH_2$), **propan-2-amine** ($CH_3CH(NH_2)CH_3$). Les autres groupes portés par l’azote sont précédés de **$N$-** : $CH_3CH_2NHCH_3$ = $N$-méthyléthanamine.

Amine aromatique : $C_6H_5NH_2$ = **phénylamine** ou **aniline**, base faible.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre classe d’amine et classe d’alcool : pour l’amine, on compte les carbones liés à l’**azote**.
2. Oublier l’indice de position (propan-2-amine) ou le préfixe $N$- pour un groupe porté par l’azote ($N$-méthyléthanamine).
3. Oublier que l’aniline (cycle benzénique) est une amine aromatique, moins basique que les amines aliphatiques.
:::

## Ionisation dans l’eau

:::formule Comportement basique
L’azote possède une **paire libre** qu’il peut donner à un proton : l’amine capte un $H^+$ de l’eau et libère des ions $OH^-$ :

$$
\boxed{RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-}
$$

La solution est donc **basique** : $pH > 7$ (le papier pH l’indique, la phénolphtaléine rosit).

L’amine et l’ion alkylammonium forment un **couple acide/base** : $RNH_3^+ / RNH_2$. Pour les amines aliphatiques, $pK_a \approx 10$ à $11$ (ammoniac : $pK_a(NH_4^+/NH_3) = 9{,}2$) ; pour l’aniline, $pK_a(C_6H_5NH_3^+/C_6H_5NH_2) = 4{,}6$.
:::

:::formule Constante de basicité
$$
K_b = \frac{[RNH_3^+][OH^-]}{[RNH_2]}
\qquad
pK_b = -\log K_b
$$

$K_b$ **grande** (ou $pK_b$ **petite**) = base **plus forte**. À 25 °C, $K_a \times K_b = 10^{-14}$, soit $pK_a(RNH_3^+/RNH_2) + pK_b = 14$.
:::

:::exemple Ionisation de la méthylamine
$$
CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-
$$

Pour une solution à 0,1 mol·L$^{-1}$ de méthylamine, $K_b \approx 4 \times 10^{-4}$ : on en déduit $[OH^-] \approx 6 \times 10^{-3}$ mol·L$^{-1}$, $pOH = 2{,}2$ et $pH = 11{,}8$ — solution nettement basique.
:::

:::remarque Force des bases organiques
| Amine | $pK_b$ (env.) | Caractère |
| --- | --- | --- |
| diméthylamine | 3,3 | basique (aliphatique) |
| méthylamine | 3,4 | basique (aliphatique) |
| triméthylamine | 4,2 | basique (aliphatique) |
| ammoniac $NH_3$ | 4,8 | basique |
| aniline $C_6H_5NH_2$ | 9,4 | **très faiblement basique** |

Les amines aliphatiques sont des bases un peu plus fortes que l’ammoniac : les groupes alkyle enrichissent l’azote en électrons. (Dans l’eau, l’ordre entre amines primaires, secondaires et tertiaires n’est cependant pas régulier.) L’aniline est bien moins basique car le doublet de l’azote se **délocalise** dans le cycle benzénique : il est moins disponible pour fixer un proton.
:::

:::methode Calculer le pH d’une solution d’amine
1. Écrire l’équation d’ionisation et l’expression de $K_b$.
2. Poser $x = [OH^-] = [RNH_3^+]$, alors $[RNH_2]_{\text{éq}} \approx C_0 - x \approx C_0$ si $K_b \ll C_0$.
3. Résoudre $x^2/(C_0 - x) = K_b$, d’où $x \approx \sqrt{K_b C_0}$.
4. $pOH = -\log[OH^-]$, puis $pH = 14 - pOH$ (à 25 °C).
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire l’équation avec $H^+$ produits : une amine **capte** un proton, elle n’en libère pas.
2. Oublier $pH + pOH = 14$.
3. Confondre $K_b$ de l’amine et $K_a$ de son acide conjugué $RNH_3^+$ : ils sont liés par $K_a \times K_b = K_e$.
:::

## Propriétés basiques et réactions

:::formule Réaction avec un acide
Comme toute base, l’amine réagit avec les acides pour donner un **ion alkylammonium** (sel d’ammonium) :

$$
\boxed{RNH_2 + HCl \rightarrow RNH_3^+Cl^-}
$$

$$
(CH_3)_3N + HCl \rightarrow (CH_3)_3NH^+Cl^-
$$

Le sel est **ionique**, soluble dans l’eau : c’est la forme « protonée » que l’on retrouve dans les médicaments (forme plus soluble et biodisponible).
:::

:::formule Réactions caractéristiques
| Réaction | Équation type | Observabilité |
| --- | --- | --- |
| Ionisation dans l’eau | $RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-$ | $pH > 7$ |
| Avec un acide | $RNH_2 + HCl \rightarrow RNH_3^+Cl^-$ | sel soluble |
| Aniline + eau de brome | décoloration et précipité blanc | test de l’aniline |
| Diazotation (aniline, 0–5 °C) | $C_6H_5NH_2 \rightarrow$ diazonium | colorants azoïques |
:::

:::remarque Solubilité et odeurs
Les petites amines (méthylamine, éthylamine) sont **gazeuses à température ambiante**, très solubles dans l’eau et ont une odeur **ammoniacale nauséabonde**. La triméthylamine donne l’odeur caractéristique du poisson en décomposition ; la cadavérine et la putrescine (diamines) expliquent l’odeur des viandes avariées.
:::

:::formule Caractère nucléophile
Grâce au doublet non liant de l’azote, une amine est aussi un **nucléophile** : elle attaque les atomes de carbone pauvres en électrons.

- **Avec un halogénoalcane** (alkylation d’Hofmann) : l’amine passe à la classe supérieure.
$$
CH_3NH_2 + CH_3I \rightarrow (CH_3)_2NH_2^+ + I^- \quad (\text{puis } (CH_3)_2NH,\ (CH_3)_3N \text{ et } (CH_3)_4N^+)
$$
On aboutit à un **ion ammonium quaternaire** $R_4N^+$.
- **Avec un chlorure d’acyle** (amine primaire ou secondaire) : formation d’un **amide** $N$-substitué, réaction rapide et totale.
$$
CH_3COCl + 2\,CH_3NH_2 \rightarrow CH_3CONHCH_3 + CH_3NH_3^+ + Cl^-
$$
:::

:::remarque Usages
Les amines interviennent dans de nombreux **médicaments** (souvent sous forme d’ions ammonium, plus solubles) et dans la chimie des colorants : l’aniline est la matière première des colorants azoïques pour les tissus et les cuirs. Dans l’organisme, des amines comme l’adrénaline ou la sérotonine jouent le rôle d’hormones ou de neurotransmetteurs.
:::

:::piege « Une amine est un acide faible »
Attention : le groupe $-NH_2$ d’une amine se comporte comme une **base** (il capte $H^+$). Seul le proton d’un sel d’ammonium $RNH_3^+$ peut être repris (réaction inverse). Ne pas confondre : amine = base ; sel d’ammonium = acide faible conjugué.
:::

## Ce qu’il faut retenir

- Amine = dérivé de $NH_3$ ; classe 1°, 2°, 3° selon le nombre de carbones liés à l’azote.
- Nomenclature : groupes + **amine** (méthylamine) ou alcane + suffixe **-amine** (propan-2-amine, $N$-méthyléthanamine) ; aniline = phénylamine.
- Réaction avec l’eau : $RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-$ → solution **basique** ($pH > 7$) ; couple $RNH_3^+/RNH_2$.
- Constante : $K_b$ ; $pK_b$ petit = base plus forte ; $pK_a + pK_b = 14$ ; l’aniline est très faiblement basique (délocalisation).
- Avec un acide : ion ammonium $RNH_3^+$ (réaction acido-basique).
- Nucléophile : avec un halogénoalcane → amine de classe supérieure, puis ion ammonium quaternaire ; avec un chlorure d’acyle → amide.
- Odeurs caractéristiques : ammoniac (petites amines), poisson (triméthylamine).
- Calcul de pH : $[OH^-] \approx \sqrt{K_bC_0}$, puis $pH = 14 + \log[OH^-]$.
