---
titre: C7. Acides et bases faibles – couples acide-base – constante d’acidité et classification des couples
accroche: Couple acide-base · Constante d’acidité Ka et pKa · Classification des couples
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 80
demo: false
statut: publie
objectifs:
  - Couple acide-base
  - Constante d’acidité Ka et pKa
  - Classification des couples
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le **cœur théorique** de la chimie acido-basique : la notion de **couple**, la constante $K_a$ et le $pK_a$, la classification des acides et des bases, les domaines de prédominance. On y apprend à définir ces notions, à calculer un pH, à comparer la force de deux acides et à prévoir si une réaction acide-base est totale. Les dosages reposent sur ces notions : elles expliquent **pourquoi** certains acides ne réagissent que partiellement avec l’eau.

:::

## La notion de couple

:::definition Couple acide-base (conjugaison)
Un **couple acide-base** est une paire de deux espèces chimiques liées par la perte ou le gain d’un proton $H^+$ :

$$
\boxed{\text{Acide} \rightleftharpoons H^+ + \text{Base conjuguée}}
$$

- L’**acide** devient **base conjuguée** en perdant un proton.
- La **base** devient **acide conjugué** en gagnant un proton.

Exemples : $CH_3COOH / CH_3COO^-$, $NH_4^+ / NH_3$, $H_2O / OH^-$, $H_3O^+ / H_2O$.
:::

:::formule Règles de repérage
| Acide | Retirer un $H^+$ → Base conjuguée |
| --- | --- |
| $HCl$ | $Cl^-$ |
| $H_2SO_4$ | $HSO_4^-$ |
| $CH_3COOH$ | $CH_3COO^-$ |
| $NH_4^+$ | $NH_3$ |
| $H_2O$ | $OH^-$ |
| $H_3O^+$ | $H_2O$ |

Certaines espèces appartiennent à **deux couples**, une fois comme acide, une fois comme base : ce sont des **ampholytes** (espèces amphotères). L’eau est la base du couple $H_3O^+/H_2O$ et l’acide du couple $H_2O/OH^-$ ; l’ion $HCO_3^-$ est la base du couple $H_2CO_3/HCO_3^-$ et l’acide du couple $HCO_3^-/CO_3^{2-}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire le couple dans le mauvais ordre : on écrit toujours **acide / base** ($NH_4^+/NH_3$, et non $NH_3/NH_4^+$).
2. Faire figurer le proton dans le couple : on écrit $HCl / Cl^-$, et non $HCl / Cl^- + H^+$.
3. Oublier la charge : la base conjuguée porte une charge **de moins** que l’acide ($+1 \rightarrow 0$, $0 \rightarrow -1$, $-1 \rightarrow -2$).
:::

:::remarque Réaction entre deux couples
Toute réaction acido-basique est un **transfert de proton de l’acide d’un couple vers la base d’un autre couple** :

$$
\boxed{\text{Acide}_1 + \text{Base}_2 \rightleftharpoons \text{Base}_1 + \text{Acide}_2}
\qquad
K = \frac{K_{a1}}{K_{a2}} = 10^{\,pK_{a2} - pK_{a1}}
$$

La réaction est d’autant plus avancée que l’acide 1 est plus fort que l’acide 2. On la considère comme **pratiquement totale** lorsque $K > 10^4$ environ. Exemple : $CH_3COOH + NH_3 \rightarrow CH_3COO^- + NH_4^+$, $K = 10^{9{,}2 - 4{,}8} = 10^{4{,}4}$.
:::

## Constante d’acidité

:::formule Ionisation d’un acide faible
Pour un acide faible $HA$ :

$$
HA + H_2O \rightleftharpoons H_3O^+ + A^-
$$

$$
\boxed{K_a = \frac{[H_3O^+][A^-]}{[HA]}}
\qquad
\boxed{pK_a = -\log K_a}
$$

$K_a$ est la **constante d’équilibre** de la réaction de l’acide avec l’eau ; l’eau, solvant, ne figure pas dans l’expression. Elle ne dépend que de la température et s’écrit sans unité (concentrations en mol·L$^{-1}$).
:::

:::formule Comparaison d’acides forts et faibles
| Type | $K_a$ | $pK_a$ | Ionisation |
| --- | --- | --- | --- |
| Acide **très fort** ($HClO_4$) | $\gg 1$ | < 0 | totale |
| Acide **faible** ($CH_3COOH$) | $1{,}8 \times 10^{-5}$ | 4,75 | partielle |
| Couple $H_2O / OH^-$ | $10^{-14}$ | 14 | très faible |

**Plus $K_a$ est grand (plus $pK_a$ est petit), plus l’acide est fort** — il cède plus facilement son proton.
:::

