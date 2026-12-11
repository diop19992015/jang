---
titre: Gestion des conducteurs et des voitures d’une compagnie de bus
difficulte: 3
type: bac
indices:
  - Une entité par objet décrit : conducteur, voiture, destination.
  - La conduite se fait « à des dates différentes ».
---

## Énoncé

Une entreprise de transport régional veut informatiser la gestion de ses voitures et de ses conducteurs.
- Pour chaque conducteur : numéro de permis, prénom, nom, adresse, téléphone.
- Pour chaque voiture : numéro d’immatriculation, date d’achat, nombre de places.
- Pour chaque destination : numéro, nom, distance par rapport à Dakar en kilomètres.

Règles de gestion :
- un conducteur peut conduire une ou plusieurs voitures, et une voiture peut être conduite par un ou plusieurs conducteurs, mais à des dates différentes ;
- une voiture n’a qu’une seule destination, mais plusieurs voitures peuvent aller à la même destination.

**1.** Établir le dictionnaire des données.

**2.** Construire le modèle conceptuel des données.

## Solution

**1.**

| Code | Signification | Type | Longueur |
| --- | --- | --- | --- |
| NumPermis | numéro du permis de conduire | AN | 15 |
| PrénomCond | prénom du conducteur | A | 30 |
| NomCond | nom du conducteur | A | 30 |
| AdrCond | adresse du conducteur | AN | 50 |
| TélCond | téléphone du conducteur | AN | 15 |
| Immat | numéro d’immatriculation | AN | 10 |
| DateAchat | date d’achat | D | 10 |
| NbPlaces | nombre de places | N | 3 |
| NumDest | numéro de destination | N | 4 |
| NomDest | nom de la destination | A | 30 |
| Distance | distance par rapport à Dakar (km) | N | 4 |
| DateConduite | date de conduite | D | 10 |

**2.** Entités :
- CONDUCTEUR (**NumPermis**, PrénomCond, NomCond, AdrCond, TélCond)
- VOITURE (**Immat**, DateAchat, NbPlaces)
- DESTINATION (**NumDest**, NomDest, Distance)
- CALENDRIER (**DateConduite**)

Associations :
- **CONDUIRE** reliant CONDUCTEUR (1,n), VOITURE (1,n) et CALENDRIER (1,n) : la date fait partie de l’identification de la conduite, puisqu’un même conducteur peut conduire la même voiture à des dates différentes.
- **ALLER_À** reliant VOITURE (**1,1**) et DESTINATION (**0,n**) : association hiérarchique (CIF).
