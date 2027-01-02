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

:::remarque Objectif du chapitre
Appliquer les couples acide/base au **dosage d’un acide faible par une base forte** et, inversement, d’une **base faible par un acide fort** : équation de la réaction, allure de la courbe $pH = f(V)$, point d’équivalence (pH supérieur ou inférieur à 7), **demi-équivalence** ($pH = pK_a$), choix de l’indicateur coloré. On en déduit la notion de **solution tampon** et son mécanisme.
:::

## Dosage acide faible / base forte

:::formule Réaction au cours du dosage
Acide faible $HA$ titré par une solution d’hydroxyde de sodium ($Na^+ + OH^-$) :

$$
HA + OH^- \rightarrow A^- + H_2O
\qquad
K = \frac{K_a}{K_e} = 10^{\,14 - pK_a}
$$

Pour l’acide éthanoïque ($pK_a = 4{,}75$), $K = 10^{9{,}25}$ : la réaction est **totale** et rapide, ce qui permet de l’utiliser pour un dosage. C’est la formation de la base conjuguée $A^-$ qui fixe l’allure de la courbe.
:::

:::formule Allure de la courbe $pH = f(V_b)$
- au départ, pH de l’acide faible seul : $pH_0 = \frac{1}{2}(pK_a - \log C_a)$ (environ 2,9 pour l’acide éthanoïque à $0{,}10$ mol·L$^{-1}$) ;
- une brève montée, puis une zone où le pH varie peu, avec un **point d’inflexion** à la demi-équivalence ;
- un **saut de pH** autour de l’équivalence, moins ample que pour un dosage acide fort / base forte ;
- au-delà, le pH tend vers celui de la solution de soude.

Le volume équivalent se lit par la **méthode des tangentes parallèles** (ou au maximum de la dérivée $dpH/dV$).
:::

:::formule Les trois zones du dosage
| Zone | Espèces présentes | pH |
| --- | --- | --- |
| Avant l’équivalence | mélange $HA$ + $A^-$ | croissance lente (zone tampon) |
| À l’équivalence | $Na^+$ + $A^-$ (base faible seule) | **pH > 7** |
| Après l’équivalence | $OH^-$ en excès + $A^-$ | le pH tend vers celui de la soude |

À l’équivalence, la solution contient la base faible $A^-$, qui réagit partiellement avec l’eau ($A^- + H_2O \rightleftharpoons HA + OH^-$) : le pH d’équivalence est **supérieur à 7**.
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
3. Excès d’acide : mélange $HA$/$A^-$ → $pH = pK_a + \log\frac{[A^-]}{[HA]}$ (relation d’Henderson).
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
Dosage de l’acide éthanoïque : la courbe passe par $pH = 4{,}75$ à la moitié du volume équivalent ; on en déduit $pK_a = 4{,}75$ par simple lecture graphique. C’est ainsi qu’on identifie un acide inconnu en travaux pratiques.
:::

:::piege « Le pH d’équivalence est toujours 7 »
Seul le cas acide fort / base forte donne pH 7 (à 25 °C). Ici (acide faible / base forte) le pH d’équivalence est **> 7** (il reste une base faible) ; dans le cas inverse (base faible / acide fort) il est **< 7** (il reste un acide faible). Le critère : **nature de l’espèce présente à l’équivalence**.
:::

## Dosage d’une base faible par un acide fort

:::formule Réaction et courbe
Base faible $B$ (par exemple l’ammoniac $NH_3$, $pK_a(NH_4^+/NH_3) = 9{,}2$) titrée par l’acide chlorhydrique :
$$
B + H_3O^+ \rightarrow BH^+ + H_2O
\qquad
K = \frac{1}{K_a} = 10^{pK_a}
$$
Pour l’ammoniac, $K = 10^{9{,}2}$ : réaction totale. Le pH **diminue** au cours du dosage :
- au départ, pH de la base faible seule : $pH_0 = \frac{1}{2}(pK_e + pK_a + \log C_b)$ (environ 11,1 pour $NH_3$ à $0{,}10$ mol·L$^{-1}$) ;
- à la demi-équivalence, $[B] = [BH^+]$ : $pH = pK_a$ (9,2 pour l’ammoniac) ;
- à l’équivalence, il reste l’acide faible $BH^+$ : $pH = \frac{1}{2}(pK_a - \log C)$, **inférieur à 7** (environ 5,3 pour $C = 0{,}05$ mol·L$^{-1}$) ;
- indicateur adapté : le **rouge de méthyle** (zone de virage 4,2 – 6,2).
:::

