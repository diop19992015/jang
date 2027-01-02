---
titre: C9. Acides α-aminés (éléments de stéréochimie)
accroche: Carbone asymétrique et chiralité · Amphion · Liaison peptidique
series: S1, S2, S3, S4, S5, STIDD
ordre: 34
duree: 50
demo: false
statut: publie
objectifs:
  - Carbone asymétrique et chiralité
  - Amphion
  - Liaison peptidique
partie: Acides α-aminés
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre relie les **acides aminés**, les **protéines** et la **stéréochimie**. Les questions portent le plus souvent sur trois points : reconnaître un **carbone asymétrique** et définir la chiralité, expliquer le caractère **amphotère** des acides α-aminés (forme zwitterion) et écrire la formation de la **liaison peptidique**. On y voit aussi pourquoi les protéines sont des polyamides naturels, formés par une réaction de condensation.

:::

## Acides α-aminés

:::definition Acide α-aminé
Un **acide α-aminé** est une molécule portant, sur le même carbone (le carbone α), un groupe **amino** $-NH_2$ et un groupe **carboxyle** $-COOH$ :

$$
\boxed{\begin{matrix} \text{COOH} \\ | \\ H_2N-CH-R \end{matrix}}
$$

$R$ (chaîne latérale) différencie la vingtaine d’acides aminés des protéines. Exemples :
- $R = H$ : **glycine** (le seul sans carbone asymétrique) ;
- $R = CH_3$ : **alanine** ;
- $R = CH_2OH$ : **sérine** ;
- $R = C_6H_5CH_2$ : **phénylalanine**.
:::

:::formule Formules semi-développées
Glycine : $H_2N-CH_2-COOH$
Alanine : $H_2N-CH(CH_3)-COOH$

Les deux fonctions sont réunies sur une **seule molécule** : un acide aminé est à la fois acide (fonction $-COOH$) et base (fonction $-NH_2$) — c’est le point clé du chapitre.
:::

:::erreur Les erreurs qui coûtent des points
1. Placer l’amine et le carboxyle sur des carbones différents (ce ne serait pas un acide **α**-aminé).
2. Oublier la chaîne latérale $R$ : elle différencie les acides aminés.
3. Confondre acide aminé et amine : la fonction acide coexiste ici.
:::

## Carbone asymétrique et chiralité

:::definition Carbone asymétrique
Un atome de carbone est **asymétrique** lorsqu’il est **tétraédrique** et lié à **quatre atomes ou groupes d’atomes tous différents**. On le repère souvent par un astérisque : $C^*$.

$$
\text{Exemple alanine : } \alpha\text{-C lié à } -H,\ -NH_2,\ -COOH,\ -CH_3 \ (\text{4 groupes distincts})
$$
:::

:::definition Chiralité et énantiomères
Une molécule **chirale** n’est **pas superposable** à son image dans un miroir plan. La molécule et son image sont deux **énantiomères** ; pour les acides α-aminés, on les nomme $D$ et $L$ (représentation de Fischer).

$$
\boxed{\text{Un seul carbone asymétrique} \Rightarrow \text{molécule chirale} \Rightarrow 2 \text{ énantiomères}}
$$

- Deux énantiomères ont les mêmes propriétés physiques et chimiques usuelles, sauf leur action sur la **lumière polarisée** : chacun est **optiquement actif** et fait tourner le plan de polarisation d’un même angle, mais en sens opposés (**dextrogyre** $(+)$ ou **lévogyre** $(-)$).
- Un mélange équimolaire des deux énantiomères est un **mélange racémique** : il n’a pas d’activité optique.
- La glycine ($R = H$) est le **seul** acide aminé des protéines **achiral** : son carbone α porte deux hydrogènes.
:::

:::remarque Formes D et L
En représentation de Fischer (chaîne carbonée verticale, $-COOH$ en haut, $R$ en bas), l’acide aminé est de configuration **L** si le groupe $-NH_2$ est à **gauche**, **D** s’il est à droite.

