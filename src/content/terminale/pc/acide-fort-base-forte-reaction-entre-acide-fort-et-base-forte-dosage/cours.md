---
titre: C6. Acide fort – Base forte – Réaction entre acide fort et base forte ; dosage
accroche: pH d’un acide fort, d’une base forte · Courbe de dosage · Point d’équivalence
series: S1, S2, S3, S4, S5, STIDD
ordre: 31
duree: 70
demo: false
statut: publie
objectifs:
  - pH d’un acide fort, d’une base forte
  - Courbe de dosage
  - Point d’équivalence
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Le dosage acide fort / base forte est **LE sujet incontournable** de la chimie du BAC sénégalais : chaque année apparaît un exercice avec équation-bilan, calcul du pH, table de suivi du dosage et lecture de la courbe. Il faut maîtriser trois temps : (1) le **pH avant réaction** (acide fort = ionisation totale), (2) le **pH au point d’équivalence** (neutre !) et (3) l’**excès réactif** après équivalence. Les questions de rédaction portent sur le choix de l’indicateur et l’interprétation de la courbe en S — d’où la méthode du tableau de suivi.

:::

## Acides forts et bases fortes

:::definition Acide fort, base forte
- **Acide fort** : ionisé **totalement** en solution aqueuse ($K_a \gg 1$) : $HCl$, $HNO_3$, $H_2SO_4$ (1er proton), $HClO_4$, $HBr$, $HI$.
- **Base forte** : dissocie **totalement** ses liaisons avec $OH^-$ : $NaOH$, $KOH$, $Ca(OH)_2$, $Ba(OH)_2$.

Conséquence : $[H^+]$ (ou $[OH^-]$) = concentration de l’acide (ou de la base) diluée.
:::

:::formule pH d’un acide fort
Pour un acide fort à concentration $C$ :

$$
\boxed{[H^+] = C} \qquad pH = -\log C
$$

Exemples à 25 °C :
| $C$ (mol·L$^{-1}$) | pH |
| --- | --- |
| 1 | 0 |
| 0,1 | 1 |
| 0,01 | 2 |

Un acide à 0,1 mol·L$^{-1}$ donne pH = 1, contrairement à l’acide éthanoïque (pH ≈ 2,9) : voilà la différence **fort / faible**.
:::

:::formule pH d’une base forte
Pour une base forte à concentration $C$ :

$$
\boxed{[OH^-] = C} \qquad pOH = -\log C \qquad pH = 14 + \log C
$$

Exemple : $NaOH$ à 0,01 mol·L$^{-1}$ → $pOH = 2$ → $pH = 12$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\sqrt{K_aC}$ pour un acide **fort** : fausse, l’ionisation est totale, $[H^+] = C$.
2. Oublier de passer par $pOH$ pour calculer le pH d’une base.
3. Écrire le pH d’une base forte avec un signe moins ($pH = -\log C$ avec $C$ de base) : c’est $pOH$.
:::

## Réaction acide fort / base forte

:::formule Équation de neutralisation
$$
\boxed{H^+ + OH^- \rightarrow H_2O}
$$

Ou sous forme de formes complètes :
$$
HCl + NaOH \rightarrow NaCl + H_2O
$$

Le sel obtenu ($NaCl$, $KNO_3$…) est un sel **neutre** : son ion acide vient d’un acide fort, son ion base d’une base forte — **aucun n’ionise l’eau**. C’est pourquoi le pH au point d’équivalence vaut **7**.
:::

:::methode Tableau de suivi du dosage
Dosage de $V_a$ L d’acide de concentration $C_a$ par $V_b$ L de base $C_b$ :

1. **Réactifs initiaux** (après mélange, volumes s’ajoutent !) :
 $n_a = C_aV_a$, $n_b = C_bV_b$.
2. **Comparaison** : si $n_a > n_b$ → acide en excès ; si $n_b > n_a$ → base en excès ; si $n_a = n_b$ → équivalence.
3. **Réaction totale** (réactif limitant est consommé en entier).
4. **Concentrations finales** : on divise par le **volume total** $V_a + V_b$.
5. **pH** : excès de $H^+$ → $[H^+] = n_{\text{excès}}/V_{\text{tot}}$ ; excès de $OH^-$ → $pOH$ puis $pH$.
:::

:::exemple Dosage type
25 mL de $HCl$ 0,1 mol·L$^{-1}$ titrés par 10 mL de $NaOH$ 0,1 mol·L$^{-1}$ :

$$
n_a = 0{,}1 \times 0{,}025 = 2{,}5 \times 10^{-3}\ \text{mol}
\qquad
n_b = 0{,}1 \times 0{,}010 = 1{,}0 \times 10^{-3}\ \text{mol}
$$

L’acide est en excès : $n_{H^+} = 1{,}5 \times 10^{-3}$ mol dans $V_{tot} = 35$ mL :

