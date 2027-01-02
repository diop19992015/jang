---
titre: Le modèle conceptuel des données (MCD)
accroche: Système d’information, dictionnaire des données, entités, associations, cardinalités et propriétés portées.
series: STEG
ordre: 1
duree: 50
coefficient: 2
demo: false
statut: publie
partie: Analyse informatique
source: https://officedubac.sn/wp-content/uploads/2025/10/Informatique-R-2025.pdf
objectifs:
  - Établir un dictionnaire des données à partir de règles de gestion
  - Identifier entités, identifiants et associations
  - Placer les cardinalités et reconnaître une association hiérarchique
  - Expliquer ce qu’est une propriété portée par une association
prerequis:
  - Notions d’organisation de l’entreprise
---

:::remarque Objectif du chapitre
Savoir mener une **analyse informatique** à partir d’un texte : établir le **dictionnaire des données**, puis construire le **modèle conceptuel des données** (MCD), avec ses entités, ses associations et ses cardinalités. Le chapitre suivant en déduit le modèle logique (MLD). En 2025, l’analyse informatique de STEG portait sur une compagnie de bus qui gère ses voitures, ses conducteurs et ses destinations : c’est l’exemple suivi ici.
:::

## Le système d’information

:::definition Système d’information
Le **système d’information** (SI) est l’ensemble des moyens qui **collectent**, **mémorisent**, **traitent** et **diffusent** les informations utiles à l’organisation. Pour l’informatiser, on le **modélise** : la méthode **Merise** sépare les données (MCD) des traitements.
:::

## Le dictionnaire des données

:::definition Dictionnaire des données
C’est la **liste de toutes les données** élémentaires du domaine étudié, avec pour chacune : un **code** (nom court), une **signification**, un **type** (alphanumérique, numérique, date) et une **longueur**. On élimine les **synonymes** (deux noms pour la même donnée) et les **polysèmes** (un nom pour deux données), ainsi que les données **calculées**.
:::

| Code | Signification | Type | Longueur |
| --- | --- | --- | --- |
| NumPermis | numéro du permis de conduire | AN | 15 |
| NomCond | nom du conducteur | A | 30 |
| Immat | numéro d’immatriculation | AN | 10 |
| DateAchat | date d’achat de la voiture | D | 10 |
| NbPlaces | nombre de places | N | 3 |

## Entités et associations

:::definition Entité
Une **entité** représente un ensemble d’objets de même nature (CONDUCTEUR, VOITURE, DESTINATION). Elle est décrite par des **propriétés** et possède un **identifiant** : une propriété dont la valeur est **unique** pour chaque occurrence (on la souligne ; ici, en gras).
:::

:::definition Association
Une **association** est un lien sémantique entre entités, nommé par un verbe (CONDUIRE, ALLER_À). Elle est **binaire** si elle relie deux entités, **ternaire** si elle en relie trois. Une **occurrence** d’association relie une occurrence de chacune des entités.
:::

## Les cardinalités

:::definition Cardinalités
Les **cardinalités** indiquent, pour **une** occurrence d’une entité, le nombre **minimum** et **maximum** de fois où elle participe à l’association. Elles traduisent les **règles de gestion**. Valeurs usuelles : 0,1 — 1,1 — 0,n — 1,n.
:::

:::methode Lire une règle de gestion
« Une voiture ne peut avoir qu’**une seule** destination » → côté VOITURE : **1,1**.
« Plusieurs voitures peuvent aller à la même destination » → côté DESTINATION : **0,n** (ou 1,n si toute destination est desservie par au moins une voiture).
:::

:::definition Association binaire hiérarchique (CIF)
Une association binaire est **hiérarchique** quand l’une des cardinalités maximales vaut **1** (par exemple 1,1 — 0,n). On l’appelle aussi **contrainte d’intégrité fonctionnelle** (CIF) : connaître l’occurrence d’une entité (la voiture) permet de connaître une seule occurrence de l’autre (sa destination).
:::

:::definition Association non hiérarchique et propriété portée
Quand les deux cardinalités maximales valent **n**, l’association est **non hiérarchique**. Elle peut **porter une propriété** qui dépend à la fois des deux entités : par exemple, la **date** à laquelle un conducteur a conduit une voiture, ou le **nombre de kilos** d’un produit dans une commande. Cette propriété n’est connue que si l’on connaît **les deux identifiants** réunis.
:::

:::exemple MCD de la compagnie de bus
- CONDUCTEUR (**NumPermis**, PrénomCond, NomCond, AdresseCond, TélCond)
- VOITURE (**Immat**, DateAchat, NbPlaces)
- DESTINATION (**NumDest**, NomDest, DistanceDakar)
- CALENDRIER (**DateConduite**)
- CONDUIRE, association ternaire entre CONDUCTEUR (1,n), VOITURE (1,n) et CALENDRIER (1,n) : un conducteur conduit une ou plusieurs voitures, à des dates différentes.
- ALLER_À entre VOITURE (**1,1**) et DESTINATION (**0,n**) : association hiérarchique.
:::

:::erreur Erreurs classiques
- Mettre une donnée calculée (un total) dans le dictionnaire.
- Oublier l’identifiant d’une entité ou en choisir un qui n’est pas unique (le nom).
- Placer les cardinalités du mauvais côté : elles se lisent depuis l’entité vers l’association.
:::
