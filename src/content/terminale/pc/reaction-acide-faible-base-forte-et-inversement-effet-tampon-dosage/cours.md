---
titre: C8. Réaction acide faible / base forte (et inversement), effet tampon ; dosage
accroche: Dosage d’un acide faible · Demi-équivalence et pKa · Solutions tampons
series: S1, S2, S3, S4, S5, STIDD
ordre: 33
duree: 70
demo: false
statut: publie
objectifs:
  - Dosage d’un acide faible
  - Demi-équivalence et pKa
  - Solutions tampons
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le **pendant pratique de C7** : on y applique la théorie des couples au dosage d’un acide faible (par une base forte) et à la notion de **solution tampon**, très présente dans les sujets de rédaction (sang, sols agricoles, eau). Trois compétences attendues : (1) établir le **pH au point d’équivalence** d’un dosage acide faible / base forte (pH > 7 !), (2) exploiter la relation fondamentale $pH = pK_a$ à la **demi-équivalence** et (3) expliquer le **mécanisme de l’effet tampon**. La courbe en S décalée est le graphique le plus fréquent du BAC de chimie.

:::

## Dosage acide faible / base forte

:::formule Réaction au cours du dosage
Acide faible $HA$ titré par $NaOH$ :

$$
HA + OH^- \rightarrow A^- + H_2O
$$

Réaction **totale** (la base forte consomme l’acide) : c’est la formation de la base conjuguée $A^-$ qui va changer tout le profil de la courbe.
:::

:::formule Les trois zones du dosage
| Zone | Espèces présentes | pH |
| --- | --- | --- |
| Avant l’équivalence | mélange $HA$ + $A^-$ | croissance lente (zone tampon !) |
| À l’équivalence | sel $NaA$ (seul) | **pH > 7** (base faible) |
| Après l’équivalence | $OH^-$ en excès + $A^-$ | croissance lente, plateau |

Le sel $NaA$ est la base conjuguée de l’acide faible : il **hydrolyse l’eau** ($A^- + H_2O \rightleftharpoons HA + OH^-$), d’où un pH d’équivalence **supérieur à 7**.
:::

:::formule pH au point d’équivalence
Au point d’équivalence, seule reste la base conjuguée à concentration $C_A$ :

$$
[OH^-] = \sqrt{K_b\,C_A}
\qquad
K_b = \frac{K_w}{K_a}
\qquad
pOH = -\log[OH^-],\quad pH = 14 - pOH
$$

Exemple : éthanoïque 0,1 M titrée par $NaOH$ 0,1 M → à l’équivalence, $C_A = 0{,}05$ M (double dilution) :
$K_b = 10^{-14}/1{,}8 \times 10^{-5} = 5{,}6 \times 10^{-10}$,
$[OH^-] = \sqrt{5{,}6 \times 10^{-10} \times 0{,}05} = 5{,}3 \times 10^{-6}$ → $pOH = 5{,}3$ → **$pH = 8{,}7$**.
:::

:::erreur Les erreurs qui coûtent des points
1. Donner pH 7 pour tous les dosages : faux ici, le sel $NaA$ est basique.
2. Oublier la **dilution** : à l’équivalence, le volume a doublé, la concentration en sel est $C_aV_a/(V_a+V_b)$.
3. Utiliser $\sqrt{K_aC}$ au point d’équivalence : on y est en présence d’une **base**, il faut $K_b$.
:::

:::methode Étapes du dosage $HA$ par $NaOH$
1. Écrire $HA + OH^- \rightarrow A^- + H_2O$ (totale).
2. Calculer $n(HA)$ et $n(OH^-)$, comparer.
3. Excès d’acide : mélange tampon → $pH = pK_a + \log\frac{[A^-]}{[HA]}$ (relation d’Henderson) ou, à la limite très acide, calcul simplifié.
4. Équivalence : tout $HA$ est devenu $A^-$ → $[OH^-] = \sqrt{K_bC_A}$.
5. Excès de base : $[OH^-] = n_{\text{excès}}/V_{tot}$.
:::

## Demi-équivalence et $pK_a$

:::formule Relation fondamentale
À la **demi-équivalence**, la moitié de l’acide a été neutralisée :

$$
n(A^-) = n(HA)
\quad\Rightarrow\quad
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]} = pK_a + \log 1 = pK_a}
$$

$$
\boxed{pH_{1/2} = pK_a}
$$

C’est la **méthode expérimentale** du $pK_a$ : on lit le pH de la courbe à $V = V^{eq}/2$.
:::

:::remarque Formule d’Henderson-Hasselbalch
Pour tout mélange acide faible / base conjuguée :

$$
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]}}
$$

- $[A^-] = [HA]$ → $pH = pK_a$ ;
- $[A^-] > [HA]$ → $pH > pK_a$ (plus basique) ;
- $[A^-] < [HA]$ → $pH < pK_a$ (plus acide).

Les concentrations peuvent être remplacées par les **quantités de matière** (même volume).
:::

