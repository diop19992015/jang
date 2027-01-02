---
titre: C5. Autoprotolyse de l’eau – pH d’une solution aqueuse – Indicateurs colorés
accroche: Produit ionique de l’eau · Mesure du pH · Zone de virage d’un indicateur
series: S1, S2, S3, S4, S5, STIDD
ordre: 30
duree: 60
demo: false
statut: publie
objectifs:
  - Produit ionique de l’eau
  - Mesure du pH
  - Zone de virage d’un indicateur
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le **socle de la chimie acido-basique** : l’autoprotolyse de l’eau et son **produit ionique $K_e$**, la définition du pH, les conversions $[H_3O^+] \leftrightarrow pH \leftrightarrow pOH$, l’échelle de pH et les **indicateurs colorés**. Attention : l’échelle de pH est logarithmique, une unité de pH correspond à un facteur 10 sur la concentration.

:::

## L’eau ionisée

:::definition Autoprotolyse de l’eau
L’eau s’ionise spontanément (très faiblement) : une molécule donne son proton à une autre — c’est l’**autoprotolyse** (ou auto-ionisation) :

$$
\boxed{2\,H_2O \rightleftharpoons H_3O^+ + OH^-}
$$

- Les ions **oxonium** $H_3O^+$ (souvent notés $H^+$) caractérisent le caractère **acide**.
- Les ions **hydroxyde** $OH^-$ caractérisent le caractère **basique**.
:::

:::formule Produit ionique de l’eau
$$
\boxed{K_w = [H_3O^+][OH^-]}
$$

À 25 °C :
$$
\boxed{K_w = 1{,}0 \times 10^{-14}\ (\text{mol·L}^{-1})^2}
$$

Le produit ionique est noté $K_e$ ou $K_w$ ; on définit aussi $pK_e = -\log K_e = 14$ à 25 °C.

| Milieu | $[H^+]$ | $[OH^-]$ | Relation |
| --- | --- | --- | --- |
| Neutre (25 °C) | $10^{-7}$ | $10^{-7}$ | $[H^+] = [OH^-]$ |
| Acide | $> 10^{-7}$ | $< 10^{-7}$ | $[H^+] > [OH^-]$ |
| Basique | $< 10^{-7}$ | $> 10^{-7}$ | $[H^+] < [OH^-]$ |

L’eau, solvant, ne figure pas dans l’expression de $K_w$. Le produit ionique **ne dépend que de la température** (il augmente quand $T$ augmente).
:::

:::remarque Conséquence capitale
**Connaître $[H^+]$ suffit à tout savoir** : $[OH^-] = K_w/[H^+]$. Dans une solution aqueuse, il n’y a **jamais** que des $H^+$ ou que des $OH^-$ : les deux coexistent toujours, dans un rapport fixé par $K_w$.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $K_w = [H^+][OH^-][H_2O]$ : l’eau est le solvant, elle n’entre pas dans l’expression.
2. Croire qu’une solution acide ne contient **aucun** $OH^-$ (si : $10^{-12}$ mol·L$^{-1}$ à pH 2).
3. Oublier que $K_w$ change avec la température : à 50 °C, la neutralité n’est plus pH 7.
:::

## Le pH et l’échelle de pH

:::definition pH et pOH
$$
\boxed{pH = -\log[H^+]} \qquad \boxed{pOH = -\log[OH^-]}
$$

$$
\boxed{pH + pOH = 14} \quad (25\ ^\circ C)
$$

Relations utiles :
$$
[H^+] = 10^{-pH}
\qquad
[OH^-] = 10^{-pOH} = \frac{10^{-14}}{[H^+]}
$$

La définition $pH = -\log[H_3O^+]$ s’applique aux solutions aqueuses diluées ($[H_3O^+] \leq 10^{-1}$ mol·L$^{-1}$ environ). Un pH se donne en général avec une décimale.
:::

