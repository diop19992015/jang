---
titre: Les ventes d’une boutique
difficulte: 2
type: entrainement
indices:
  - Montant = quantité × prix.
  - Part = montant ÷ total.
---

## Énoncé

Une boutique de Kaolack saisit ses ventes du mois, lignes 2 à 6 : article en A, quantité en B, prix unitaire en C.

**1.** Écrire en D2 le montant de la ligne et indiquer comment l’obtenir pour les autres lignes.

**2.** Écrire en D7 le chiffre d’affaires total.

**3.** Écrire en E2 la part de l’article dans le total.

**4.** Le mois prochain, les prix augmentent de 3 %. Écrire en F2 le nouveau prix unitaire.

## Solution

**1.** `=B2*C2`, puis **recopie vers le bas** jusqu’en D6.

**2.** `=SOMME(D2:D6)`

**3.** `=D2/D7`, au format pourcentage. (Pour la recopier vers le bas, le total devra rester fixe : on verra en Première comment écrire une référence absolue.)

**4.** `=C2*(1+3%)`
