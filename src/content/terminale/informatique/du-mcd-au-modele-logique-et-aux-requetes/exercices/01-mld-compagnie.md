---
titre: Déduire le MLD de la compagnie de bus
difficulte: 2
type: bac
indices:
  - ALLER_À est hiérarchique, CONDUIRE ne l’est pas.
---

## Énoncé

À partir du MCD suivant, déduire le modèle logique des données :
- CONDUCTEUR (**NumPermis**, PrénomCond, NomCond, AdrCond, TélCond)
- VOITURE (**Immat**, DateAchat, NbPlaces)
- DESTINATION (**NumDest**, NomDest, Distance)
- ALLER_À : VOITURE (1,1) — DESTINATION (0,n)
- CONDUIRE : CONDUCTEUR (1,n) — VOITURE (1,n), à une date de conduite

## Solution

- CONDUCTEUR (**NumPermis**, PrénomCond, NomCond, AdrCond, TélCond)
- DESTINATION (**NumDest**, NomDest, Distance)
- VOITURE (**Immat**, DateAchat, NbPlaces, #NumDest) — ALLER_À est hiérarchique : la clé de DESTINATION passe dans VOITURE, côté 1,1.
- CONDUIRE (**#NumPermis, #Immat, DateConduite**) — association n — n : relation dont la clé est composée des deux clés étrangères et de la date, puisqu’un conducteur peut conduire la même voiture à des dates différentes.
