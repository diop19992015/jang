---
titre: C3. Acides carboxyliques et dérivés
accroche: Groupe carboxyle et nomenclature · Chlorures d’acyle, anhydrides, esters, amides · Estérification et saponification · Polyesters et polyamides
series: S1, S2, S3, S4, S5, STIDD
ordre: 28
duree: 50
demo: false
statut: publie
objectifs:
  - Groupe carboxyle et nomenclature
  - Chlorures d’acyle, anhydrides, esters, amides
  - Estérification et saponification
  - Polyesters et polyamides
partie: Chimie organique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre referme la chaîne d’oxydation (alcool → aldéhyde → **acide**) et introduit les **dérivés de l’acide** : une famille de réactions à schémas fixes. Le BAC y puise : la nomenclature **-oïque**, l’ionisation ($Ka$, $pK_a$), la différence entre **estérification** (réversible) et **saponification** (irréversible), et les questions sur les **polymères** (polyesters, polyamides). C’est aussi le chapitre du savon et du textile — des exemples qui parlent aux candidats.

:::

## Groupe carboxyle et nomenclature

:::definition Acide carboxylique
Un **acide carboxylique** contient le groupe **carboxyle** $-COOH$ (ou $-CO_2H$) : un carbonyle $C=O$ et un hydroxyle $-OH$ sur le même carbone.

Formule générale : $RCOOH$ ; acides saturés : $C_nH_{2n+1}COOH$.
:::

:::formule Nomenclature
1. Nom de l’acide correspondant + terminaison **-oïque**.
2. L’acide à un carbone : **acide méthanoïque** (HCOOH) ; deux carbones : **acide éthanoïque** ($CH_3COOH$).

| Nom usuel | Formule | Nom IUPAC |
| --- | --- | --- |
| acide formique | HCOOH | méthanoïque |
| acide acétique | $CH_3COOH$ | éthanoïque |
| acide propionique | $CH_3CH_2COOH$ | propanoïque |
| acide benzoïque | $C_6H_5COOH$ | benzène carboxylique |

Le **vinaigre** est une solution aqueuse d’acide éthanoïque (4 à 8 %).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le O du carbone carboxyle : $COOH$ et non $COH$ (ce serait un aldéhyde).
2. Écrire « acide acétique » quand la question exige le nom IUPAC (éthanoïque).
3. Confondre carboxyle $-COOH$ et carbonyle $C=O$ (fonction distincte).
:::

## Acidité : ionisation et réactions

:::formule Ionisation dans l’eau
Les acides carboxyliques sont des **acides faibles** :

$$
\boxed{RCOOH \rightleftharpoons RCOO^- + H^+}
$$

$$
K_a = \frac{[RCOO^-][H^+]}{[RCOOH]}
\qquad
pK_a = -\log K_a
$$

Acide éthanoïque : $pK_a = 4{,}75$ ($K_a = 1{,}8 \times 10^{-5}$) → $pH$ d’une solution à 0,1 mol·L$^{-1}$ d’environ 2,9.
:::

:::formule Réactions acido-basiques
| Réactif | Produit | Utilité |
| --- | --- | --- |
| $Na$ | sel carboxylate + $H_2\uparrow$ | test |
| $NaOH$ | sel + $H_2O$ (neutrisation) | dosage |
| $NaHCO_3$ | sel + $H_2O$ + $CO_2\uparrow$ | **test différentiel** |
| $NH_3$ | sel d’ammonium puis amide (chauffage) | préparation |

$$
CH_3COOH + NaHCO_3 \rightarrow CH_3COONa + H_2O + CO_2\uparrow
$$

Le **dégagement de $CO_2$** (effervescence) est le test de la fonction acide carboxylique : les phénols, eux, ne réagissent pas avec le bicarbonate.
:::

:::remarque Les sels carboxylates
Les sels $RCOO^-Na^+$ sont les formes **déprotonées** des acides : bien plus solubles dans l’eau (l’ion carboxylate est hydrophile). C’est pourquoi un médicament acide est souvent administré sous forme de sel de sodium.
:::

:::methode Calculer le pH d’un acide faible
1. Écrire l’ionisation ; poser $x = [H^+]$.
2. Si $K_a \ll C_0$ : $[RCOOH]_{\text{éq}} \approx C_0$ et $x \approx \sqrt{K_a C_0}$.
3. $pH = -\log x$ ; vérifier $x \ll C_0$.
4. Si $K_a$ n’est pas négligeable devant $C_0$ : résoudre $x^2/(C_0 - x) = K_a$.
:::

## Dérivés de l’acide carboxylique

:::formule Les quatre dérivés
Les dérivés s’obtiennent en remplaçant le $-OH$ du carboxyle par un autre groupement $Z$ :

| Dérivé | Formule | Groupe $Z$ |
| --- | --- | --- |
| **Chlorure d’acyle** | $RCOCl$ | $-Cl$ |
| **Anhydride** | $(RCO)_2O$ | $-OCOR$ |
| **Ester** | $RCOOR'$ | $-OR'$ |
| **Amide** | $RCONH_2$ | $-NH_2$ |
:::

:::formule Réactivité décroissante
$$
\boxed{\text{Chlorure d’acyle} > \text{anhydride} > \text{ester} > \text{amide}}
$$