$$
[H^+] = \frac{1{,}5 \times 10^{-3}}{0{,}035} = 4{,}3 \times 10^{-2}
\Rightarrow pH = 1{,}4
$$
:::

:::formule Point d’équivalence
$$
\boxed{n(H^+) = n(OH^-) \Leftrightarrow C_aV_a = C_bV_b}
$$

- **pH d’équivalence = 7** (25 °C) pour acide fort / base forte.
- Volume équivalent : $V_b^{\text{eq}} = C_aV_a/C_b$.
- Choix de l’indicateur : zone de virage autour de 7 → **bleu de bromothymol, tournesol, vert de brome**.
:::

:::piege « Le point d’équivalence est le pH le plus rapide à mesurer »
Non : c’est le point où $n(H^+) = n(OH^-)$. Sur la courbe, il se situe au **milieu de la portion verticale**. Ne pas confondre **point d’équivalence** (notion théorique, $n$ égaux) et **point final** (observation de l’indicateur).
:::

## Courbe de dosage

:::formule Lecture de la courbe pH = f(V de base)
Trois zones sur la courbe d’un dosage HCl par NaOH :

| Zone | Composé dominant | pH |
| --- | --- | --- |
| $V < V^{eq}$ | acide en excès | croissance lente |
| $V = V^{eq}$ | sel neutre $NaCl$ | **saut brutal** (verticale) |
| $V > V^{eq}$ | base en excès | croissance lente, plateau vers pH de la base |

- **Début** : pH faible (HCl dilué), pente faible.
- **Équivalence** : variation de plusieurs unités de pH pour quelques gouttes — le virage.
- **Fin** : le pH tend vers le pH de la solution de titrant ($NaOH$ 0,1 → 13).
:::

:::methode Exploiter la courbe
1. Repérer la **verticale** : son abscisse est $V^{eq}$.
2. Vérifier $C_aV_a = C_bV_b$ avec le $V^{eq}$ lu.
3. Lire le pH d’équivalence (≈ 7 ici) et en déduire l’indicateur adapté.
4. Calculer le pH en tout point : on calcule l’excès réactif et son volume total (jamais le volume initial seul).
:::

:::remarque Interprétation
La forme « en S » vient de l’accumulation logarithmique : avant l’équivalence, ajouter de la base **consomme** l’acide mais le pH ne monte que lentement ; à l’équivalence, plus de réactif limitant, le moindre ajout fait grimper le pH ; après, on mélange simplement une base en excès. La pente maximale au niveau de l’équivalence est ce qui rend la mesure précise.
:::

## Dosage par conductimétrie et qualité de l’eau

:::remarque Dosage sans indicateur
On peut suivre un dosage par la **conductivité** : les ions $H^+$ et $OH^-$ sont très mobiles ; leur disparition au voisinage de l’équivalence provoque un **minimum de conductance**. C’est la méthode la plus précise, utilisée dans les laboratoires d’eau potable.
:::

:::remarque Au Sénégal
Le contrôle de l’eau de boisson (SONEES, laboratoires de la Direction de l’Hydraulique rurale) repose sur ce type d’analyse : mesure du pH (norme 6,5 – 9), acidité titrable et chloration. La **pluie acide** (pH < 5,6), rare mais observée sur la côte lors des retombées du long courant côtier, altère les sols sableux ; la corrosion des canalisations anciennes s’explique aussi par un pH bas. L’**alimentation des batteries de voitures** (acide sulfurique, décharge : $PbO_2 + Pb + 2H_2SO_4 \rightarrow 2PbSO_4 + 2H_2O$) est un exemple parlant de dosage acido-basique au quotidien.
:::

:::erreur Les erreurs qui coûtent des points
1. Diviser l’excès par le volume **initial** au lieu du **volume total** ($V_a + V_b$).
2. Oublier de doubler le volume (dilution) quand on verse un volume non négligeable.
3. Donner pH d’équivalence 7 pour un dosage impliquant un acide faible (voir chapitre C8).
4. Proposer la phénolphtaléine pour un virage à 7 (elle vire à 8 – 10, ce serait tardif).
:::

## Ce qu’il faut retenir

- Acide fort / base forte : ionisation **totale** ; $[H^+] = C_a$, $[OH^-] = C_b$ ; $pH = -\log C$, $pOH = -\log C$.
- Neutralisation : $H^+ + OH^- \rightarrow H_2O$ ; réaction **totale**.
- Point d’équivalence : $C_aV_a = C_bV_b$, **pH = 7** (25 °C), sel neutre.
- Tableau de suivi : réactifs initiaux → comparaison → réaction → concentrations finales dans $V_{tot} = V_a + V_b$ → pH.
- Courbe en S : croissance lente, **verticale** à l’équivalence, plateau vers le pH du titrant.
- Indicateur : zone de virage autour de 7 (bleu de bromothymol, tournesol).
- Ne pas confondre point d’équivalence (théorique) et point final (observé).
