---
titre: Les stocks, les créances douteuses et les provisions
accroche: Travaux d’inventaire : variation des stocks, dépréciation des stocks et des créances, créances irrécouvrables et provisions pour risques.
series: STEG
ordre: 4
duree: 50
demo: false
statut: publie
partie: Travaux de fin d’exercice
objectifs:
  - Enregistrer la variation des stocks en inventaire intermittent
  - Constater la dépréciation d’un stock
  - Traiter un client douteux, sa dépréciation, son ajustement et sa perte
  - Constater une provision pour risques
prerequis:
  - Les achats et les ventes avec TVA
  - Les immobilisations et les amortissements
---

## Les travaux d’inventaire

À la clôture de l’exercice, l’entreprise **inventorie** ses biens et ses dettes pour que les comptes donnent une **image fidèle**. On y constate notamment les **amortissements**, la **variation des stocks**, les **dépréciations** et les **provisions**.

## La variation des stocks

En **inventaire intermittent**, les achats sont enregistrés en charges (601, 602) et les comptes de stocks ne bougent qu’en fin d’exercice.

:::methode Deux écritures
1. **Annuler le stock initial** : débit 6031 Variation des stocks de marchandises, crédit 31 Marchandises.
2. **Constater le stock final** : débit 31 Marchandises, crédit 6031.
:::

:::formule Solde du compte 6031
$$
\text{Variation de stocks} = \text{Stock initial} - \text{Stock final}
$$
Si le stock a **augmenté**, la variation est **négative** : elle diminue les charges.
:::

## La dépréciation des stocks

Si la valeur actuelle d’un stock (prix du marché) est inférieure à son coût, on constate une **dépréciation**.

| Débit | Crédit |
| --- | --- |
| 659 Charges pour dépréciations et provisions à court terme d’exploitation | 39 Dépréciations des stocks |

L’année suivante, on **annule** l’ancienne dépréciation (39 / 759 Reprises) et on constate la nouvelle si nécessaire.

## Les créances douteuses

:::definition Client douteux
Un client est **douteux** quand il risque de ne pas payer (retards, difficultés, procédure). Sa créance est d’abord isolée dans le compte 416 **Créances clients litigieuses ou douteuses**, pour son montant **TTC**.
:::

:::formule Base de la dépréciation
$$
\text{Dépréciation} = \text{Créance HT} \times \text{Taux de perte probable}
$$
On déprécie le montant **hors taxes** : la TVA sera récupérée si la perte devient définitive.
:::

:::exemple Client douteux
Le client DIALLO doit 590 000 F TTC (TVA 18 %). Au 31 décembre N, on estime la perte probable à 40 %.

Créance HT : $590\,000 / 1{,}18 = 500\,000$ F. Dépréciation : $500\,000 \times 40\,\% = 200\,000$ F.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 416 Créances clients douteuses | | 590 000 |
| | 411 Clients | 590 000 |

| Débit | Crédit | Montant |
| --- | --- | --- |
| 659 Charges pour dépréciations (sur créances) | | 200 000 |
| | 491 Dépréciations des comptes clients | 200 000 |
:::

:::exemple L’année suivante : paiement partiel et perte définitive
En N+1, DIALLO paie 236 000 F et le reste est déclaré **irrécouvrable**.

Encaissement : débit 521, crédit 416 : 236 000 F.

Reste : $590\,000 - 236\,000 = 354\,000$ F TTC, soit $300\,000$ F HT et $54\,000$ F de TVA.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 651 Pertes sur créances clients | | 300 000 |
| 4431 TVA facturée sur ventes | | 54 000 |
| | 416 Créances clients douteuses | 354 000 |

La dépréciation n’a plus d’objet : on la **reprend**.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 491 Dépréciations des comptes clients | | 200 000 |
| | 759 Reprises de charges pour dépréciations | 200 000 |
:::

:::piege Ajustement d’une dépréciation existante
Si le client reste douteux, on compare la dépréciation **nécessaire** à celle qui **existe** : on dote la différence si elle augmente, on reprend la différence si elle diminue.
:::

## Les provisions pour risques

Un **risque** probable (procès, garantie donnée aux clients, amende possible) est couvert par une **provision pour risques**, au passif.

| Débit | Crédit |
| --- | --- |
| 691 Dotations aux provisions d’exploitation | 19 Provisions pour risques et charges |

:::erreur Erreurs classiques
- Déprécier la créance **TTC** au lieu de la créance **HT**.
- Oublier de régulariser la **TVA** lors de la perte définitive.
- Oublier de **reprendre** la dépréciation devenue sans objet.
:::
