---
titre: Coûts de revient et résultat analytique
accroche: Coût d’achat, CUMP, coût de production, en-cours, déchets et sous-produits, coût de revient et résultat.
series: STEG
ordre: 2
duree: 55
coefficient: 6
demo: false
statut: publie
partie: Comptabilité analytique
source: https://officedubac.sn/wp-content/uploads/2025/10/GCF-GP1-R-2025.pdf
objectifs:
  - Calculer le coût d’achat des matières et tenir un inventaire permanent au CUMP
  - Calculer le coût de production en tenant compte des en-cours, déchets et sous-produits
  - Calculer le coût de revient et le résultat analytique de chaque produit
  - Présenter un schéma technique quantifié
prerequis:
  - La méthode des coûts complets (tableau de répartition, coût de l’unité d’œuvre)
---

:::remarque À quoi ça sert au BAC ?
Après le tableau de répartition, le sujet enchaîne les tableaux de **coût d’achat**, d’**inventaire permanent**, de **coût de production**, de **coût de revient** et de **résultat analytique**. Chaque tableau a une présentation attendue : colonnes Quantité, Prix unitaire, Montant.
:::

## La hiérarchie des coûts

:::formule Du fournisseur au client
$$
\text{Coût d'achat} \rightarrow \text{Coût de production} \rightarrow \text{Coût de revient} \rightarrow \text{Résultat analytique}
$$
:::

Commence toujours par un **schéma technique quantifié** : un dessin des flux (matières → ateliers → produits → ventes) avec les quantités. Il évite d’oublier une étape.

## Le coût d’achat des matières

:::formule Coût d’achat
$$
\text{Coût d'achat} = \text{Prix d'achat} + \text{Frais d'achat directs} + \text{Charges du centre Approvisionnement imputées}
$$
:::

:::exemple Coût d’achat
Achats : 4 000 kg à 500 F. Centre approvisionnement : 30 F par kg acheté.

| Éléments | Quantité | Prix unitaire | Montant |
| --- | --- | --- | --- |
| Prix d’achat | 4 000 | 500 | 2 000 000 |
| Centre approvisionnement | 4 000 | 30 | 120 000 |
| **Coût d’achat** | **4 000** | **530** | **2 120 000** |
:::

## L’inventaire permanent et le CUMP

Les matières entrent en stock au coût d’achat et sortent à un coût d’évaluation. La méthode la plus courante au BAC est le **coût unitaire moyen pondéré (CUMP)** de fin de période.

:::formule CUMP de fin de période
$$
\text{CUMP} = \frac{\text{Valeur du stock initial} + \text{Coût d'achat des entrées}}{\text{Quantité du stock initial} + \text{Quantité entrée}}
$$
:::

:::exemple Inventaire permanent de la matière M
Stock initial : 1 000 kg à 480 F, soit 480 000 F. Entrées : 4 000 kg pour 2 120 000 F.

$$
\text{CUMP} = \frac{480\,000 + 2\,120\,000}{1\,000 + 4\,000} = \frac{2\,600\,000}{5\,000} = 520 \text{ F le kg}
$$

Sorties : 3 500 kg à 520 F = 1 820 000 F. Stock final : 1 500 kg à 520 F = 780 000 F.
:::

:::piege Différence d’inventaire
Si le stock réel (inventaire physique) diffère du stock théorique, l’écart est un **mali** (stock réel inférieur) ou un **boni** (stock réel supérieur). On l’évalue au CUMP et on l’intègre au résultat analytique : le mali le diminue, le boni l’augmente.
:::

## Le coût de production

:::formule Coût de production
$$
\text{Coût de production} = \text{Matières consommées} + \text{MOD} + \text{Charges des ateliers imputées} + \text{En-cours initial} - \text{En-cours final}
$$
:::

:::definition En-cours
Les **en-cours** sont des produits commencés mais non terminés à la fin de la période. L’en-cours initial s’ajoute au coût (il est terminé pendant la période) ; l’en-cours final se retranche (il n’est pas encore un produit fini).
:::

:::definition Déchets et rebuts
- **Déchets sans valeur** : leurs **frais d’évacuation** s’**ajoutent** au coût de production.
- **Déchets vendables** : leur **valeur nette** (prix de vente − frais de traitement ou de distribution) se **retranche** du coût de production.
:::

:::definition Sous-produit
Un **sous-produit** est un produit secondaire obtenu en même temps que le produit principal. Si son coût n’est pas calculable directement, on l’évalue à partir de son **prix de vente probable** : on retire le bénéfice normal et les frais de distribution. Cette valeur se **retranche** du coût de production du produit principal.
:::

:::formule Coût d’un sous-produit évalué par le prix de vente
$$
\text{Coût de production} = \text{Prix de vente} - \text{Bénéfice} - \text{Frais de distribution}
$$
:::

## Le coût de revient et le résultat analytique

:::formule Coût de revient
$$
\text{Coût de revient} = \text{Coût de production des produits vendus} + \text{Coût de distribution}
$$
:::

:::formule Résultat analytique
$$
\text{Résultat analytique} = \text{Chiffre d'affaires} - \text{Coût de revient}
$$
:::

Les produits vendus sortent du stock de produits finis à leur **CUMP** : on tient donc aussi un inventaire permanent des produits finis.

:::methode Le résultat analytique global et la concordance
Le **résultat analytique global** est la somme des résultats des produits, corrigée des différences d’inventaire. La **concordance** vérifie qu’il redonne le résultat de la comptabilité générale :
$$
\text{Résultat CG} = \text{Résultat analytique} + \text{Charges supplétives} - \text{Charges non incorporables} + \text{Produits non incorporés}
$$
Les charges supplétives ont **diminué** le résultat analytique sans exister en comptabilité générale : on les rajoute. Les charges non incorporables n’ont **pas** été prises en compte en analytique : on les retire.
:::

:::erreur Erreurs classiques
- Valoriser les sorties de matières au coût d’achat de la période au lieu du **CUMP**.
- Oublier les en-cours, ou les additionner dans le mauvais sens.
- Ajouter la valeur des déchets vendables au lieu de la **retrancher**.
- Calculer le coût de revient sur la quantité **produite** au lieu de la quantité **vendue**.
:::
