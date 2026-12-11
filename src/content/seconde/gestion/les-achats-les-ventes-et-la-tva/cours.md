---
titre: Les achats, les ventes et la TVA
accroche: La facture, les réductions commerciales et financières, la TVA à 18 % et l’enregistrement des achats et des ventes.
series: STEG
ordre: 4
duree: 50
demo: false
statut: publie
partie: Initiation à la comptabilité
objectifs:
  - Établir une facture avec remise, rabais, ristourne et escompte
  - Calculer la TVA à 18 % et le net à payer
  - Enregistrer une facture d’achat et une facture de vente
  - Calculer la TVA due à l’État
prerequis:
  - Le plan comptable, le journal et le grand livre
  - Les pourcentages
---

## La facture

:::definition Facture
La **facture** est la pièce justificative d’un achat ou d’une vente à crédit. Elle est établie par le **vendeur** et indique la quantité, le prix unitaire, les réductions, la TVA et le **net à payer**.
:::

## Les réductions

:::definition Réductions commerciales
Accordées sur le **prix** : la **remise** (pour quantité ou qualité du client), le **rabais** (défaut de qualité ou de conformité), la **ristourne** (sur l’ensemble des achats d’une période). Elles se calculent **en cascade**.
:::

:::definition Réduction financière
L’**escompte** récompense un paiement **rapide** (avant l’échéance prévue). Il se calcule sur le **net commercial**.
:::

:::formule Cascade de la facture
$$
\text{Brut} \xrightarrow{-\text{remise}} \text{Net commercial} \xrightarrow{-\text{escompte}} \text{Net financier} \xrightarrow{+\text{TVA } 18\,\%} \text{Net à payer (TTC)}
$$
:::

:::exemple Facture
Vente de 100 sacs de riz à 15 000 F. Remise : 10 %. Escompte : 2 % pour paiement comptant. TVA : 18 %.

| Éléments | Montant |
| --- | --- |
| Brut ($100 \times 15\,000$) | 1 500 000 |
| Remise 10 % | − 150 000 |
| **Net commercial** | **1 350 000** |
| Escompte 2 % | − 27 000 |
| **Net financier (HT)** | **1 323 000** |
| TVA 18 % | 238 140 |
| **Net à payer (TTC)** | **1 561 140** |
:::

## La TVA

:::definition Taxe sur la valeur ajoutée
La **TVA** est un impôt sur la consommation. Au Sénégal, le taux normal est de **18 %**. L’entreprise la **collecte** sur ses ventes, **récupère** celle payée sur ses achats, et reverse la différence à l’État.
:::

:::formule TVA due
$$
\text{TVA due} = \text{TVA facturée sur les ventes} - \text{TVA récupérable sur les achats}
$$
:::

## L’enregistrement

:::methode Règle d’enregistrement
Les réductions **commerciales** portées sur la facture ne s’enregistrent pas : on enregistre directement le **net commercial**. L’**escompte**, lui, s’enregistre : charge financière chez le vendeur (673 Escomptes accordés), produit financier chez l’acheteur (773 Escomptes obtenus).
:::

:::exemple Facture d’achat (chez l’acheteur)
Pour la facture ci-dessus, chez l’acheteur :

| Débit | Crédit | Montant |
| --- | --- | --- |
| 601 Achats de marchandises | | 1 350 000 |
| 4452 TVA récupérable sur achats | | 238 140 |
| | 773 Escomptes obtenus | 27 000 |
| | 521 Banques | 1 561 140 |
:::

:::exemple Facture de vente (chez le vendeur)
| Débit | Crédit | Montant |
| --- | --- | --- |
| 521 Banques | | 1 561 140 |
| 673 Escomptes accordés | | 27 000 |
| | 701 Ventes de marchandises | 1 350 000 |
| | 4431 TVA facturée sur ventes | 238 140 |
:::

Une vente **à crédit** se débite au compte **411 Clients** au lieu de 521 ; un achat à crédit se crédite au compte **401 Fournisseurs**.

:::erreur Erreurs classiques
- Calculer les réductions sur le **brut** à chaque fois au lieu de les enchaîner en cascade.
- Calculer la TVA sur le brut : elle porte sur le **net financier**.
- Inverser 4452 (TVA **récupérable**, achats) et 4431 (TVA **facturée**, ventes).
:::
