---
titre: Les régularisations et les états financiers
accroche: Charges et produits constatés d’avance, charges à payer, produits à recevoir ; bilan et compte de résultat du SYSCOHADA.
series: STEG
ordre: 5
duree: 50
demo: false
statut: publie
partie: Travaux de fin d’exercice
objectifs:
  - Appliquer le principe d’indépendance des exercices
  - Enregistrer charges et produits constatés d’avance, charges à payer et produits à recevoir
  - Présenter un bilan et un compte de résultat simplifiés selon le SYSCOHADA
prerequis:
  - Les travaux d’inventaire (amortissements, stocks, dépréciations)
---

## Le principe d’indépendance des exercices

Chaque exercice ne doit supporter **que** les charges et les produits qui le concernent, quelle que soit la date de paiement ou de facturation. En fin d’exercice, on **régularise** donc les charges et produits mal rattachés.

## Les quatre régularisations

:::definition Charges constatées d’avance (476)
Une charge **enregistrée** en N mais qui concerne en partie **N+1**. On retire la part de N+1 : débit 476, crédit du compte de charge.
:::

:::definition Produits constatés d’avance (477)
Un produit **enregistré** en N mais qui concerne en partie **N+1**. On retire la part de N+1 : débit du compte de produit, crédit 477.
:::

:::definition Charges à payer
Une charge qui concerne **N** mais dont la facture n’est **pas encore reçue** (ou qui n’est pas encore payée). Débit du compte de charge, crédit d’un compte de dette : 408 Fournisseurs, factures non parvenues ; 4281 dettes provisionnées pour congés payés, etc.
:::

:::definition Produits à recevoir
Un produit qui concerne **N** mais **pas encore facturé**. Débit 418 Clients, factures à établir, crédit du compte de produit.
:::

:::exemple Loyer payé d’avance
Le 1er octobre N, l’entreprise paie 600 000 F de loyer pour six mois (octobre à mars). Au 31 décembre, trois mois concernent N+1 : $600\,000 \times 3/6 = 300\,000$ F.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 476 Charges constatées d’avance | | 300 000 |
| | 622 Locations et charges locatives | 300 000 |
:::

:::exemple Facture d’électricité non reçue
La consommation de décembre est estimée à 85 000 F HT ; la facture arrivera en janvier.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 605 Autres achats (électricité) | | 85 000 |
| | 408 Fournisseurs, factures non parvenues | 85 000 |
:::

:::remarque Contre-passation
Au début de l’exercice suivant, on **contre-passe** (inverse) ces écritures pour que la charge ou le produit soit enregistré dans le bon exercice quand la facture ou le paiement arrive.
:::

## Les états financiers du SYSCOHADA

Le **SYSCOHADA**, système comptable commun aux pays de l’OHADA dont le Sénégal, impose des **états financiers annuels** : bilan, compte de résultat, tableau des flux de trésorerie et notes annexes.

:::definition Bilan
Photographie du **patrimoine** à la date de clôture.
- **Actif** : actif immobilisé (valeurs nettes), actif circulant (stocks, créances), trésorerie actif.
- **Passif** : capitaux propres (capital, réserves, **résultat net**), dettes financières, passif circulant (fournisseurs, dettes fiscales et sociales), trésorerie passif.
:::

:::definition Compte de résultat
**Film** de l’activité de l’exercice : produits et charges classés **par nature**. Il dégage les soldes intermédiaires jusqu’au **résultat net**.
:::

:::formule Lien entre les deux états
$$
\text{Résultat net} = \text{Produits} - \text{Charges}
$$
Le même résultat apparaît au **compte de résultat** et dans les **capitaux propres** du bilan, qui reste équilibré :
$$
\text{Total actif} = \text{Total passif}
$$
:::

:::erreur Erreurs classiques
- Inverser charges constatées d’avance (476, à l’actif) et produits constatés d’avance (477, au passif).
- Calculer le prorata sur 12 mois quand la période couverte est différente.
- Oublier que le résultat de l’exercice figure aussi au **passif** du bilan.
:::