:::exemple Lecture de la courbe
Dosage de l’acide éthanoïque : la courbe passe par $pH = 4{,}75$ exactement à la moitié du volume équivalent : $pK_a = 4{,}75$ est ainsi déterminé sans aucune formule de calcul — un classique des sujets de TP.
:::

:::piege « Le pH d’équivalence est toujours 7 »
Seul le cas acide fort / base forte donne pH 7. Ici (acide faible / base forte) le pH d’équivalence est **> 7** (sel basique) ; dans le cas inverse (acide fort / base faible) il est **< 7** (sel acide). Le critère : **nature du sel obtenu** (hydrolyse ou non).
:::

## Solutions tampons

:::definition Solution tampon
Une **solution tampon** est un mélange qui **résiste aux variations de pH** lors de l’ajout de faibles quantités d’acide ou de base forte. Elle associe :
- un **acide faible** $HA$ (ex. $CH_3COOH$), ET
- sa **base conjuguée** $A^-$ (ex. $CH_3COONa$) en quantités comparables.
:::

:::formule Principe de fonctionnement
$$
\text{Ajout de base forte : } HA + OH^- \rightarrow A^- + H_2O
$$
$$
\text{Ajout d’acide fort : } A^- + H^+ \rightarrow HA
$$

L’acide **absorbe** les $OH^-$ ajoutés, la base conjuguée **absorbe** les $H^+$ ajoutés : les espèces fortes ajoutées sont transformées en espèces faibles du couple, et le pH ne bouge presque pas.

Le pH est donné par la relation d’Henderson :
$$
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]}}
$$

Si $[A^-] \approx [HA]$, alors $pH \approx pK_a$ : **la capacité tampon est maximale**.
:::

:::formule Zone de neutralisation du tampon
Un tampon est efficace pour :

$$
pH \in [pK_a - 1\ ;\ pK_a + 1]
$$

et tant que les deux espèces du couple ne sont pas épuisées (quantités de l’ordre du millimole). Au-delà, le pH dérive fortement : le tampon est **saturé**.
:::

:::remarque Les tampons de la nature et de la vie
| Système | Couple | Rôle |
| --- | --- | --- |
| **Sang** (pH 7,4) | $H_2CO_3 / HCO_3^-$ et $H_2PO_4^- / HPO_4^{2-}$ | maintenir pH 7,4 ± 0,05 (survie) |
| **Eau de mer** | $HCO_3^- / CO_3^{2-}$ | stabiliser l’acidité face au $CO_2$ |
| **Sols agricoles** | sels de carbone, matière organique | absorber les acides/engrais |
| **Cellule** | phosphates, protéines | environnement enzymatique stable |

Dans le sang, le $CO_2$ excédentaire est éliminé par les poumons (respiration) et les protons excédentaires par les reins : le tampon chimique agit en complément des régulations physiologiques.
:::

:::exemple Tampon au quotidien au Sénégal
- **Antiacides** : le bicarbonate de sodium $NaHCO_3$ neutralise l’acide chlorhydrique de l’estomac ($HCl + NaHCO_3 \rightarrow NaCl + H_2O + CO_2\uparrow$) en douceur.
- **Sols** : les pratiques d’amendement au Sénégal (apport de chaux ou de cendres) visent à corriger l’acidité des sols sableux et à installer un milieu tampon favorable aux cultures d’arachide et de mil.
- **Conservation** : le pH contrôlé des aliments (vinaigre, corned-beef) empêche le développement des bactéries.
:::

:::erreur Les erreurs qui coûtent des points
1. Préparer un « tampon » avec un acide fort et sa conjuguée (impossible : $Cl^-$ n’est pas une base).
2. Croire qu’un tampon maintient le pH **à n’importe quelle valeur** : il ne résiste qu’à de **faibles** ajouts et dans la fenêtre $pK_a \pm 1$.
3. Oublier que l’eau **n’est pas** un tampon malgré son autoprotolyse (capacité négligeable).
4. Dire que le sang est neutre : il est légèrement basique (pH 7,4).
:::

## Ce qu’il faut retenir

- Dosage $HA$ (faible) par $NaOH$ : $HA + OH^- \rightarrow A^- + H_2O$, réaction totale.
- Avant équivalence : mélange $HA/A^-$ = **tampon** (pH qui évolue lentement).
- À l’équivalence : sel $NaA$ seul → $[OH^-] = \sqrt{K_bC_A}$ avec $K_b = K_w/K_a$ → **pH > 7** (ex. 8,7 pour l’éthanoïque 0,1 M).
- Après équivalence : $OH^-$ en excès, comme un dosage fort/fort.
- **Demi-équivalence : $pH = pK_a$** (relation d’Henderson-Hasselbalch).
- Tampon = acide faible + base conjuguée ; $pH \approx pK_a$ ; efficace dans $pK_a \pm 1$ ; absorption des $H^+$ et $OH^-$ ajoutés.
- Applications : sang (7,4), eau de mer, sols, antiacides.
- Indicateur : **phénolphtaléine** (virage 8 – 10) pour le cas acide faible / base forte.
