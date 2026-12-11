---
titre: Une propriété portée par une association
difficulte: 2
type: entrainement
indices:
  - De quels identifiants dépend la quantité ?
---

## Énoncé

Un magasin de céréales enregistre ses ventes : un client (numéro, nom) achète un ou plusieurs produits (code, libellé, prix au kilo) ; un produit est acheté par zéro, un ou plusieurs clients. Pour chaque achat, on note le nombre de kilos (NbKilo).

**1.** Construire le MCD et placer les cardinalités.

**2.** Expliquer comment est connue la propriété NbKilo.

## Solution

**1.** CLIENT (**NumClient**, NomClient) — ACHETER (NbKilo) — PRODUIT (**CodeProd**, Libellé, PrixKilo). Cardinalités : CLIENT **1,n** (un ou plusieurs produits), PRODUIT **0,n**.

**2.** NbKilo n’appartient ni au client seul (il achète plusieurs produits) ni au produit seul (acheté par plusieurs clients). Elle dépend **du couple** (NumClient, CodeProd) : c’est une **propriété portée** par l’association non hiérarchique ACHETER. On la connaît en connaissant à la fois le client **et** le produit.
