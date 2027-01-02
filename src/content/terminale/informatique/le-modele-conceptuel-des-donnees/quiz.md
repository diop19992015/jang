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

## Question

Quelles sont les quatre fonctions d'un système d'information ?

- [ ] Acheter, produire, vendre, encaisser
- [x] Collecter, mémoriser, traiter et diffuser les informations
- [ ] Saisir, imprimer, effacer, copier
- [ ] Concevoir, coder, tester, livrer

> Pour l'informatiser, on le modélise.

## Question

Quelle méthode sépare la modélisation des données de celle des traitements ?

- [ ] SYSCOHADA
- [x] Merise
- [ ] HTML
- [ ] Le budget flexible

> Le MCD est le modèle des données de Merise.

## Question

Qu'indique-t-on pour chaque donnée du dictionnaire des données ?

- [ ] Seulement son nom
- [ ] Son prix
- [x] Son code, sa signification, son type et sa longueur
- [ ] Le nom de la personne qui l'a saisie

> Types usuels : alphabétique (A), alphanumérique (AN), numérique (N), date (D).

## Question

Qu'est-ce qu'un synonyme dans un dictionnaire des données ?

- [x] Deux noms différents pour une même donnée
- [ ] Un même nom pour deux données différentes
- [ ] Une donnée calculée
- [ ] Un identifiant

> On l'élimine pour ne garder qu'un seul nom.

## Question

Qu'est-ce qu'un polysème ?

- [ ] Deux noms pour une même donnée
- [x] Un même nom utilisé pour deux données différentes
- [ ] Une donnée numérique
- [ ] Une association

> Par exemple « Nom » pour le nom du client et le nom du produit.

## Question

Quel type donner au numéro d'immatriculation DK-1234-A ?

- [ ] Numérique (N)
- [ ] Date (D)
- [x] Alphanumérique (AN)
- [ ] Alphabétique (A)

> Il mélange lettres, chiffres et tirets.

## Question

Qu'est-ce qu'une entité ?

- [x] Un ensemble d'objets de même nature, décrits par des propriétés et identifiés par un identifiant
- [ ] Un lien entre deux objets
- [ ] Une donnée calculée
- [ ] Une table de la base de données physique

> Exemples : CONDUCTEUR, VOITURE, CLIENT.

## Question

Quelle propriété de CONDUCTEUR peut servir d'identifiant ?

- [ ] Le nom du conducteur
- [ ] L'adresse du conducteur
- [x] Le numéro de permis
- [ ] Le prénom du conducteur

> L'identifiant doit avoir une valeur unique pour chaque occurrence ; deux conducteurs peuvent avoir le même nom.

## Question

Comment nomme-t-on habituellement une association ?

- [ ] Par un nom de personne
- [x] Par un verbe
- [ ] Par un nombre
- [ ] Par une date

> Exemples : CONDUIRE, ACHETER, ALLER_À.

## Question

Comment appelle-t-on une association qui relie trois entités ?

- [ ] Binaire
- [x] Ternaire
- [ ] Hiérarchique
- [ ] Réflexive

> CONDUIRE relie CONDUCTEUR, VOITURE et CALENDRIER.

## Question

Que signifie la cardinalité 0,n ?

- [ ] Exactement une fois
- [ ] Au moins une fois
- [x] Zéro, une ou plusieurs fois
- [ ] Jamais

> 1,n signifie au moins une fois.

## Question

Que signifie la cardinalité 1,1 ?

- [x] Exactement une fois
- [ ] Au plus une fois
- [ ] Plusieurs fois
- [ ] Zéro ou une fois

> L'occurrence participe obligatoirement et une seule fois à l'association.

## Question

« Une destination peut n'être desservie par aucune voiture, ou par plusieurs. » Quelle cardinalité côté DESTINATION ?

- [ ] 1,1
- [ ] 1,n
- [ ] 0,1
- [x] 0,n

> Minimum 0, maximum plusieurs.

## Question

Que traduisent les cardinalités ?

- [ ] Le nombre de tables de la base
- [x] Les règles de gestion de l'organisation
- [ ] Les types des données
- [ ] La longueur des données

> Elles se déduisent des phrases du texte.

## Question

Quand une association peut-elle porter une propriété ?

- [ ] Quand elle est hiérarchique
- [x] Quand elle est non hiérarchique et que la propriété dépend à la fois des entités reliées
- [ ] Jamais
- [ ] Seulement si elle relie une seule entité

> Exemple : la quantité achetée dépend du client et du produit.

## Question

Dans ACHETER entre CLIENT et PRODUIT, de quoi dépend la quantité achetée ?

- [ ] Du client seul
- [ ] Du produit seul
- [x] Du couple formé par le client et le produit
- [ ] De la date du jour seulement

> C'est une propriété portée par l'association.

## Question

Pourquoi le nom d'un client ne fait-il pas un bon identifiant ?

- [ ] Parce qu'il est trop long
- [x] Parce que deux clients peuvent porter le même nom
- [ ] Parce qu'il est alphabétique
- [ ] Parce qu'il change tous les jours

> On crée un numéro de client unique.