Plus le groupe $Z$ est **éjecteur d’électrons**, plus le dérivé est réactif (hydrolysable). Le chlorure d’acyle est le plus réactif ; l’amide, le plus stable — d’où sa présence dans les protéines.
:::

:::formule Formation et hydrolyse des dérivés
| Dérivé | Formation | Hydrolyse |
| --- | --- | --- |
| $RCOCl$ | $RCOOH + SOCl_2$ (ou $PCl_5$) | $RCOCl + H_2O \rightarrow RCOOH + HCl$ |
| Ester | estérification (acide + alcool) | saponification |
| Amide | ester + $NH_3$, chauffage | acide ou base + $\Delta$ → acide + $NH_4^+$ |
:::

:::remarque Le chlorure d’acyle, le plus utile au BAC
$RCOCl$ réagit avec tout nucléophile :
- + alcool $R'OH$ → **ester** + $HCl$ ;
- + amine $R''NH_2$ → **amide** + $HCl$ ;
- + eau → acide + $HCl$.

C’est le « couteau suisse » de synthèse : on prépare un ester ou un amide sans attendre l’équilibre lent de l’estérification.
:::

## Estérification et saponification

:::formule Estérification (rappel)
$$
RCOOH + R'OH \underset{\Delta}{\overset{H_2SO_4}{\rightleftharpoons}} RCOOR' + H_2O
$$

Réaction **réversible**, catalysée par l’acide ; le rendement augmente si l’on retire l’eau.
:::

:::formule Saponification
L’hydrolyse basique d’un ester est **irréversible** :

$$
\boxed{RCOOR' + NaOH \rightarrow RCOO^-Na^+ + R'OH}
$$

- On chauffe un ester avec une solution de soude : il disparaît au profit du **sel carboxylate** (savon) et de l’alcool.
- L’irréversibilité vient de la formation de l’ion carboxylate très stable : le déplacement de Le Châtelier tire l’équilibre vers la droite.
:::

:::exemple Savonnerie
Les graisses sont des **esters** de la glycérine et d’acides gras (palmitique, oléique). Leur saponification :
$$
\text{graisse} + 3\,NaOH \rightarrow 3\,RCOO^-Na^+ + \text{glycérine}
$$

Les sels d’acides gras à longue chaîne sont les **savons** : leur partie hydrophobe attache la graisse, leur partie hydrophile emporte le mélange dans l’eau.
:::

:::piege « Estérification et saponification sont inverses »
Presque : la saponification n’est **pas** la simple réverse de l’estérification acide, car elle produit un sel d’acide (ion carboxylate) et non l’acide libre. La réaction ne peut donc pas revenir en arrière : elle est **totale**.
:::

## Amides et polymères

:::formule Amides
$$
RCOOH + R'NH_2 \xrightarrow{\Delta} RCONHR' + H_2O
$$

L’amide porte la fonction $-CONH-$ : c’est le **liaison peptidique** des protéines (amide entre un acide aminé et un autre). L’hydrolyse des amides (acide ou base + chauffage) redonne l’acide et l’amine — c’est le principe de la digestion des protéines.
:::

:::formule Polymères de condensation
| Polymère | Monomères | Fonction créée |
| --- | --- | --- |
| **Polyester (PET)** | acide téréphtalique + éthylène-glycol | ester |
| **Polyamide (nylon 6,6)** | acide adipique + hexaméthylènediamine | amide |
| **Kevlar** | acide téréphtalique + paraphénylènediamine | amide |

Réaction de **condensation** : les monomères s’accordent en libérant de l’eau, avec formation d’une très longue chaîne $-[\,COO-\,]_n$ ou $-[\,CONH-\,]_n$.
:::

:::remarque Polycondensation et déchets
Les polyesters et polyamides sont **non biodégradables** : leur accumulation pose un problème mondial. Les sacs en polyéthylène et bouteilles PET jetés font partie des déchets urbains des grandes villes sénégalaises ; le recyclage (transformation en fibres textiles) et la réduction à la source sont les voies suivies, en lien avec la **loi anti-gaspillage** et les opérations de salubrité.
:::

:::remarque Au Sénégal
- **Savonnerie** artisanale : saponification d’huiles végétales locales (palme, karité, nouba) par la soude — tradition répandue dans tout le pays.
- **Biodiesel** : la **transestérification** des huiles végétales (arachide, jatropha) par le méthanol donne des **esters méthyliques** + glycérine, carburant promu pour remplacer le gazole.
- **Textiles** : polyester et nylon des tissus transformés localement ; le PET des bouteilles d’eau minérale.
:::

## Ce qu’il faut retenir

- Acide carboxylique : $-COOH$, suffixe **-oïque** (éthanoïque = acétique).
- Acide **faible** : $RCOOH \rightleftharpoons RCOO^- + H^+$ ; $K_a$, $pK_a$ ; test au $NaHCO_3$ ($CO_2\uparrow$).
- Dérivés : chlorure d’acyle, anhydride, ester, amide ; réactivité décroissante dans cet ordre.
- Estérification : réversible, catalyse $H_2SO_4$, ester + eau.
- Saponification : ester + $NaOH$ → sel carboxylate (savon) + alcool, **irréversible**.
- Amide : fonction $-CONH-$ ; hydrolyse → acide + amine (liaison peptidique).
- Polymères : polyesters (PET) et polyamides (nylon, Kevlar) par **polycondensation** avec perte d’eau.
- Applications : savons, biodiesel (transestérification), textiles, plastiques.
