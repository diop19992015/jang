---
titre: Le plan comptable, le journal et le grand livre
accroche: Les classes du SYSCOHADA, l’enregistrement au journal, le report au grand livre et la balance de vérification.
series: STEG
ordre: 3
duree: 45
demo: false
statut: publie
partie: Initiation à la comptabilité
objectifs:
  - Connaître les neuf classes du plan comptable SYSCOHADA
  - Enregistrer une opération au journal
  - Reporter les écritures au grand livre
  - Établir une balance de vérification
prerequis:
  - Les flux et les comptes
---

## Le plan comptable SYSCOHADA

Chaque compte porte un **numéro**. Le premier chiffre indique sa **classe**.

| Classe | Contenu | Exemples |
| --- | --- | --- |
| 1 | Ressources durables | 101 Capital social, 162 Emprunts |
| 2 | Actif immobilisé | 22 Terrains, 24 Matériel, 245 Matériel de transport |
| 3 | Stocks | 31 Marchandises, 32 Matières premières |
| 4 | Tiers | 401 Fournisseurs, 411 Clients, 44 État |
| 5 | Trésorerie | 521 Banques, 571 Caisse |
| 6 | Charges des activités ordinaires | 601 Achats de marchandises, 622 Locations, 661 Rémunérations |
| 7 | Produits des activités ordinaires | 701 Ventes de marchandises, 706 Services vendus |
| 8 | Autres charges et produits (HAO) | 812 Valeurs comptables des cessions, 822 Produits des cessions |
| 9 | Comptabilité analytique | |

:::remarque Bilan et compte de résultat
Les classes **1 à 5** alimentent le **bilan** ; les classes **6 à 8** alimentent le **compte de résultat**.
:::

## Le journal

:::definition Journal
Le **journal** enregistre les opérations **jour après jour**, dans l’ordre chronologique. Chaque enregistrement est une **écriture** : date, comptes débités, comptes crédités, libellé, montants.
:::

:::exemple Écriture au journal
Le 5 mars, achat de marchandises au fournisseur GUEYE pour 400 000 F, à crédit.

| Date | Débit | Crédit | Libellé | Débit | Crédit |
| --- | --- | --- | --- | --- | --- |
| 05/03 | 601 Achats de marchandises | | Facture GUEYE | 400 000 | |
| | | 401 Fournisseurs | | | 400 000 |
:::

## Le grand livre

:::definition Grand livre
Le **grand livre** regroupe **tous les comptes** de l’entreprise. Chaque ligne du journal est **reportée** dans le compte concerné, au même côté (débit ou crédit).
:::

## La balance

:::definition Balance de vérification
La **balance** est un tableau qui reprend, pour chaque compte, le total des débits, le total des crédits et le solde. Elle permet de **vérifier** que la partie double a été respectée.
:::

:::formule Contrôles de la balance
$$
\sum \text{Débits} = \sum \text{Crédits} \qquad \sum \text{Soldes débiteurs} = \sum \text{Soldes créditeurs}
$$
:::

:::piege Ce que la balance ne détecte pas
Une balance équilibrée ne prouve pas l’absence d’erreurs : une écriture oubliée, ou passée dans un **mauvais compte** du bon côté, laisse la balance équilibrée.
:::

:::erreur Erreurs classiques
- Inverser débit et crédit lors du report au grand livre.
- Oublier le libellé et la date d’une écriture.
- Confondre la classe 6 (charges) et la classe 7 (produits).
:::
