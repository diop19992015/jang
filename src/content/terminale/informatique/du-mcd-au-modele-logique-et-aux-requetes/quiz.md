---
titre: Quiz — Du MCD au MLD
demo: false
---

## Question

COMMANDE (1,1) — PASSER — (0,n) CLIENT. Où va la clé étrangère ?

- [ ] Dans CLIENT
- [x] Dans COMMANDE
- [ ] Dans une nouvelle relation PASSER
- [ ] Nulle part

> L’association est hiérarchique : la clé de CLIENT devient clé étrangère dans COMMANDE (côté 1,1).

## Question

Une association n — n devient :

- [ ] une clé étrangère
- [x] une relation dont la clé primaire est composée
- [ ] un attribut
- [ ] rien

> Sa clé primaire réunit les clés des entités reliées.

## Question

Quel mot SQL filtre les lignes ?

- [ ] SELECT
- [ ] FROM
- [x] WHERE
- [ ] ORDER BY

> `WHERE` exprime les conditions de sélection.

## Question

Que devient une entité lors du passage au MLD ?

- [ ] Une clé étrangère
- [x] Une relation, dont l'identifiant devient la clé primaire
- [ ] Un attribut d'une autre relation
- [ ] Une requête SQL

> C'est la première règle de passage.

## Question

Qu'est-ce qu'une clé primaire ?

- [ ] Un attribut qui peut se répéter
- [x] Un attribut, ou un groupe d'attributs, qui identifie chaque ligne de façon unique
- [ ] La première colonne d'une table quelle qu'elle soit
- [ ] Un mot de passe

> On la souligne sur papier.

## Question

Qu'est-ce qu'une clé étrangère ?

- [ ] Une clé venant d'une base étrangère
- [ ] Un identifiant inutile
- [x] Un attribut qui reprend la clé primaire d'une autre relation pour matérialiser le lien
- [ ] Une propriété portée

> On la note précédée de #.

## Question

VOITURE (1,1) — ALLER_À — (0,n) DESTINATION. Quel est le MLD de VOITURE ?

- [x] VOITURE (Immat, DateAchat, NbPlaces, #NumDest)
- [ ] VOITURE (Immat, DateAchat, NbPlaces) et ALLER_À (#Immat, #NumDest)
- [ ] DESTINATION (NumDest, NomDest, #Immat)
- [ ] VOITURE (NumDest, Immat)

> La clé étrangère va côté 1,1.

## Question

Que devient une association hiérarchique lors du passage au MLD ?

- [ ] Une nouvelle relation
- [x] Elle disparaît, remplacée par une clé étrangère côté 1,1
- [ ] Une clé primaire composée
- [ ] Un index

> Seules les associations n — n deviennent des relations.

## Question

ACHETER (NbKilo) relie CLIENT (NumClient) et PRODUIT (CodeProd) en n — n. Quel est son MLD ?

- [ ] CLIENT (NumClient, NomClient, #CodeProd)
- [ ] PRODUIT (CodeProd, #NumClient, NbKilo)
- [x] ACHETER (#NumClient, #CodeProd, NbKilo)
- [ ] ACHETER (NbKilo)

> La clé composée réunit les deux clés ; la propriété portée devient un attribut.

## Question

Que devient une association ternaire ?

- [ ] Deux clés étrangères dans une entité
- [x] Une relation dont la clé réunit les trois identifiants
- [ ] Rien
- [ ] Une seule clé étrangère

> Elle suit la règle des associations non hiérarchiques.

## Question

Quel mot SQL indique les tables à interroger ?

- [ ] SELECT
- [x] FROM
- [ ] WHERE
- [ ] ORDER BY

> SELECT indique les colonnes à afficher.

## Question

Quel mot SQL trie le résultat ?

- [ ] GROUP BY
- [ ] WHERE
- [ ] DISTINCT
- [x] ORDER BY

> Ajouter DESC pour un tri décroissant.

## Question

Que fait `ORDER BY Distance DESC` ?

- [x] Trie les lignes de la plus grande distance à la plus petite
- [ ] Trie de la plus petite à la plus grande
- [ ] Supprime les distances
- [ ] Compte les distances

> ASC, l'ordre croissant, est la valeur par défaut.

## Question

Que fait le mot DISTINCT ?

- [ ] Il trie les lignes
- [x] Il supprime les doublons dans le résultat
- [ ] Il compte les lignes
- [ ] Il efface la table

> Utile quand un conducteur a conduit plusieurs fois la même voiture.

## Question

Quelle fonction SQL compte le nombre de lignes ?

- [ ] SUM
- [ ] AVG
- [x] COUNT
- [ ] MAX

> SUM additionne, AVG fait la moyenne.

## Question

Quelle fonction donne la plus grande distance ?

- [ ] MIN(Distance)
- [ ] COUNT(Distance)
- [ ] SUM(Distance)
- [x] MAX(Distance)

> MIN donne la plus petite.

## Question

À quoi sert GROUP BY ?

- [ ] À trier les lignes
- [x] À regrouper les lignes pour calculer un résultat par groupe
- [ ] À supprimer les doublons
- [ ] À joindre deux tables

> Exemple : le nombre de voitures par destination.

## Question

Que faut-il ajouter quand une requête interroge deux tables ?

- [ ] Un ORDER BY
- [x] Une condition de jointure : clé étrangère = clé primaire
- [ ] Un DISTINCT obligatoire
- [ ] Rien

> Sans elle, chaque ligne d'une table est combinée avec toutes les lignes de l'autre.

## Question

Quelle condition sélectionne les destinations dont le nom commence par S ?

- [ ] WHERE NomDest = 'S'
- [x] WHERE NomDest LIKE 'S%'
- [ ] WHERE NomDest > 'S'
- [ ] WHERE NomDest IN S

> Le signe % remplace n'importe quelle suite de caractères.

## Question

Quelle clause pose une condition sur un groupe ?

- [ ] WHERE
- [ ] ORDER BY
- [x] HAVING
- [ ] FROM

> Exemple : `GROUP BY NumDest HAVING COUNT(*) > 3`.
