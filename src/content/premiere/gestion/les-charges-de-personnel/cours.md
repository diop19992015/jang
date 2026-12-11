---
titre: Les charges de personnel
accroche: Du salaire brut au net à payer, cotisations sociales salariales et patronales, et leur comptabilisation.
series: STEG
ordre: 2
duree: 40
demo: false
statut: publie
partie: Comptabilité générale
objectifs:
  - Calculer le salaire brut, les retenues et le net à payer
  - Calculer les charges sociales patronales
  - Enregistrer la paie, les charges patronales et les règlements
prerequis:
  - Les pourcentages
  - Le journal et la partie double
---

## Du salaire brut au net à payer

:::definition Salaire brut
Le **salaire brut** comprend le salaire de base, les primes, les heures supplémentaires et les indemnités imposables. C’est la base des cotisations.
:::

:::formule Net à payer
$$
\text{Net à payer} = \text{Salaire brut} - \text{Retenues salariales} - \text{Avances et acomptes déjà versés}
$$
:::

Au Sénégal, les **retenues salariales** comprennent la cotisation **retraite** du salarié (IPRES) et les **impôts retenus à la source** (impôt sur le revenu et TRIMF), que l’employeur reverse à l’État.

:::definition Charges patronales
L’employeur paie en plus des **charges sociales patronales** : part patronale de la retraite (IPRES) et cotisations à la **Caisse de sécurité sociale** (prestations familiales, accidents du travail). Elles **ne sont pas retenues** sur le salaire : ce sont des charges supplémentaires pour l’entreprise.
:::

:::remarque Les taux
Les taux et les plafonds de cotisation changent selon les textes et la catégorie du salarié. **Au BAC, ils sont toujours donnés par l’énoncé** : applique ceux qu’on te donne.
:::

## Les comptes utilisés

| Compte | Rôle |
| --- | --- |
| 661 Rémunérations directes versées au personnel | salaire **brut** (charge) |
| 664 Charges sociales | cotisations **patronales** (charge) |
| 421 Personnel, avances et acomptes | avances déjà versées |
| 422 Personnel, rémunérations dues | **net à payer** (dette) |
| 431 Sécurité sociale | dette envers la CSS |
| 432 Caisses de retraite | dette envers l’IPRES |
| 447 État, impôts retenus à la source | impôts retenus sur salaires |

## L’enregistrement de la paie

:::exemple Fiche de paie simplifiée
Salaire brut : 300 000 F. Taux de l’exemple : retraite salariale 5,6 % ; impôts retenus à la source 12 000 F (barème donné) ; retraite patronale 8,4 % ; prestations familiales 7 % et accidents du travail 1 % (patronal).

- Retraite salariale : $300\,000 \times 5{,}6\,\% = 16\,800$ F.
- Net à payer : $300\,000 - 16\,800 - 12\,000 = 271\,200$ F.
- Retraite patronale : $25\,200$ F ; sécurité sociale patronale : $300\,000 \times 8\,\% = 24\,000$ F.

**1. Constatation de la paie**

| Débit | Crédit | Montant |
| --- | --- | --- |
| 661 Rémunérations directes | | 300 000 |
| | 432 Caisses de retraite | 16 800 |
| | 447 État, impôts retenus à la source | 12 000 |
| | 422 Personnel, rémunérations dues | 271 200 |

**2. Charges patronales**

| Débit | Crédit | Montant |
| --- | --- | --- |
| 664 Charges sociales | | 49 200 |
| | 432 Caisses de retraite | 25 200 |
| | 431 Sécurité sociale | 24 000 |

**3. Paiement des salaires**

| Débit | Crédit | Montant |
| --- | --- | --- |
| 422 Personnel, rémunérations dues | | 271 200 |
| | 521 Banques | 271 200 |
:::

Les dettes envers l’IPRES (16 800 + 25 200 = 42 000 F), la CSS (24 000 F) et l’État (12 000 F) sont réglées plus tard : on débite 432, 431 et 447 par le crédit de 521.

:::formule Coût total du salarié pour l’entreprise
$$
\text{Coût total} = \text{Salaire brut} + \text{Charges patronales}
$$
Dans l’exemple : $300\,000 + 49\,200 = 349\,200$ F.
:::

:::erreur Erreurs classiques
- Débiter 661 du **net** au lieu du **brut**.
- Retenir les charges **patronales** sur le salaire de l’employé.
- Oublier de déduire les **avances** (compte 421) du net à payer.
:::
