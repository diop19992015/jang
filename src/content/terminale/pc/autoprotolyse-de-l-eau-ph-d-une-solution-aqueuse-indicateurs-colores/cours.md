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
Ce chapitre est le **socle de tout le programme acido-basique** : le BAC n’y pose pas seulement la définition du pH, il exige la maîtrise du **produit ionique $K_w$**, les conversions $[H^+] \leftrightarrow pH \leftrightarrow pOH$, l’interprétation d’une **échelle de pH** et le choix d’un **indicateur coloré** adapté à un dosage. Chaque année, une question exploite $[H^+][OH^-] = 10^{-14}$ ou le virage d’un indicateur : les points sont faciles… à condition de ne pas confondre échelle linéaire et logarithmique.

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

| Milieu | $[H^+]$ | $[OH^-]$ | Relation |
| --- | --- | --- | --- |
| Neutre (25 °C) | $10^{-7}$ | $10^{-7}$ | $[H^+] = [OH^-]$ |
| Acide | $> 10^{-7}$ | $< 10^{-7}$ | $[H^+] > [OH^-]$ |
| Basique | $< 10^{-7}$ | $> 10^{-7}$ | $[H^+] < [OH^-]$ |

$K_w$ ne contient pas l’eau (solide purifiante) et **ne dépend que de la température** (elle augmente quand $T$ augmente).
:::

:::remarque Conséquence capitale
**Connaître $[H^+]$ suffit à tout savoir** : $[OH^-] = K_w/[H^+]$. Dans une solution aqueuse, il n’y a **jamais** que des $H^+$ ou que des $OH^-$ : les deux coexistent toujours, dans un rapport fixé par $K_w$.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $K_w = [H^+][OH^-][H_2O]$ : l’eau est un solide, elle n’entre pas dans l’expression.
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
:::

:::formule Échelle de pH
| pH | Nature | Exemples |
| --- | --- | --- |
| 0 – 1 | acide **fort** | $HCl$ concentré, jus de citron |
| 2 – 3 | acide faible | vinaigre, cola, pluie acide |
| 4 – 6 | acide | café, lait, eau minérale |
| **7** | **neutre** (25 °C) | eau pure |
| 8 – 9 | basique faible | savon, bicarbonate, sang (7,4) |
| 10 – 11 | basique | ammoniaque, lessive |
| 12 – 14 | basique **forte** | soude concentrée |

Un **pH** de 4 est cent fois plus acide qu’un pH de 6 : l’échelle est **logarithmique** (un point = un facteur 10).
:::

:::exemple Trois conversions types
1. Solution à $[H^+] = 10^{-3}$ mol·L$^{-1}$ → $pH = 3$.
2. Solution à $pH = 11{,}5$ → $pOH = 2{,}5$ → $[OH^-] = 10^{-2{,}5} = 3{,}2 \times 10^{-3}$ mol·L$^{-1}$.
3. Solution à $[OH^-] = 10^{-2}$ → $[H^+] = 10^{-14}/10^{-2} = 10^{-12}$ → $pH = 12$.
:::

:::methode Calculer un pH sans erreur
1. Identifier la grandeur donnée ($[H^+]$, $[OH^-]$, pH ou pOH).
2. Si c’est $[OH^-]$, passer par $[H^+] = K_w/[OH^-]$ **ou** par $pOH$ puis $pH = 14 - pOH$.
3. Calculer $pH = -\log[H^+]$ : la partie entière vaut l’**exposant de 10** (avec signe), la décimale se lit sur la calculatrice ($\log 2 = 0{,}3$).
4. Vérification : $pH \in [0; 14]$ et la cohérence acide ($pH < 7$) / basique ($pH > 7$).
:::

:::piege « pH = 7 est toujours neutre »
Neutre signifie $[H^+] = [OH^-]$. Cela correspond à pH 7 **à 25 °C seulement**. À 50 °C, $K_w \approx 5{,}5 \times 10^{-14}$ : la neutralité est à pH ≈ 6,6. Aux températures du BAC, on retient 25 °C, mais l’objection montre qu’on a compris la notion.
:::

## Mesure du pH

:::formule Les deux méthodes
| Méthode | Principe | Précision |
| --- | --- | --- |
| **papier indicateur** | coloration comparée à une échelle | ± 0,5 unité |
| **pH-mètre** | électrode de verre (potentiel proportionnel au pH) | ± 0,01 unité |