:::formule Choisir l’indicateur coloré
L’indicateur convient si sa **zone de virage contient le pH d’équivalence** (et se trouve dans le saut de pH).

| Dosage | $pH_{\text{éq}}$ | Indicateur |
| --- | --- | --- |
| acide fort / base forte | 7 | bleu de bromothymol (6,0 – 7,6) |
| acide faible / base forte | > 7 | phénolphtaléine (8,2 – 10) |
| base faible / acide fort | < 7 | rouge de méthyle (4,2 – 6,2) |
:::

## Solutions tampons

:::definition Solution tampon
Une **solution tampon** est une solution dont le pH varie peu lors de l’ajout modéré d’un acide ou d’une base, et lors d’une dilution modérée. Elle associe :
- un **acide faible** $HA$ (ex. $CH_3COOH$), et
- sa **base conjuguée** $A^-$ (ex. $CH_3COO^-$, apporté par l’éthanoate de sodium) en quantités comparables.

On la prépare en mélangeant l’acide faible et sa base conjuguée, ou en neutralisant à moitié un acide faible par une base forte (demi-équivalence), ou une base faible par un acide fort.
:::

:::formule Principe de fonctionnement
$$
\text{Ajout de base forte : } HA + OH^- \rightarrow A^- + H_2O
$$
$$
\text{Ajout d’acide fort : } A^- + H_3O^+ \rightarrow HA + H_2O
$$

L’acide **consomme** les $OH^-$ ajoutés, la base conjuguée **consomme** les $H_3O^+$ ajoutés : les espèces fortes ajoutées sont remplacées par les espèces faibles du couple, le rapport $[A^-]/[HA]$ varie peu et le pH ne bouge presque pas. Une dilution ne change pas ce rapport, donc pas le pH.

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

et tant que les ajouts restent petits devant les quantités de $HA$ et de $A^-$ présentes. Au-delà, l’une des espèces s’épuise et le pH varie fortement. Plus les concentrations de $HA$ et $A^-$ sont grandes, plus le **pouvoir tampon** est élevé.
:::

:::remarque Les tampons de la nature et de la vie
| Système | Couple | Rôle |
| --- | --- | --- |
| **Sang** (pH 7,4) | $H_2CO_3 / HCO_3^-$ et $H_2PO_4^- / HPO_4^{2-}$ | maintenir pH 7,4 ± 0,05 (survie) |
| **Eau de mer** | $HCO_3^- / CO_3^{2-}$ | stabiliser l’acidité face au $CO_2$ |
| **Sols agricoles** | carbonates, argiles et humus | limiter les variations de pH dues aux engrais et aux pluies |
| **Cellule** | phosphates, protéines | environnement enzymatique stable |

Dans le sang, le $CO_2$ excédentaire est éliminé par les poumons (respiration) et les protons excédentaires par les reins : le tampon chimique agit en complément des régulations physiologiques.
:::

:::exemple Applications
- **Médicaments** : de nombreux médicaments et collyres sont tamponnés pour rester compatibles avec le pH du corps ; l’hydrogénocarbonate de sodium $NaHCO_3$ (antiacide) neutralise l’excès d’acide de l’estomac : $HCO_3^- + H_3O^+ \rightarrow CO_2 + 2H_2O$.
- **Sols** : l’apport de chaux ou de cendres corrige l’acidité de certains sols cultivés (arachide, mil) ; l’humus et les argiles limitent ensuite les variations de pH.
- **Laboratoire** : les solutions tampons de pH 4, 7 et 10 servent à **étalonner** les pH-mètres.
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
- À l’équivalence : $A^-$ seul → $[OH^-] = \sqrt{K_bC_A}$ avec $K_b = K_w/K_a$ → **pH > 7** (ex. 8,7 pour l’éthanoïque 0,1 M).
- Après équivalence : $OH^-$ en excès, comme un dosage fort/fort.
- **Demi-équivalence : $pH = pK_a$** (relation d’Henderson-Hasselbalch).
- Base faible par acide fort : $B + H_3O^+ \rightarrow BH^+ + H_2O$ ; pH d’équivalence **< 7** ; demi-équivalence $pH = pK_a$.
- Tampon = acide faible + base conjuguée ; $pH \approx pK_a$ ; efficace dans $pK_a \pm 1$ ; consomme les $H_3O^+$ et $OH^-$ ajoutés ; insensible à une dilution modérée.
- Applications : sang (7,4), eau de mer, sols, médicaments, étalonnage des pH-mètres.
- Indicateur : zone de virage contenant le pH d’équivalence — **phénolphtaléine** (acide faible / base forte), **rouge de méthyle** (base faible / acide fort).