:::formule Échelle de pH
| pH | Nature | Exemples |
| --- | --- | --- |
| 0 – 2 | très acide | acide chlorhydrique à 0,1 mol·L$^{-1}$ (pH 1), suc gastrique, jus de citron (≈ 2) |
| 2 – 4 | acide | vinaigre, boissons gazeuses (≈ 2,5 – 3) |
| 4 – 7 | faiblement acide | pluie acide (4 – 5), café (≈ 5), lait (≈ 6,6) |
| **7** | **neutre** (25 °C) | eau pure |
| 7 – 10 | faiblement basique | sang (7,4), bicarbonate de sodium (≈ 8,3), eau savonneuse (9 – 10) |
| 10 – 12 | basique | ammoniaque, lessives |
| 12 – 14 | très basique | soude à 0,1 mol·L$^{-1}$ (pH 13) |

Une solution de pH 4 contient cent fois plus d’ions $H_3O^+$ qu’une solution de pH 6 : l’échelle est **logarithmique** (une unité = un facteur 10).

Attention : le pH mesure l’acidité d’une solution, pas la force d’un acide. Un acide faible concentré peut avoir un pH plus bas qu’un acide fort très dilué.
:::

:::exemple Trois conversions types
1. Solution à $[H^+] = 10^{-3}$ mol·L$^{-1}$ → $pH = 3$.
2. Solution à $pH = 11{,}5$ → $pOH = 2{,}5$ → $[OH^-] = 10^{-2{,}5} = 3{,}2 \times 10^{-3}$ mol·L$^{-1}$.
3. Solution à $[OH^-] = 10^{-2}$ → $[H^+] = 10^{-14}/10^{-2} = 10^{-12}$ → $pH = 12$.
:::

:::methode Calculer un pH sans erreur
1. Identifier la grandeur donnée ($[H^+]$, $[OH^-]$, pH ou pOH).
2. Si c’est $[OH^-]$, passer par $[H^+] = K_w/[OH^-]$ **ou** par $pOH$ puis $pH = 14 - pOH$.
3. Calculer $pH = -\log[H^+]$ : pour $[H^+] = a \times 10^{-n}$, $pH = n - \log a$ (exemple : $-\log(2 \times 10^{-4}) = 4 - 0{,}3 = 3{,}7$).
4. Vérification : $pH \in [0; 14]$ et la cohérence acide ($pH < 7$) / basique ($pH > 7$).
:::

:::piege « pH = 7 est toujours neutre »
Neutre signifie $[H^+] = [OH^-]$. Cela correspond à pH 7 **à 25 °C seulement**. À 50 °C, $K_w \approx 5{,}5 \times 10^{-14}$ : la neutralité est à pH ≈ 6,6. Sauf indication contraire, on travaille à 25 °C.
:::

## Mesure du pH

:::formule Les deux méthodes
| Méthode | Principe | Précision |
| --- | --- | --- |
| **papier indicateur** | coloration comparée à une échelle | ± 0,5 unité |
| **pH-mètre** | sonde (électrode de verre) dont la tension est une fonction affine du pH | ± 0,1 à ± 0,01 unité |

Protocole du papier : déposer une goutte de solution sur le papier (jamais le papier dans la solution), comparer la teinte obtenue à la **carte colorée**. Le pH-mètre doit être **étalonné** avec des solutions tampons avant la mesure.
:::

:::remarque Mesures du quotidien
- Sang humain : $pH$ compris entre 7,35 et 7,45 ; une variation de quelques dixièmes met la vie en danger. Des **solutions tampons** maintiennent ce pH.
- Eau de boisson : les normes recommandent généralement un pH compris entre 6,5 et 8,5.
- Sols agricoles : un pH de 6 à 7 est favorable à la plupart des cultures ; certains sols de mangrove, en Casamance notamment, sont très acides.
:::

## Indicateurs colorés

:::definition Indicateur
Un **indicateur acido-basique coloré** est un corps organique faiblement acide ou basique dont la forme acide et la forme basique ont des **couleurs différentes**. Il permet de visualiser le passage d’un milieu acide à un milieu basique.
:::

:::formule Couple de l’indicateur
$$
\text{HIn} \rightleftharpoons H^+ + \text{In}^-
\quad
\begin{cases} \text{HIn} & \text{forme acide (couleur A)} \\ \text{In}^- & \text{forme basique (couleur B)} \end{cases}
$$

