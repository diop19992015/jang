---
titre: Quiz — Le système d’information et les bases de données
demo: false
---

## Question

« Le stock de riz est descendu sous le seuil d’alerte » est :

- [ ] une donnée brute
- [x] une information
- [ ] un champ
- [ ] une table

> C’est une donnée interprétée, utile pour décider de commander.

## Question

Quel est le principal défaut de fichiers séparés par service ?

- [x] La redondance et le risque d’incohérence
- [ ] Le manque de couleurs
- [ ] L’absence de clavier
- [ ] La rapidité

> La même donnée est saisie plusieurs fois, et les copies finissent par différer.

## Question

Dans la table FACTURE, le champ NumClient est :

- [ ] la clé primaire
- [x] une clé étrangère
- [ ] un enregistrement
- [ ] un SGBD

> Il reprend la clé primaire de la table CLIENT pour faire le lien.

## Question

Quelle est la différence entre une donnée et une information ?

- [ ] Il n'y en a aucune
- [x] La donnée est un fait brut ; l'information est une donnée interprétée et utile à la décision
- [ ] L'information est toujours un nombre
- [ ] La donnée est toujours un texte

> « 50 sacs » est une donnée ; « le stock couvre deux jours de ventes » est une information.

## Question

Quelles sont les quatre fonctions d'un système d'information ?

- [ ] Acheter, vendre, payer, livrer
- [x] Collecter, mémoriser, traiter et diffuser l'information
- [ ] Imprimer, scanner, copier, envoyer
- [ ] Recruter, former, payer, licencier

> Le SI sert à fournir la bonne information à la bonne personne au bon moment.

## Question

Qu'est-ce qu'un SGBD ?

- [ ] Un tableur
- [x] Un logiciel qui permet de créer, d'interroger et de gérer une base de données
- [ ] Un antivirus
- [ ] Un traitement de texte

> Système de gestion de bases de données.

## Question

Lequel de ces logiciels est un SGBD ?

- [ ] Microsoft Word
- [x] MySQL
- [ ] Paint
- [ ] PowerPoint

> Access, MySQL ou PostgreSQL sont des SGBD.

## Question

Dans une base de données, comment appelle-t-on une colonne d'une table, comme « Nom » ou « Ville » ?

- [ ] Un enregistrement
- [x] Un champ (ou attribut)
- [ ] Une clé étrangère
- [ ] Une requête

> Chaque champ a un type : texte, nombre, date…

## Question

Comment appelle-t-on une ligne d'une table, qui décrit par exemple un client ?

- [ ] Un champ
- [x] Un enregistrement
- [ ] Un index
- [ ] Un formulaire

> Une table CLIENT compte autant d'enregistrements que de clients.

## Question

Quelle propriété doit avoir une clé primaire ?

- [ ] Elle peut se répéter
- [x] Sa valeur est unique pour chaque enregistrement et jamais vide
- [ ] Elle doit être un nom de famille
- [ ] Elle change chaque jour

> Elle identifie chaque enregistrement sans ambiguïté.

## Question

Quel champ ferait la meilleure clé primaire d'une table ÉLÈVE ?

- [ ] Le prénom
- [x] Le numéro matricule
- [ ] La classe
- [ ] La date de naissance

> Deux élèves peuvent avoir le même prénom ou la même date de naissance, pas le même matricule.

## Question

Qu'est-ce que la redondance des données ?

- [ ] La sauvegarde des données
- [x] La répétition inutile d'une même donnée à plusieurs endroits
- [ ] Le cryptage des données
- [ ] La suppression des données

> Elle provoque des incohérences quand une copie est modifiée et pas l'autre.

## Question

À quoi sert le langage SQL ?

- [ ] À dessiner des graphiques
- [x] À interroger et manipuler les données d'une base relationnelle
- [ ] À écrire des lettres
- [ ] À protéger l'ordinateur des virus

> Exemple : SELECT Nom FROM CLIENT WHERE Ville = 'Thiès'.

## Question

Que permet une requête de sélection ?

- [ ] Supprimer la base
- [x] Extraire les enregistrements qui répondent à un critère
- [ ] Changer l'ordinateur
- [ ] Imprimer toute la base sans tri

> Par exemple, la liste des clients d'une ville donnée.

## Question

Quel type de champ convient à une date de commande ?

- [ ] Texte
- [x] Date
- [ ] Booléen (oui/non)
- [ ] Image

> Le bon type permet les calculs et les tris sur les dates.

## Question

Pourquoi faut-il sauvegarder régulièrement une base de données ?

- [ ] Pour la rendre plus lente
- [x] Pour pouvoir la restaurer en cas de panne, d'erreur ou de piratage
- [ ] Pour supprimer les doublons
- [ ] Pour changer la clé primaire

> Les données sont un capital essentiel de l'entreprise.