:::exemple Tableau de force acide
| Acide | Formule | $K_a$ | $pK_a$ |
| --- | --- | --- | --- |
| acide perchlorique | $HClO_4$ | $\gg 1$ | < 0 |
| acide chlorhydrique | $HCl$ | $\gg 1$ | < 0 |
| acide phosphorique | $H_3PO_4$ | $7{,}5 \times 10^{-3}$ | 2,1 |
| acide éthanoïque | $CH_3COOH$ | $1{,}8 \times 10^{-5}$ | 4,75 |
| acide carbonique | $H_2CO_3$ | $4{,}3 \times 10^{-7}$ | 6,4 |
| ammonium | $NH_4^+$ | $5{,}6 \times 10^{-10}$ | 9,2 |
| hydrogénocarbonate | $HCO_3^-$ | $5{,}6 \times 10^{-11}$ | 10,3 |

À retenir : $CH_3COOH / CH_3COO^-$ ($pK_a = 4{,}75$, souvent arrondi à 4,8) et $NH_4^+ / NH_3$ ($pK_a = 9{,}2$).
:::

## Domaines de prédominance

:::formule Relation entre pH et pKa
En prenant le logarithme de l’expression de $K_a$ :

$$
\boxed{pH = pK_a + \log \frac{[A^-]}{[HA]}}
$$

- si $pH = pK_a$ : $[HA] = [A^-]$ ;
- si $pH < pK_a$ : l’**acide** $HA$ prédomine ;
- si $pH > pK_a$ : la **base** $A^-$ prédomine.

Diagramme de prédominance : sur un axe des pH, $HA$ à gauche de $pK_a$, $A^-$ à droite. On considère qu’une espèce est **majoritaire à plus de 90 %** lorsque le pH s’écarte d’une unité du $pK_a$.
:::

:::methode Calculer le pH d’un acide faible
1. Écrire l’ionisation et $K_a$.
2. Poser $x = [H_3O^+]$ ; si $K_a \ll C_0$ (règle : $C_0/K_a > 100$), alors $[HA]_{\text{éq}} \approx C_0$.
3. Résoudre $x^2/C_0 = K_a$, soit $\boxed{[H^+] = \sqrt{K_aC_0}}$.
4. $pH = -\log x$ ; vérifier $x \ll C_0$ (sinon, résoudre l’équation exacte).
:::

:::exemple Application
Éthanoïque 0,1 mol·L$^{-1}$ :

$$
[H^+] = \sqrt{1{,}8 \times 10^{-5} \times 0{,}1} = \sqrt{1{,}8 \times 10^{-6}} = 1{,}3 \times 10^{-3}
\Rightarrow pH = 2{,}9
$$

Un acide fort à 0,1 mol·L$^{-1}$ donnerait pH = 1 : ici, $[H^+]$ est environ 75 fois plus faible pour l’acide faible.
:::

:::piege « Un acide faible ne conduit pas le courant »
Faux : un acide faible réagit **partiellement** avec l’eau, il fournit donc des ions (conductivité faible mais non nulle). Ce qui change, c’est le **coefficient de dissociation** $\alpha = [A^-]/C_0 \approx [H_3O^+]/C_0$ : 0,013 pour l’acide éthanoïque à 0,1 mol·L$^{-1}$, mais 1 pour $HCl$.

Quand on **dilue** un acide faible, son coefficient de dissociation **augmente** (à $10^{-3}$ mol·L$^{-1}$, $\alpha \approx 0{,}13$ pour l’acide éthanoïque).
:::

## Bases faibles

:::formule Constante de basicité
Pour une base faible $B$ :

$$
B + H_2O \rightleftharpoons BH^+ + OH^-
$$

$$
\boxed{K_b = \frac{[BH^+][OH^-]}{[B]}}
\qquad
\boxed{[OH^-] = \sqrt{K_bC_0}} \quad (K_b \ll C_0)
$$

Exemple : $NH_3$ à 0,1 mol·L$^{-1}$, $K_b = 1{,}8 \times 10^{-5}$ → $[OH^-] = 1{,}3 \times 10^{-3}$ → $pOH = 2{,}9$ → $pH = 11{,}1$.
:::

:::formule Relation entre les deux constantes d’un couple
Un couple $HA / A^-$ est défini par $K_a$ de $HA$ **et** $K_b$ de $A^-$ :

$$
\boxed{K_a \times K_b = K_w = 10^{-14}} \quad (25\ ^\circ C,\ K_w \text{ aussi noté } K_e)
$$

$$
\boxed{pK_a + pK_b = 14}
$$

Exemple : $pK_a(CH_3COOH) = 4{,}75$ → $pK_b(CH_3COO^-) = 9{,}25$ : l’ion éthanoate est une base très faible.

**Conséquence majeure : plus l’acide est fort, plus sa base conjuguée est faible.**
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\sqrt{K_aC}$ **sans vérifier** $K_a \ll C_0$ (faux pour un acide fort ou très dilué).
2. Oublier que $\sqrt{K_aC}$ donne $[H^+]$ (acide) ou $[OH^-]$ (base) — pas le pH directement.
3. Mélanger $K_a$ de l’acide et $K_b$ de la **base conjuguée** : ce sont deux constantes différentes reliées par $K_w$.
:::