Le couple $\text{HIn}/\text{In}^-$ a un $pK_a$ noté $pK_i$. Si $[\text{HIn}] > 10\,[\text{In}^-]$, on voit la couleur acide ; si $[\text{In}^-] > 10\,[\text{HIn}]$, la couleur basique ; entre les deux, une **teinte sensible** (mélange des deux couleurs).

**Zone de virage** : intervalle de pH sur lequel la couleur change, environ une unité de part et d’autre du $pK_i$ :

$$
\text{zone de virage} \approx [pK_i - 1\ ;\ pK_i + 1]
$$
:::

:::formule Indicateurs à connaître
| Indicateur | Couleur acide | Couleur basique | pH de virage |
| --- | --- | --- | --- |
| Rouge de méthyle | **rouge** | jaune | 4,2 – 6,2 |
| Orange de méthyle (hélianthine) | rouge | **jaune** | 3,1 – 4,4 |
| Phénolphtaléine | **incolore** | **rose** | 8,2 – 10 |
| Bleu de bromothymol | jaune | **bleu** | 6,0 – 7,6 |
| Tournesol | rouge | bleu | 5 – 8 |
| Curcumine | jaune | rouge | 7,4 – 8,6 |

Le **bleu de bromothymol** (zone 6 – 7,6) convient aux milieux proches de la neutralité ; la **phénolphtaléine** aux dosages en milieu basique ; le **rouge de méthyle** et l’hélianthine aux dosages dont l’équivalence est acide.
:::

:::methode Choisir un indicateur
1. Repérer le pH auquel on veut voir le virage (souvent le pH du **point d’équivalence** du dosage).
2. Vérifier que la **zone de virage** de l’indicateur est comprise dans la zone de variation rapide du pH (le saut) de la courbe de dosage, et contient si possible le pH d’équivalence.
3. Sinon, changer d’indicateur (exemple : dosage acide fort / base forte d’équivalence 7 → bleu de bromothymol ; acide faible / base forte d’équivalence basique → phénolphtaléine).
:::

:::erreur Les erreurs qui coûtent des points
1. Nommer l’indicateur sans dire **dans quel sens** il vire (rouge → jaune, incolore → rose).
2. Utiliser la phénolphtaléine pour un virage acide : elle est incolore en dessous de pH 8, elle ne « voit » rien.
3. Confondre **pH de virage** et **zone de virage** (un point vs un intervalle).
:::

:::remarque Indicateurs naturels
Il existe des indicateurs naturels : le **jus de chou rouge** (rouge en milieu acide, violet vers la neutralité, vert puis jaune en milieu basique), la **curcumine** du curcuma (jaune → rouge), l’extrait de fleurs de **bougainvillier** ou d’**hibiscus** (bissap). On peut ainsi comparer qualitativement l’acidité de l’eau du robinet, de la pluie ou d’une boisson.
:::

## Ce qu’il faut retenir

- Autoprotolyse : $2H_2O \rightleftharpoons H_3O^+ + OH^-$.
- Produit ionique : $K_w = [H_3O^+][OH^-] = 10^{-14}$ à 25 °C — **indépendant des concentrations**.
- Neutre : $[H^+] = [OH^-] = 10^{-7}$ mol·L$^{-1}$ (pH 7 à 25 °C).
- $pH = -\log[H^+]$, $pOH = -\log[OH^-]$, $pH + pOH = 14$ ; $[H^+] = 10^{-pH}$.
- Une unité de pH = un facteur 10 en concentration.
- Papier indicateur (±0,5) vs pH-mètre (±0,01) ; toujours comparer à l’échelle colorée.
- Indicateur : couple HIn / In$^-$, couleur acide ≠ couleur basique, zone de virage ≈ $pK_i \pm 1$.
- Choisir l’indicateur dont la zone de virage est dans le saut de pH : rouge de méthyle (équivalence acide), phénolphtaléine (basique), bleu de bromothymol (neutre).
