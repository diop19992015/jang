---
titre: Sujet type BAC — Tableau de coûts et décision de production
difficulte: 3
type: bac
annee: 2023
indices:
  - Identifie le coût fixe à production nulle avant tout calcul.
  - Calcule $CM$ puis $Cm$ ligne à ligne et présente-les dans un tableau.
  - Compare la recette marginale au coût marginal pour justifier la décision.
---

## Énoncé

Document tiré d’un sujet de BAC.

Une entreprise agroalimentaire de Thiès transforme le manioc. Le prix de vente de ses produits est de **5 000 FCFA l’unité** et ses coûts sont les suivants :

| Quantité (unités) | Coût total (FCFA) |
| --- | --- |
| 0 | 400 000 |
| 50 | 550 000 |
| 100 | 680 000 |
| 150 | 790 000 |
| 200 | 900 000 |
| 250 | 1 030 000 |

**Partie A — Analyse des coûts (5 points)**

1. Définir coût fixe, coût variable et coût moyen.

2. Identifier le coût fixe de l’entreprise. Calculer le coût moyen pour chaque niveau de production et présenter les résultats dans un tableau.

3. Calculer le coût marginal entre chaque niveau de production et interpréter son évolution.

**Partie B — Recettes, profit et décision (5 points)**

4. Calculer la recette totale, la recette moyenne et le profit pour chaque niveau. Déterminer la quantité qui maximise le profit.

5. Justifier la décision de l’entreprise à l’aide de la comparaison entre recette marginale et coût marginal, et conclure sur la rentabilité du secteur pour cette entreprise.

## Solution

**Partie A**

**1.** Le **coût fixe** est la part des dépenses qui ne varie pas avec la production : elle est supportée même si l’entreprise ne produit rien (loyer, assurances, impôts). Le **coût variable** est la part qui augmente avec la quantité produite (matières premières, énergie, main-d’œuvre). Le **coût moyen** est le coût total rapporté à la quantité produite : $CM = CT / Q$ ; il exprime le coût d’une unité.

**2.** Le coût fixe est le coût total à production nulle : $CF = 400\,000$ FCFA.

| $Q$ | $CT$ (FCFA) | $CM = CT/Q$ (FCFA/unité) |
| --- | --- | --- |
| 50 | 550 000 | 11 000 |
| 100 | 680 000 | 6 800 |
| 150 | 790 000 | 5 267 (environ) |
| 200 | 900 000 | 4 500 |
| 250 | 1 030 000 | 4 120 |

Le coût moyen **baisse régulièrement** : c’est la dilution des coûts fixes sur un volume croissant.

**3.** $Cm = \Delta CT / \Delta Q$, avec $\Delta Q = 50$ à chaque passage :

| Passage | $\Delta CT$ | $Cm$ (FCFA/unité) |
| --- | --- | --- |
| 0 → 50 | 150 000 | 3 000 |
| 50 → 100 | 130 000 | 2 600 |
| 100 → 150 | 110 000 | 2 200 |
| 150 → 200 | 110 000 | 2 200 |
| 200 → 250 | 130 000 | 2 600 |

Interprétation : le coût marginal **décroît** d’abord (2 200 FCFA au minimum, entre 100 et 200 unités), puis **recommence à monter** (2 600 FCFA au-delà de 200). C’est le comportement classique : les rendements d’abord croissants (meilleure utilisation des capacités) puis décroissants (surcharge, heures supplémentaires).

**Partie B**

**4.** Le prix étant unique, la recette moyenne est égale au prix : $Rmoy = 5\,000$ FCFA/unité. La recette marginale vaut donc aussi 5 000 FCFA pour chaque unité supplémentaire. Recette totale et profit :

| $Q$ | $RT = 5\,000 \times Q$ | $CT$ | $\pi = RT - CT$ |
| --- | --- | --- | --- |
| 0 | 0 | 400 000 | −400 000 |
| 50 | 250 000 | 550 000 | −300 000 |
| 100 | 500 000 | 680 000 | −180 000 |
| 150 | 750 000 | 790 000 | −40 000 |
| 200 | 1 000 000 | 900 000 | **+ 100 000** |
| 250 | 1 250 000 | 1 030 000 | **+ 220 000** |

Le profit est **maximal à 250 unités** : 220 000 FCFA. (Si le tableau s’était arrêté à un niveau où le profit décroissait, c’est ce niveau-là qui aurait été optimal.)

**5.** La recette marginale vaut 5 000 FCFA. Comparaison avec le coût marginal :
- à 250 unités, $Cm = 2\,600 < 5\,000 = Rmarg$ : l’unité supplémentaire rapporte davantage qu’elle ne coûte → elle **augmente** le profit ;
- le profit serait donc encore accru si l’entreprise produisait davantage, **tant que** $Cm < 5\,000$.

La règle de décision est donc respectée : produire tant que $Rmarg \geq Cm$. Par ailleurs, à 250 unités le coût moyen (4 120 FCFA) est **inférieur** au prix de vente (5 000 FCFA) : l’entreprise est **rentable** — elle couvre l’intégralité de ses coûts et dégage une marge de 880 FCFA par unité en moyenne. Le secteur agroalimentaire du manioc est donc **rentable** pour cette entreprise à ce niveau de production, et elle a intérêt à étendre sa capacité tant que le coût marginal reste sous le prix.

:::formule Barème proposé
| Partie | Question | Points |
| --- | --- | --- |
| A | Définitions | 1,5 |
| A | Coût fixe + tableau des coûts moyens | 1,5 |
| A | Coûts marginaux et interprétation | 2 |
| B | Recettes et profit (tableau + optimum) | 2,5 |
| B | Justification $Rmarg$ vs $Cm$ + conclusion | 2,5 |
| **Total** | | **10** |
:::

:::remarque Ce que le correcteur attend
Un **tableau de calculs complet** avec unités, l’identification du coût fixe à production nulle, le comportement du coût marginal (décroissant puis croissant) et la décision justifiée par $Rmarg$ vs $Cm$. Un résultat chiffré sans interprétation économique vaut la moitié des points.
:::
