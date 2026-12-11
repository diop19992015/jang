---
titre: Quiz — Le modèle conceptuel des données
demo: false
---

## Question

« Un client passe une ou plusieurs commandes ; une commande est passée par un seul client. » Cardinalité côté COMMANDE ?

- [ ] 0,n
- [ ] 1,n
- [x] 1,1
- [ ] 0,1

> Une commande appartient à **exactement un** client : 1,1.

## Question

Qu’est-ce qu’une association binaire hiérarchique ?

- [x] Une association entre deux entités dont une cardinalité maximale vaut 1
- [ ] Une association entre trois entités
- [ ] Une association dont toutes les cardinalités valent n
- [ ] Une entité sans identifiant

> On l’appelle aussi **CIF** (contrainte d’intégrité fonctionnelle).

## Question

Laquelle de ces données ne doit pas figurer dans le dictionnaire des données ?

- [ ] Le prix unitaire
- [ ] La quantité commandée
- [x] Le montant total de la commande
- [ ] La date de commande

> Le montant total est **calculé** (prix × quantité) : on ne le mémorise pas.
