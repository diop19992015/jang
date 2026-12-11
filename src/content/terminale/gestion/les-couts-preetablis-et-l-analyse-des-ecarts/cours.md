---
titre: Les coûts préétablis et l’analyse des écarts
accroche: Fiche de coût standard, coût préétabli adapté à la production réelle, écarts sur matières, main-d’œuvre et charges indirectes.
series: STEG
ordre: 3
duree: 55
coefficient: 6
demo: false
statut: publie
partie: Comptabilité analytique
source: https://officedubac.sn/wp-content/uploads/2025/10/GCF-GP1-R-2025.pdf
objectifs:
  - Établir une fiche de coût unitaire préétabli
  - Calculer le coût préétabli de la production réelle et l’écart global
  - Décomposer les écarts sur matières et sur main-d’œuvre directe
  - Décomposer l’écart sur charges indirectes en écarts sur budget, sur activité et sur rendement
prerequis:
  - La méthode des coûts complets
  - Coûts de revient et résultat analytique
---

:::remarque À quoi ça sert au BAC ?
Le dossier « coûts préétablis » revient très souvent : remplir une **fiche de coût**, un **tableau comparatif** réel / préétabli, puis **analyser les écarts**. Les formules sont toujours les mêmes ; la difficulté est de prendre la bonne quantité de référence.
:::

## Coût préétabli, coût réel, écart

:::definition Coût préétabli
Un **coût préétabli** (ou standard) est un coût calculé **à l’avance**, à partir de normes techniques (quantités) et de prix prévus. Il sert d’objectif et de base de contrôle.
:::

:::definition Écart
Un **écart** est la différence entre un coût **réel** et un coût **préétabli** :
$$
\text{Écart} = \text{Coût réel} - \text{Coût préétabli}
$$
Un écart **positif** est **défavorable** (on a dépensé plus que prévu) ; un écart **négatif** est **favorable**.
:::

:::piege La règle d’or
On compare le coût réel au coût préétabli de la **production réelle**, jamais à celui de la production prévue. Si l’entreprise a produit 900 unités au lieu de 1 000, le coût préétabli de référence est celui de **900 unités**.
:::

## La fiche de coût unitaire préétabli

:::exemple Fiche de coût d’un produit
| Éléments | Quantité | Prix unitaire | Montant |
| --- | --- | --- | --- |
| Matière | 2 kg | 500 | 1 000 |
| MOD | 0,5 h | 2 000 | 1 000 |
| Charges indirectes de l’atelier | 0,5 h | 1 200 | 600 |
| **Coût unitaire préétabli** | | | **2 600** |
:::

## Les écarts sur charges directes

Notations : $Q$ quantité, $P$ prix ; indice $r$ pour réel, $p$ pour préétabli (adapté à la production réelle).

:::formule Écart sur matières
$$
\text{Écart sur quantité} = (Q_r - Q_p) \times P_p
\qquad
\text{Écart sur prix} = (P_r - P_p) \times Q_r
$$
La somme des deux redonne l’écart global sur matières : $Q_r P_r - Q_p P_p$.
:::

:::formule Écart sur main-d’œuvre directe
$$
\text{Écart sur temps} = (T_r - T_p) \times \text{Taux}_p
\qquad
\text{Écart sur taux} = (\text{Taux}_r - \text{Taux}_p) \times T_r
$$
:::

:::methode Interpréter
- Un écart sur **quantité** ou sur **temps** relève de la **production** : gaspillage, rendement des ouvriers, qualité de la matière.
- Un écart sur **prix** ou sur **taux** relève des **achats** ou de la **gestion du personnel** : hausse des cours, heures supplémentaires.
:::

## L’écart sur charges indirectes

Les charges indirectes d’un atelier comprennent une partie **fixe** et une partie **variable**. Le coût de l’unité d’œuvre préétabli est calculé pour l’**activité normale**.

:::definition Budget flexible
Le **budget flexible** donne le montant prévu des charges indirectes pour **n’importe quel niveau d’activité** $A$ :
$$
\text{Budget flexible}(A) = \text{Charges fixes} + \text{Coût variable par UO} \times A
$$
:::

Notations : $A_r$ activité réelle (heures réellement travaillées), $A_p$ activité préétablie pour la production réelle, $\text{CUO}_p$ coût préétabli de l’unité d’œuvre.

:::formule Décomposition en trois écarts
$$
\text{Écart sur budget} = \text{Coût réel} - \text{Budget flexible}(A_r)
$$
$$
\text{Écart sur activité} = \text{Budget flexible}(A_r) - A_r \times \text{CUO}_p
$$
$$
\text{Écart sur rendement} = (A_r - A_p) \times \text{CUO}_p
$$
Leur somme redonne l’écart global : $\text{Coût réel} - A_p \times \text{CUO}_p$.
:::

:::methode Lire les trois écarts
- **Budget** : l’atelier a-t-il dépensé plus que prévu pour l’activité qu’il a eue ?
- **Activité** : coût de la **sous-activité** (activité inférieure à la normale, les charges fixes sont mal absorbées) ou gain de suractivité.
- **Rendement** : l’atelier a-t-il utilisé plus d’heures que la norme pour la production obtenue ?
:::

:::erreur Erreurs classiques
- Comparer au coût préétabli de la production **prévue**.
- Multiplier l’écart sur quantité par le prix **réel** (c’est le prix **préétabli**).
- Oublier de dire si l’écart est **favorable** ou **défavorable**.
:::
