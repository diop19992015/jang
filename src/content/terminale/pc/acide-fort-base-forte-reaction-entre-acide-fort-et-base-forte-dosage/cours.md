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
Le dosage acide-base est un thème fréquent en chimie au BAC : équation-bilan, calcul du pH, bilan de matière du dosage et lecture de la courbe. Il faut maîtriser trois temps : (1) le **pH avant réaction** (acide fort = réaction totale avec l’eau), (2) le **pH au point d’équivalence** (7 pour un dosage acide fort / base forte) et (3) l’**excès de réactif** après l’équivalence. S’y ajoutent le choix de l’indicateur coloré et l’exploitation de la courbe.

:::

## Acides forts et bases fortes

:::definition Acide fort, base forte
- **Acide fort** : réagit **totalement** avec l’eau ($K_a \gg 1$) : $HCl$, $HNO_3$, $H_2SO_4$ (1er proton), $HClO_4$, $HBr$, $HI$. Exemple : $HCl + H_2O \rightarrow H_3O^+ + Cl^-$.
- **Base forte** : se dissocie (ou réagit) **totalement** dans l’eau en libérant des ions $OH^-$ : $NaOH$, $KOH$, $Ca(OH)_2$, $Ba(OH)_2$. Exemple : $NaOH \rightarrow Na^+ + OH^-$.

Notation : l’ion hydronium $H_3O^+$ est souvent noté plus simplement $H^+$ ; les deux écritures désignent la même espèce.

Conséquence, pour un monoacide fort (ou une monobase forte) de concentration $C$ : $[H_3O^+] = C$ (ou $[OH^-] = C$). Pour $Ca(OH)_2$ ou $Ba(OH)_2$, chaque unité libère **deux** ions $OH^-$ : $[OH^-] = 2C$.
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

Domaine de validité : la formule $pH = -\log C$ convient pour $10^{-6} \lesssim C \lesssim 10^{-1}$ mol·L$^{-1}$ environ. Pour une solution très diluée, les ions $H_3O^+$ venant de l’eau ne sont plus négligeables et le pH reste inférieur à 7.
:::

:::formule pH d’une base forte
Pour une base forte à concentration $C$ :

$$
\boxed{[OH^-] = C} \qquad pOH = -\log C \qquad pH = 14 + \log C
$$

Exemple : $NaOH$ à 0,01 mol·L$^{-1}$ → $pOH = 2$ → $pH = 12$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser une formule d’acide faible pour un acide **fort** : c’est faux, la réaction avec l’eau est totale et $[H^+] = C$.
2. Oublier de passer par $pOH$ pour calculer le pH d’une base.
3. Écrire le pH d’une base forte avec un signe moins ($pH = -\log C$ avec $C$ de base) : c’est $pOH$.
:::

## Réaction acide fort / base forte

:::formule Équation de neutralisation
$$
\boxed{H^+ + OH^- \rightarrow H_2O}
$$

soit aussi $H_3O^+ + OH^- \rightarrow 2\,H_2O$. Avec les ions spectateurs, on écrit parfois :
$$
(H_3O^+ + Cl^-) + (Na^+ + OH^-) \rightarrow 2\,H_2O + (Na^+ + Cl^-)
$$

Cette réaction est **totale** : sa constante vaut $K = \dfrac{1}{K_e} = 10^{14}$ à 25 °C. Elle est aussi **exothermique**.

Les ions $Na^+$ et $Cl^-$ sont **indifférents** : ils n’ont pas de propriétés acido-basiques dans l’eau. La solution de chlorure de sodium obtenue à l’équivalence est donc **neutre** : c’est pourquoi le pH au point d’équivalence vaut **7** à 25 °C.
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
- Choix de l’indicateur : sa zone de virage doit être **contenue dans le saut de pH** ; le mieux adapté est celui qui vire autour de 7 : **bleu de bromothymol** (6,0 – 7,6).
:::

:::piege Point d’équivalence et point final
Le point d’équivalence est le point où $n(H^+) = n(OH^-)$, c’est-à-dire où les réactifs ont été introduits dans les proportions stœchiométriques. Sur la courbe, il se situe au **milieu du saut de pH** (on le repère par la méthode des tangentes parallèles). Ne pas confondre **point d’équivalence** (notion théorique) et **point final** (changement de couleur observé de l’indicateur).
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
La forme « en S » vient de ce que le pH est une grandeur **logarithmique** : avant l’équivalence, ajouter de la base **consomme** l’acide mais le pH ne monte que lentement ; à l’équivalence, plus de réactif limitant, le moindre ajout fait grimper le pH ; après, on mélange simplement une base en excès. La pente maximale au niveau de l’équivalence est ce qui rend la mesure précise.
:::

## Dosage par conductimétrie et qualité de l’eau

:::remarque Dosage sans indicateur
On peut aussi suivre un dosage par la **conductivité** : les ions $H_3O^+$ et $OH^-$ conduisent beaucoup mieux le courant que les autres ions. Avant l’équivalence, les ions $H_3O^+$ sont remplacés par des ions $Na^+$ (la conductivité diminue) ; après, on ajoute des ions $OH^-$ (elle augmente). La conductivité passe donc par un **minimum à l’équivalence**, sans qu’il soit besoin d’indicateur.
:::

:::remarque Applications
Le contrôle de la qualité d’une eau comprend la mesure de son pH. Un dosage acide-base permet de déterminer la concentration d’un produit courant : acidité d’un détartrant, d’un vinaigre, teneur en soude d’un déboucheur…
:::

:::erreur Les erreurs qui coûtent des points
1. Diviser l’excès par le volume **initial** au lieu du **volume total** ($V_a + V_b$).
2. Oublier que l’ajout de réactif dilue la solution : les volumes s’additionnent.
3. Donner un pH d’équivalence égal à 7 pour un dosage impliquant un acide faible ou une base faible (voir le chapitre sur les couples acide faible / base forte).
4. Choisir un indicateur dont la zone de virage sort du saut de pH (l’hélianthine, 3,1 – 4,4, convient mal si le saut est étroit).
:::

## Ce qu’il faut retenir

- Acide fort / base forte : ionisation **totale** ; $[H^+] = C_a$, $[OH^-] = C_b$ ; $pH = -\log C$, $pOH = -\log C$.
- Neutralisation : $H^+ + OH^- \rightarrow H_2O$ ; réaction **totale**.
- Point d’équivalence : $C_aV_a = C_bV_b$, **pH = 7** (25 °C), sel neutre.
- Tableau de suivi : réactifs initiaux → comparaison → réaction → concentrations finales dans $V_{tot} = V_a + V_b$ → pH.
- Courbe en S : croissance lente, **verticale** à l’équivalence, plateau vers le pH du titrant.
- Indicateur : zone de virage contenue dans le saut de pH, idéalement autour de 7 (bleu de bromothymol).
- Réaction totale : $K = 1/K_e = 10^{14}$ ; pour $Ca(OH)_2$, $[OH^-] = 2C$.
- Ne pas confondre point d’équivalence (théorique) et point final (observé).
