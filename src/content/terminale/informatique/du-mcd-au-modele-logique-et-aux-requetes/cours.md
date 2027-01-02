---
titre: Du MCD au modèle logique et aux requêtes
accroche: Règles de passage au modèle logique relationnel, clés primaires et étrangères, et premières requêtes SQL.
series: STEG
ordre: 2
duree: 50
coefficient: 2
demo: false
statut: publie
partie: Analyse informatique
source: https://officedubac.sn/wp-content/uploads/2025/10/Informatique-R-2025.pdf
objectifs:
  - Appliquer les règles de passage du MCD au MLD
  - Distinguer clé primaire et clé étrangère
  - Écrire des requêtes SQL simples de sélection
prerequis:
  - Le modèle conceptuel des données (MCD)
---

## Le modèle logique des données relationnel

:::definition Relation (table)
Dans le **modèle relationnel**, les données sont rangées dans des **relations** (tables). On écrit une relation sous la forme :
NOM_RELATION (**clé primaire**, attribut, …, #clé étrangère)
- La **clé primaire** identifie chaque ligne de façon unique (soulignée sur papier, en gras ici).
- Une **clé étrangère** (précédée de #) est un attribut qui reprend la clé primaire d’une **autre** relation : elle matérialise le lien.
:::

## Les règles de passage

:::methode Passer du MCD au MLD
1. **Chaque entité** devient une relation ; son identifiant devient la **clé primaire**.
2. **Association hiérarchique (1,1 ou 0,1 d’un côté)** : elle disparaît. On ajoute dans la relation issue de l’entité côté **1,1** une **clé étrangère** qui reprend la clé primaire de l’autre entité.
3. **Association non hiérarchique (n — n)** : elle devient une **relation** dont la clé primaire est **composée** des clés primaires des entités reliées (qui sont aussi des clés étrangères) ; ses propriétés portées deviennent des attributs. Une association **ternaire** suit la même règle : sa clé réunit les trois identifiants.
:::

:::exemple Compagnie de bus
MCD : CONDUCTEUR, VOITURE, DESTINATION ; VOITURE (1,1) — ALLER_À — (0,n) DESTINATION ; CONDUIRE (n — n) entre CONDUCTEUR et VOITURE, à une date.

MLD :
- CONDUCTEUR (**NumPermis**, PrénomCond, NomCond, AdrCond, TélCond)
- DESTINATION (**NumDest**, NomDest, Distance)
- VOITURE (**Immat**, DateAchat, NbPlaces, #NumDest)
- CONDUIRE (**#NumPermis, #Immat, DateConduite**)

L’entité CALENDRIER, qui ne contient que la date, ne devient pas une relation : la date entre directement dans la clé de CONDUIRE.
:::

## Les requêtes SQL

:::definition SQL
**SQL** (Structured Query Language) est le langage qui interroge une base de données relationnelle. La requête de sélection a la forme :
```sql
SELECT attributs
FROM relations
WHERE conditions
ORDER BY attribut;
```
:::

:::exemple Requêtes sur la compagnie de bus
Liste des destinations à plus de 300 km, de la plus proche à la plus lointaine :
```sql
SELECT NomDest, Distance
FROM DESTINATION
WHERE Distance > 300
ORDER BY Distance;
```
Voitures qui vont à Saint-Louis (jointure) :
```sql
SELECT VOITURE.Immat, VOITURE.NbPlaces
FROM VOITURE, DESTINATION
WHERE VOITURE.NumDest = DESTINATION.NumDest
  AND DESTINATION.NomDest = 'Saint-Louis';
```
Nombre de voitures par destination :
```sql
SELECT NumDest, COUNT(*) AS NbVoitures
FROM VOITURE
GROUP BY NumDest;
```
:::

:::formule Les compléments utiles de SQL
| Élément | Rôle |
| --- | --- |
| `DISTINCT` | supprime les doublons dans le résultat |
| `ORDER BY … DESC` | trie par ordre décroissant (`ASC`, croissant, par défaut) |
| `COUNT`, `SUM`, `AVG`, `MAX`, `MIN` | compter, additionner, faire la moyenne, prendre le maximum ou le minimum |
| `GROUP BY` | regroupe les lignes pour calculer un total par groupe |
| `HAVING` | pose une condition sur un groupe (après `GROUP BY`) |
| `LIKE 'S%'` | sélectionne les textes qui commencent par S |
:::

:::erreur Erreurs classiques
- Mettre la clé étrangère du **mauvais côté** d’une association hiérarchique : elle va dans la relation côté **1,1**.
- Oublier de créer une relation pour une association **n — n**.
- Oublier la **condition de jointure** quand on interroge plusieurs tables.
:::
