---
titre: Les coûts partiels et le seuil de rentabilité
accroche: Charges fixes et variables, marge sur coût variable, seuil de rentabilité, point mort, marge et indice de sécurité, levier opérationnel.
series: STEG
ordre: 4
duree: 45
coefficient: 6
demo: false
statut: publie
partie: Comptabilité analytique
objectifs:
  - Classer les charges en charges variables et charges fixes
  - Présenter un compte de résultat différentiel
  - Calculer le seuil de rentabilité en valeur et en quantité, et le point mort
  - Calculer la marge de sécurité, l’indice de sécurité et le levier opérationnel
prerequis:
  - Les pourcentages
  - La méthode des coûts complets
---

:::remarque À quoi ça sert au BAC ?
Le **seuil de rentabilité** est une question classique de gestion prévisionnelle : à partir de quel chiffre d’affaires l’entreprise cesse-t-elle de perdre de l’argent ? Le calcul est court, mais le **tableau de résultat différentiel** doit être présenté proprement.
:::

## Charges variables et charges fixes

:::definition Charge variable
Une **charge variable** évolue avec l’activité : matières consommées, commissions sur ventes, emballages. Son montant **par unité** est à peu près constant.
:::

:::definition Charge fixe
Une **charge fixe** (ou charge de structure) ne dépend pas de l’activité sur une période donnée : loyer, amortissements, salaires fixes, assurances.
:::

La méthode des **coûts partiels** n’impute aux produits que les charges **variables** : elle mesure ce que chaque vente rapporte pour couvrir les charges fixes.

## Le compte de résultat différentiel

:::formule Marge sur coût variable et résultat
$$
\text{MCV} = \text{CA} - \text{Charges variables}
\qquad
\text{Résultat} = \text{MCV} - \text{Charges fixes}
$$
$$
\text{Taux de MCV} = \frac{\text{MCV}}{\text{CA}}
$$
:::

:::exemple Tableau de résultat différentiel
| Éléments | Montant | % du CA |
| --- | --- | --- |
| Chiffre d’affaires | 12 000 000 | 100 % |
| − Charges variables | 7 200 000 | 60 % |
| **Marge sur coût variable** | **4 800 000** | **40 %** |
| − Charges fixes | 3 600 000 | |
| **Résultat** | **1 200 000** | |
:::

## Le seuil de rentabilité

:::definition Seuil de rentabilité
Le **seuil de rentabilité** (SR) est le chiffre d’affaires pour lequel le résultat est **nul** : la marge sur coût variable couvre exactement les charges fixes.
:::

:::formule Seuil de rentabilité
$$
\text{SR (en valeur)} = \frac{\text{Charges fixes}}{\text{Taux de MCV}}
\qquad
\text{SR (en quantité)} = \frac{\text{Charges fixes}}{\text{MCV unitaire}}
$$
:::

:::exemple Calcul
$\text{SR} = \dfrac{3\,600\,000}{0{,}40} = 9\,000\,000$ F. Au-delà de 9 000 000 F de chiffre d’affaires, l’entreprise est bénéficiaire.
:::

## Le point mort

:::definition Point mort
Le **point mort** est la **date** à laquelle le seuil de rentabilité est atteint, si les ventes sont régulières sur l’année.
:::

:::formule Point mort (ventes régulières sur 12 mois)
$$
\text{Point mort} = \frac{\text{SR}}{\text{CA annuel}} \times 12 \text{ mois}
$$
:::

:::exemple Date
$\dfrac{9\,000\,000}{12\,000\,000} \times 12 = 9$ mois : le seuil est atteint le **30 septembre** (exercice commençant le 1er janvier).
:::

:::piege Ventes saisonnières
Si les ventes ne sont pas régulières, on ne peut pas utiliser la formule : on cumule les chiffres d’affaires mois par mois jusqu’à atteindre le seuil, puis on interpole dans le mois concerné.
:::

## Sécurité et risque

:::formule Marge et indice de sécurité
$$
\text{Marge de sécurité} = \text{CA} - \text{SR}
\qquad
\text{Indice de sécurité} = \frac{\text{Marge de sécurité}}{\text{CA}}
$$
:::

L’indice de sécurité indique de combien le chiffre d’affaires peut baisser avant que l’entreprise ne soit en perte. Avec 3 000 000 F de marge de sécurité sur 12 000 000 F de CA, l’indice est de 25 %.

:::formule Levier opérationnel
$$
\text{Levier opérationnel} = \frac{\text{MCV}}{\text{Résultat}}
$$
:::

Un levier de 4 signifie qu’une hausse de 10 % du chiffre d’affaires entraîne une hausse de 40 % du résultat. Plus le levier est élevé, plus l’entreprise est **sensible** aux variations de son activité : c’est un indicateur de **risque d’exploitation**.

:::erreur Erreurs classiques
- Diviser les charges fixes par la MCV **totale** au lieu du **taux** de MCV.
- Exprimer le taux de MCV en pourcentage dans la division ($3\,600\,000 / 40$) : utilise $0{,}40$.
- Donner le point mort en mois sans le convertir en **date**.
:::
