---
titre: Les règlements et les effets de commerce
accroche: Espèces, chèque, virement ; lettre de change et billet à ordre ; encaissement et escompte d’un effet.
series: STEG
ordre: 1
duree: 45
demo: false
statut: publie
partie: Comptabilité générale
objectifs:
  - Enregistrer les règlements au comptant par caisse, chèque et virement
  - Distinguer lettre de change et billet à ordre, tireur, tiré et bénéficiaire
  - Enregistrer la création, l’encaissement et l’escompte d’un effet de commerce
  - Calculer l’escompte et la valeur nette d’un effet escompté
prerequis:
  - Les comptes de tiers 401 Fournisseurs et 411 Clients
  - Le journal et la partie double
---

## Les règlements au comptant

Un règlement éteint une dette ou une créance. Il passe par un compte de **trésorerie** :

| Moyen | Compte |
| --- | --- |
| Espèces | 571 Caisse |
| Chèque, virement, carte | 521 Banques |
| Mobile money | compte de la classe 5 ouvert pour l’opérateur, selon le plan de l’entreprise |

:::exemple Règlement d’un fournisseur par chèque
L’entreprise paie par chèque une facture de 354 000 F due au fournisseur NDIAYE.

| Débit | Crédit | Libellé | Montant |
| --- | --- | --- | --- |
| 401 Fournisseurs | | Règlement NDIAYE | 354 000 |
| | 521 Banques | Chèque n° 1245 | 354 000 |
:::

## Les effets de commerce

:::definition Effet de commerce
Un **effet de commerce** est un titre qui constate une **créance à échéance** et permet de la transmettre. Les deux principaux sont la **lettre de change** (ou traite) et le **billet à ordre**.
:::

:::definition Les acteurs
- **Lettre de change** : le **tireur** (le créancier, souvent le vendeur) donne l’ordre au **tiré** (le débiteur, l’acheteur) de payer une somme à une date donnée au **bénéficiaire**. Le tiré doit l’**accepter**.
- **Billet à ordre** : c’est le **débiteur** (souscripteur) qui s’engage lui-même à payer.
:::

Les mentions obligatoires comprennent le montant, l’échéance, le lieu de paiement, les noms du tiré et du bénéficiaire, la date et la signature du tireur.

## Les comptes utilisés

| Chez le créancier | Chez le débiteur |
| --- | --- |
| 412 Clients, effets à recevoir | 402 Fournisseurs, effets à payer |

:::exemple Création d’une lettre de change
Le grossiste FALL tire une lettre de change de 1 200 000 F sur son client SECK, à 60 jours. SECK l’accepte.

Chez FALL (tireur) :

| Débit | Crédit | Montant |
| --- | --- | --- |
| 412 Clients, effets à recevoir | | 1 200 000 |
| | 411 Clients | 1 200 000 |

Chez SECK (tiré) :

| Débit | Crédit | Montant |
| --- | --- | --- |
| 401 Fournisseurs | | 1 200 000 |
| | 402 Fournisseurs, effets à payer | 1 200 000 |
:::

## Que faire de l’effet ? Trois possibilités

1. **Le garder jusqu’à l’échéance** puis le remettre à la banque pour encaissement. La banque prélève une petite commission.
2. **L’escompter** : le remettre à la banque **avant** l’échéance. La banque avance l’argent tout de suite, moins des **agios**.
3. **L’endosser** : le donner à un fournisseur pour régler une dette (on crédite 412, on débite 401).

:::exemple Encaissement à l’échéance
À l’échéance, la banque encaisse l’effet de 1 200 000 F et prélève 2 500 F de frais.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 521 Banques | | 1 197 500 |
| 631 Frais bancaires | | 2 500 |
| | 412 Clients, effets à recevoir | 1 200 000 |
:::

## L’escompte

:::formule Escompte
$$
\text{Escompte} = \frac{V \times t \times n}{36\,000}
$$
$V$ : valeur nominale ; $t$ : taux annuel en % ; $n$ : nombre de jours de la remise à l’échéance (année commerciale de 360 jours).
:::

:::formule Agios et valeur nette
$$
\text{Agios} = \text{Escompte} + \text{Commissions} + \text{Taxes sur commissions}
\qquad
\text{Valeur nette} = V - \text{Agios}
$$
:::

:::exemple Bordereau d’escompte
Effet de 1 200 000 F escompté 60 jours avant l’échéance au taux de 9 %. Commission : 2 000 F, taxe de 17 % sur la commission.

- Escompte : $\dfrac{1\,200\,000 \times 9 \times 60}{36\,000} = 18\,000$ F.
- Taxe : $2\,000 \times 17\,\% = 340$ F.
- Agios : $18\,000 + 2\,000 + 340 = 20\,340$ F. Valeur nette : $1\,179\,660$ F.

| Débit | Crédit | Montant |
| --- | --- | --- |
| 521 Banques | | 1 179 660 |
| 675 Escomptes des effets de commerce | | 18 000 |
| 631 Frais bancaires | | 2 340 |
| | 412 Clients, effets à recevoir | 1 200 000 |
:::

:::remarque Méthodes d’enregistrement
Certains manuels font transiter l’effet escompté par un compte d’attente jusqu’à son échéance. Au BAC, applique la méthode vue en classe ; le calcul des agios, lui, ne change pas. Les taux et taxes sont toujours donnés par l’énoncé.
:::

:::erreur Erreurs classiques
- Compter les jours à partir de la date de **création** de l’effet au lieu de la date de **remise** à l’escompte.
- Diviser par 365 : on utilise l’**année commerciale** de 360 jours.
- Confondre tireur et tiré : c’est le **créancier** qui tire la lettre de change.
:::
