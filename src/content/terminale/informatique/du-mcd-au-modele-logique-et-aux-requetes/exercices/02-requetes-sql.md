---
titre: Écrire des requêtes SQL
difficulte: 2
type: entrainement
indices:
  - Pense à la condition de jointure.
---

## Énoncé

Avec le MLD de la compagnie de bus, écrire les requêtes qui affichent :

**1.** Les voitures de plus de 50 places.

**2.** Le nom et le prénom des conducteurs ayant conduit la voiture DK-1234-A.

**3.** Le nombre de conducteurs différents enregistrés.

## Solution

**1.**
```sql
SELECT Immat, NbPlaces
FROM VOITURE
WHERE NbPlaces > 50;
```

**2.**
```sql
SELECT DISTINCT CONDUCTEUR.NomCond, CONDUCTEUR.PrénomCond
FROM CONDUCTEUR, CONDUIRE
WHERE CONDUCTEUR.NumPermis = CONDUIRE.NumPermis
  AND CONDUIRE.Immat = 'DK-1234-A';
```

**3.**
```sql
SELECT COUNT(*) AS NbConducteurs
FROM CONDUCTEUR;
```
