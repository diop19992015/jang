---
titre: Le vocabulaire d’une table
difficulte: 1
type: entrainement
indices:
  - Colonne = champ ; ligne = enregistrement.
---

## Énoncé

Table ARTICLE :

| CodeArt | Designation | PrixUnitaire |
| --- | --- | --- |
| A01 | Sac de riz 50 kg | 18 500 |
| A02 | Bidon d’huile 20 l | 21 000 |
| A03 | Sac de sucre 50 kg | 32 000 |

**1.** Combien de champs et d’enregistrements contient la table ?

**2.** Quelle est la clé primaire ? Justifier.

**3.** Pourquoi Designation n’est-elle pas une bonne clé primaire ?

## Solution

**1.** **3 champs** (CodeArt, Designation, PrixUnitaire) et **3 enregistrements**.

**2.** **CodeArt** : sa valeur est **unique** pour chaque article.

**3.** Deux articles pourraient avoir la même désignation, et une désignation peut être modifiée ; une clé primaire doit être unique et stable.
