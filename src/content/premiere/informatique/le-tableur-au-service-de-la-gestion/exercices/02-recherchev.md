---
titre: Retrouver un prix avec RECHERCHEV
difficulte: 2
type: entrainement
indices:
  - La table des articles va de H2 à I20 ; le prix est dans la 2e colonne.
---

## Énoncé

Un catalogue d’articles est saisi en H2:I20 (code en colonne H, prix unitaire en colonne I). Dans un bon de commande, le code de l’article est saisi en A5.

**1.** Écrire en C5 la formule qui affiche le prix unitaire de l’article.

**2.** Pourquoi la table est-elle écrite avec des `$` ?

**3.** Que se passe-t-il si le code saisi n’existe pas dans le catalogue ?

## Solution

**1.** `=RECHERCHEV(A5;$H$2:$I$20;2;FAUX)`

**2.** Pour que la table reste la même quand on recopie la formule sur les lignes suivantes du bon de commande.

**3.** Avec FAUX (correspondance exacte), la fonction renvoie l’erreur **#N/A** : le code n’a pas été trouvé.