Les acides aminés des protéines sont de configuration **L** (la glycine, achirale, mise à part) ; les sucres naturels sont majoritairement **D**. Une enzyme ne reconnaît en général qu’un seul énantiomère : la stéréochimie est décisive en pharmacologie, où un énantiomère peut être actif et l’autre inactif, voire toxique.

Attention : les lettres $D$ et $L$ désignent une **configuration** ; elles ne disent pas si la molécule est dextrogyre ou lévogyre, ce qui se mesure expérimentalement.
:::

:::methode Repérer un carbone asymétrique
1. Dessiner la molécule avec ses **quatre liaisons** du carbone.
2. Identifier les quatre substituants.
3. S’ils sont tous différents → carbone asymétrique (chiralité, énantiomères).
4. S’il y a deux fois le même groupe (ex. 2 H) → pas d’asymétrie.
:::

:::piege « Une molécule avec plusieurs carbones a toujours un centre asymétrique »
Non : seuls comptent les carbones à **quatre substituants distincts**. Il existe des molécules chirales sans carbone asymétrique (cas hors programme) ; en Terminale, on retient qu’une molécule possédant **un seul** carbone asymétrique est chirale.
:::

## Propriétés acido-basiques et forme zwitterion

:::formule Comportement amphotère
En solution aqueuse (et à l’état solide), l’acide α-aminé subit un **transfert de proton interne** : le groupe carboxyle cède son proton, que le groupe amino capte :

$$
\boxed{H_3N^+-CH(R)-COO^-}
$$

Cette forme dipolaire neutre (charges + et −) est appelée **zwitterion** (ou ion interne, ion dipolaire).
:::

:::formule Ionisation selon le pH
| Milieu | Forme dominante | Charge nette |
| --- | --- | --- |
| pH très acide | $H_3N^+-CH(R)-COOH$ | $+1$ |
| **pH isoélectrique** | $H_3N^+-CH(R)-COO^-$ (zwitterion) | $0$ |
| pH très basique | $H_2N-CH(R)-COO^-$ | $-1$ |

Le zwitterion appartient à deux couples acide/base :
- $H_3N^+-CH(R)-COOH \,/\, H_3N^+-CH(R)-COO^-$, de $pK_{a1} \approx 2$ ;
- $H_3N^+-CH(R)-COO^- \,/\, H_2N-CH(R)-COO^-$, de $pK_{a2} \approx 9$ à $10$.

Le **pH isoélectrique** $pH_i = \dfrac{pK_{a1} + pK_{a2}}{2}$ est le pH pour lequel la charge moyenne est nulle (le zwitterion est très largement majoritaire). C’est à ce pH que la solubilité de l’acide aminé dans l’eau est la plus faible. Pour l’alanine ($pK_{a1} = 2{,}3$, $pK_{a2} = 9{,}7$) : $pH_i = 6{,}0$.
:::

:::formule Réactions acido-basiques des deux fonctions
Écrites à partir du zwitterion, forme présente en solution :

$$
H_3N^+-CH(R)-COO^- + H_3O^+ \rightarrow H_3N^+-CH(R)-COOH + H_2O \quad (\text{le carboxylate capte un proton})
$$

$$
H_3N^+-CH(R)-COO^- + OH^- \rightarrow H_2N-CH(R)-COO^- + H_2O \quad (\text{l’ammonium cède un proton})
$$

Le zwitterion est donc **amphotère** (ampholyte) : il se comporte comme une base vis-à-vis d’un acide et comme un acide vis-à-vis d’une base.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $H_2N$ et $COOH$ chargés de la même façon : dans le zwitterion, l’amine est **protonée** ($NH_3^+$) et le carboxyle **déprotoné** ($COO^-$).
2. Dire que le zwitterion est un ion **chargé** globalement : il est **neutre** (charges compensées).
3. Oublier que la forme dépend du pH (amphotérisme).
:::

