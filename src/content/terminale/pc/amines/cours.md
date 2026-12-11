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
Les amines sont les **bases organiques** du programme : elles rallongent la chaîne des composés azotés (amines → amides) et permettent des questions transversales avec l’eau ionisée et les couples acido-basiques. Le BAC y pose trois choses : **classer et nommer** une amine, écrire son **équation d’ionisation dans l’eau** (basique, $OH^-$ produits), et expliquer sa réaction avec un acide (sel d’ammonium). L’exemple du méthylamine et de l’aniline suffit à couvrir 90 % des sujets.

:::

## Structure, nomenclature et classes

:::definition Amine
Une **amine** dérive de l’ammoniac $NH_3$ par remplacement d’un ou plusieurs hydrogènes par des groupements alkyle ($R$) ou aryle ($Ar$) :

$$
NH_3 \rightarrow RNH_2 \rightarrow R_2NH \rightarrow R_3N
$$

Le **groupe amine** est le $-NH_2$ (ou $=NH$, $\equiv N$) fixé sur une chaîne carbonée.
:::

:::formule Les trois classes d’amines
La classe compte le nombre de carbones liés à l’**azote** (et non à un carbone donné) :

| Classe | Structure | Exemple | Nomenclature |
| --- | --- | --- | --- |
| **Primaire** (1°) | $R-NH_2$ | méthylamine $CH_3NH_2$ | méthyl**amine** |
| **Secondaire** (2°) | $R_2NH$ | diméthylamine $(CH_3)_2NH$ | diméthyl**amine** |
| **Tertiaire** (3°) | $R_3N$ | triméthylamine $(CH_3)_3N$ | triméthyl**amine** |
:::

:::formule Nomenclature
Deux méthodes :
1. **Noms composés** : préfixe du groupement + **-amine** → éthylamine, phénylamine (aniline), diméthylamine.
2. **Noms IUPAC** : la chaîne principale prend le suffixe **-amine** → méthane**amine** ($CH_3NH_2$), **propane-2-amine** ($CH_3CH(NH_2)CH_3$).

Amine aromatique : $C_6H_5NH_2$ = **phénylamine** ou **aniline**, base faible.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre classe d’amine et classe d’alcool : pour l’amine, on compte les carbones liés à l’**azote**.
2. Écrire « amin-2-amine » : bien préciser la position quand la chaîne est longue (propane-2-amine).
3. Oublier que l’aniline (cycle benzénique) est une amine aromatique, moins basique que les amines aliphatiques.
:::

## Ionisation dans l’eau

:::formule Comportement basique
L’azote possède une **paire libre** qu’il peut donner à un proton : l’amine capte un $H^+$ de l’eau et libère des ions $OH^-$ :

$$
\boxed{RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-}
$$

La solution est donc **basique** : $pH > 7$, réaction au papier **litmus** (bleu).
:::

:::formule Constante de basicité
$$
K_b = \frac{[RNH_3^+][OH^-]}{[RNH_2]}
\qquad
pK_b = -\log K_b
$$

$K_b$ **grande** (ou $pK_b$ **petite**) = amine **forte** (baseline plus ionisée). Parallèle exact avec les acides : $K_a$ et $pK_a$.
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
| triméthylamine | 4,2 | basique (aliphatique) |
| aniline $C_6H_5NH_2$ | 9,4 | **faiblement basique** |

L’aniline est peu basique car la paire d’électrons de l’azote se **délocalise** dans le cycle benzénique : elle est moins disponible pour fixer un proton. Plus une amine est « riche » en électrons (alkyles), plus elle est basique.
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
3. Inverser $K_b$ et $K_a$ : une amine n’est pas un acide (sauf cas particulier non demandé).
:::

## Propriétés basiques et réactions

:::formule Réaction avec un acide
Comme toute base, l’amine réagit avec les acides pour donner un **sel d’ammonium** :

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
| Avec l’eau de brome | décoloration (aniline : amines aromatiques) | test |
| Diazotation (aniline, 0–5 °C) | $C_6H_5NH_2 \rightarrow$ diazonium | colorants azoïques |
:::

:::remarque Solubilité et odeurs
Les petites amines (méthylamine, éthylamine) sont **gazeuses à température ambiante**, très solubles dans l’eau et ont une odeur **ammoniacale nauséabonde**. La triméthylamine donne l’odeur caractéristique du poisson en décomposition ; la cadavérine et la putrescine (diamines) expliquent l’odeur des viandes avariées.
:::

:::remarque Au Sénégal
Les amines interviennent dans de nombreux **médicaments** (forme sels d’ammonium pour la solubilité) et dans la chimie des colorants textiles : l’aniline est la matière première des colorants azoïques qui teignent les tissus et les cuirs. La fabrication locale de savons et de produits d’hygiène manipule aussi des amines synthétiques. En biologie, les amines biologiques (adrénaline, sérotonine) régulent l’organisme : c’est tout l’intérêt de la pharmacologie.
:::

:::piege « Une amine est un acide faible »
Attention : le groupe $-NH_2$ d’une amine se comporte comme une **base** (il capte $H^+$). Seul le proton d’un sel d’ammonium $RNH_3^+$ peut être repris (réaction inverse). Ne pas confondre : amine = base ; sel d’ammonium = acide faible conjugué.
:::

## Ce qu’il faut retenir

- Amine = dérivé de $NH_3$ ; classe 1°, 2°, 3° selon le nombre de carbones liés à l’azote.
- Nomenclature : groupement + **-amine** (méthylamine) ou suffixe **-amine** (propane-2-amine) ; aniline = phénylamine.
- Ionisation : $RNH_2 + H_2O \rightleftharpoons RNH_3^+ + OH^-$ → solution **basique** ($pH > 7$).
- Constante : $K_b$ ; $pK_b$ petit = base forte ; l’aniline est faiblement basique (délocalisation).
- Avec un acide : sel d’ammonium $RNH_3^+X^-$ (réaction acido-basique classique).
- Odeurs caractéristiques : ammoniac (petites amines), poisson (triméthylamine).
- Calcul de pH : $[OH^-] \approx \sqrt{K_bC_0}$, puis $pH = 14 + \log[OH^-]$.