Protocole du papier : déposer une goutte sur un papier universel, comparer la teinte obtenue à la **carte colorée** dans les 30 secondes (le temps de réaction compte).
:::

:::remarque Mesures du quotidien
- Sang humain : $pH \approx 7{,}4$ (légèrement basique) — toute dérive au-delà de ±0,05 met la vie en danger : c’est le rôle des **solutions tampons** du sang (voir chapitre C8).
- Eau potable au Sénégal : $pH$ réglementaire entre 6,5 et 9,0 — c’est l’objet des analyses de la production d’eau minérale (SONEES) et des réseaux.
- Sols agricoles : $pH$ 6 à 7 optimal pour l’absorption des éléments minéraux ; les sols sableux de la Casamance tendent vers l’acidité.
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

**Zone de virage** : intervalle de pH sur lequel la couleur change (en général $\pm 1$ unité autour du pH de virage) :

$$
\text{virage possible si } pH \in [pH_v - 1\ ;\ pH_v + 1]
$$
:::

:::formule Indicateurs à connaître
| Indicateur | Couleur acide | Couleur basique | pH de virage |
| --- | --- | --- | --- |
| Rouge de méthyle | **rouge** | jaune | 4,2 – 6,2 |
| Orange de méthyle (hélianthine) | rouge | **jaune** | 3,1 – 4,4 |
| Phénolphtaléine | **incolore** | **rose** | 8 – 10 |
| Bleu de bromothymol | jaune | **bleu** | 6,0 – 7,6 |
| Tournesol | rouge | bleu | 5 – 8 |
| Curcumine | jaune | rouge | 7,4 – 8,6 |

Le **bleu de bromothymol** (zone 6 – 7,6) convient aux milieux proches de la neutralité ; la **phénolphtaléine** aux dosages en milieu basique ; le **rouge de méthyle** et l’hélianthine aux dosages dont l’équivalence est acide.
:::

:::methode Choisir un indicateur
1. Repérer le pH auquel on veut voir le virage (souvent le pH du **point d’équivalence** du dosage).
2. Vérifier que le pH de virage de l’indicateur est **compris dans la zone de variation rapide** de la courbe de dosage.
3. Sinon, changer d’indicateur (exemple : dosage acide fort / base forte d’équivalence 7 → bleu de bromothymol ou tournesol ; acide faible / base forte d’équivalence basique → phénolphtaléine).
:::

:::erreur Les erreurs qui coûtent des points
1. Nommer l’indicateur sans dire **dans quel sens** il vire (rouge → jaune, incolore → rose).
2. Utiliser la phénolphtaléine pour un virage acide : elle est incolore en dessous de pH 8, elle ne « voit » rien.
3. Confondre **pH de virage** et **zone de virage** (un point vs un intervalle).
:::

:::remarque Au Sénégal
Les indicateurs naturels existent : le **jus de chou rouge** (rouge en acide, bleu en base), la **curcumine du curcuma** (jaune → rouge), l’extrait de **bougainvillier**. Ils illustrent l’acidité des sols et des eaux : on peut ainsi tester le pH de l’eau du robinet, de la pluie ou d’un sol de son quartier avec du papier indicateur — une expérience classique de TSS.
:::

## Ce qu’il faut retenir

- Autoprotolyse : $2H_2O \rightleftharpoons H_3O^+ + OH^-$.
- Produit ionique : $K_w = [H_3O^+][OH^-] = 10^{-14}$ à 25 °C — **indépendant des concentrations**.
- Neutre : $[H^+] = [OH^-] = 10^{-7}$ mol·L$^{-1}$ (pH 7 à 25 °C).
- $pH = -\log[H^+]$, $pOH = -\log[OH^-]$, $pH + pOH = 14$ ; $[H^+] = 10^{-pH}$.
- Une unité de pH = un facteur 10 en concentration.
- Papier indicateur (±0,5) vs pH-mètre (±0,01) ; toujours comparer à l’échelle colorée.
- Indicateur : couple HIn / In$^-$, couleur acide ≠ couleur basique, zone de virage $\pm 1$ unité.
- Choisir l’indicateur selon le pH du point d’équivalence : rouge de méthyle (acide), phénolphtaléine (basique), bleu de bromothymol (neutre).
