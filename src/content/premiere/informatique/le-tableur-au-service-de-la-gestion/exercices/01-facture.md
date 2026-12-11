---
titre: Construire une facture avec un tableur
difficulte: 2
type: entrainement
indices:
  - Montant HT = quantité × prix unitaire.
  - Le taux de TVA doit être en référence absolue.
---

## Énoncé

Une quincaillerie prépare une facture. Le taux de TVA (18 %) est saisi en B1. Les lignes 4 à 8 contiennent : en A la désignation, en B la quantité, en C le prix unitaire.

**1.** Écrire en D4 la formule du montant hors taxes.

**2.** Écrire en E4 la formule de la TVA, à recopier jusqu’en E8.

**3.** Écrire en F4 le montant TTC.

**4.** Écrire en F9 le total TTC de la facture.

**5.** Une remise de 2 % est accordée si le total TTC dépasse 1 000 000 F. Écrire la formule en F10.

## Solution

**1.** `=B4*C4`

**2.** `=D4*$B$1` (référence absolue pour le taux)

**3.** `=D4+E4`

**4.** `=SOMME(F4:F8)`

**5.** `=SI(F9>1000000;F9*2%;0)`
