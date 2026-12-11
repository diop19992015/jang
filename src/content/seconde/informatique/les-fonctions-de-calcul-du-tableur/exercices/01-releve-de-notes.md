---
titre: Un relevé de notes
difficulte: 1
type: entrainement
indices:
  - Les notes sont en B, C et D, des lignes 2 à 31.
---

## Énoncé

Un professeur saisit les notes de 30 élèves : devoir 1 en colonne B, devoir 2 en colonne C, composition en colonne D, des lignes 2 à 31.

**1.** Écrire en E2 la moyenne de l’élève, arrondie à deux décimales.

**2.** Écrire en E32 la moyenne de la classe.

**3.** Écrire en E33 et E34 la meilleure et la plus faible moyenne.

**4.** Écrire en D35 le nombre de compositions saisies.

## Solution

**1.** `=ARRONDI(MOYENNE(B2:D2);2)`, puis recopie jusqu’en E31.

**2.** `=MOYENNE(E2:E31)`

**3.** `=MAX(E2:E31)` et `=MIN(E2:E31)`

**4.** `=NB(D2:D31)`