## Classification des couples

:::formule Grille de classification
| | Acide fort | Acide faible |
| --- | --- | --- |
| **Base forte** | réaction totale ($K = 10^{14}$) | réaction pratiquement totale |
| **Base faible** | réaction pratiquement totale | réaction totale ou limitée selon $K = 10^{\,pK_{a2} - pK_{a1}}$ |

Situations de dosage :
1. acide fort / base forte → pH d’équivalence égal à 7 ;
2. acide fort / base faible → pH d’équivalence inférieur à 7 (l’acide conjugué de la base est présent) ;
3. acide faible / base forte → pH d’équivalence supérieur à 7 (la base conjuguée de l’acide est présente) ;
4. acide faible / base faible → peu utilisé, le saut de pH étant faible.
:::

:::formule Choisir l’indicateur selon la nature
| Dosage | $pH_{\text{éq}}$ | Indicateur |
| --- | --- | --- |
| acide fort / base forte | 7 | bleu de bromothymol |
| acide fort / base faible | $< 7$ | rouge de méthyle (4,2 – 6,2) |
| acide faible / base forte | $> 7$ | **phénolphtaléine** (8,2 – 10) |

Le principe reste le même : **zone de virage dans la portion verticale** de la courbe.
:::

:::remarque Force de base et $K_b$
Comparer les bases, c’est comparer leurs $K_b$ (ou $pK_b$) :
- $NaOH$, $KOH$ : bases fortes ($K_b \gg 1$, dissociation totale) ;
- $NH_3$ : base faible ($K_b = 1{,}8 \times 10^{-5}$) ;
- $CH_3COO^-$ : base faible ($K_b = 5{,}6 \times 10^{-10}$) — bien plus faible que l’ammoniac, car c’est la conjuguée d’un acide plus fort.

Une solution de $Na_2CO_3$ est basique parce que $CO_3^{2-}$ est la base conjuguée de $HCO_3^-$ ($pK_a = 10{,}3$) : sa constante $K_b = K_w/K_a \approx 2 \times 10^{-4}$ est assez grande pour qu’elle réagisse nettement avec l’eau en libérant des ions $OH^-$.

Les bases conjuguées des acides forts ($Cl^-$, $NO_3^-$) sont **indifférentes** : elles ne réagissent pas avec l’eau.
:::

:::remarque Dans la vie courante
- Le **vinaigre** est une solution d’acide éthanoïque (environ 6 % en masse, soit près de 1 mol·L$^{-1}$) ; son pH est voisin de 2,5. Comme l’acide est faible, la plupart des molécules restent non dissociées : c’est un dosage, et non la mesure du pH, qui donne sa concentration.
- L’**hydrogénocarbonate de sodium** $NaHCO_3$ (bicarbonate) est un ampholyte ($pK_a$ 6,4 et 10,3) : il sert d’antiacide et de levure chimique (il libère $CO_2$ au contact d’un acide).
- Le **sang** garde un pH voisin de 7,4 grâce, notamment, au couple $H_2CO_3/HCO_3^-$.
:::

## Ce qu’il faut retenir

- Couple : paire acide / base conjuguée liée par transfert de $H^+$ ; toute réaction acido-basique = transfert d’un proton de l’acide d’un couple à la base d’un autre, de constante $K = 10^{\,pK_{a2} - pK_{a1}}$.
- $K_a = [H_3O^+][A^-]/[HA]$ ; $pK_a = -\log K_a$ ; **$pK_a$ petit ⇔ acide plus fort**.
- $pH = pK_a + \log([A^-]/[HA])$ : l’acide prédomine si $pH < pK_a$, la base si $pH > pK_a$.
- La dilution augmente le coefficient de dissociation d’un acide faible.
- Acide fort : ionisation totale, $[H^+] = C$ ; acide faible : $[H^+] = \sqrt{K_aC_0}$ (si $K_a \ll C_0$).
- Base faible : $[OH^-] = \sqrt{K_bC_0}$ ; $pOH = -\log[OH^-]$, $pH = 14 - pOH$.
- Couple : $K_a \times K_b = K_w$ et $pK_a + pK_b = 14$ ; plus un acide est fort, plus sa base conjuguée est faible ; la base conjuguée d’un acide fort est indifférente.
- Amphotérisme de l’eau : $H_3O^+/H_2O$ et $H_2O/OH^-$.
- Indicateur selon le pH d’équivalence du couple de titrage (7 / < 7 / > 7).
- Repères : $CH_3COOH$ $pK_a = 4{,}75$, $NH_4^+$ $pK_a = 9{,}2$, $H_2CO_3$ $pK_a = 6{,}4$.