## Liaison peptidique et protéines

:::formule Réaction de condensation
Deux acides aminés s’unissent par formation d’une **liaison peptidique** : le carboxyle du premier réagit avec l’amine du deuxième, avec élimination d’une molécule d’eau.

$$
\boxed{H_2N-CH(R)-COOH + H_2N-CH(R')-COOH
\rightarrow H_2N-CH(R)-CONH-CH(R')-COOH + H_2O}
$$

Le groupe $-CO-NH-$ formé est la **fonction amide** : c’est le même type de réaction que la polycondensation qui donne les polyamides (comme le nylon).

En pratique, chauffer un mélange de deux acides aminés différents donne **quatre** dipeptides (par exemple Gly-Gly, Ala-Ala, Gly-Ala et Ala-Gly). Pour obtenir un seul dipeptide, on **bloque** les groupes qui ne doivent pas réagir et l’on **active** le groupe carboxyle qui doit réagir.
:::

:::formule Chaîne peptidique
| Notion | Définition |
| --- | --- |
| Dipeptide | 2 acides aminés liés par **1** liaison peptidique |
| Tripeptide | 3 acides aminés, 2 liaisons |
| Polypeptide | chaîne de nombreux acides aminés |
| Protéine | grand polypeptide (plus de 50 acides aminés environ), replié en 3D |

Exemple : la **glycylalanine** = glycine + alanine (liaison gly-ala) ; l’hydrolyse d’une protéine (acide fort ou base forte + $\Delta$, ou enzyme) **casse** les liaisons peptidiques et redonne les acides aminés — c’est le principe de la digestion.
:::

:::remarque Protéines et alimentation au Sénégal
- **Arachide** : protéine majeure (≈ 25 % de la graine) ; sa valeur biologique dépend de sa teneur en lysine et méthionine.
- **Mil, maïs, riz** : protéines végétales pauvres en lysine — d’où l’intérêt des **associations** céréales + légumineuses (niébé) pour une alimentation complète.
- **Poisson, viande, œufs** : protéines riches en acides aminés indispensables, importantes pour la croissance des enfants.
- Les protéines sont dénaturées à la cuisson (perte du repli 3D, liaisons peptidiques intactes) : la cuisson ne casse pas les liaisons peptidiques, elle modifie le repliement des chaînes.
:::

:::remarque Enzymes et denrées
Les enzymes sont des protéines qui accélèrent les réactions biochimiques (ce sont des catalyseurs biologiques, voir le chapitre de cinétique chimique). La papaye, le gingembre et la levure en contiennent ; leur activité dépend du pH et de la température — d’où le contrôle des conditions de stockage des aliments transformés localement.
:::

## Ce qu’il faut retenir

- Acide α-aminé : $-NH_2$ et $-COOH$ sur le carbone α ; chaîne $R$ variable (20 acides aminés).
- **Carbone asymétrique** : 4 substituants différents → chiralité → **énantiomères** $D/L$, activité optique ; mélange racémique inactif. Glycine : la seule achirale.
- Amphotérisme : en milieu neutre, forme **zwitterion** $H_3N^+-CH(R)-COO^-$ (neutre) ; formes chargées aux pH extrêmes ; pH isoélectrique $pH_i = \dfrac{pK_{a1} + pK_{a2}}{2}$.
- **Liaison peptidique** : condensation acide + amine → amide $-CO-NH-$ + $H_2O$ (réversible par hydrolyse).
- Dipeptide, polypeptide, protéine (plus de 50 acides aminés environ) ; hydrolyse = rupture des liaisons peptidiques, dénaturation = perte du repli 3D.
- Les protéines sont des **polyamides naturels** ; synthèse d’un dipeptide précis : blocage et activation de groupes.
- Applications : valeur biologique des protéines alimentaires (arachide, mil, niébé), enzymes, pharmacologie stéréochimique.
