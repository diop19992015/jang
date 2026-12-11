---
titre: Le système d’information et les bases de données
accroche: Donnée et information, système d’information, fichiers et bases de données, tables, champs, enregistrements et clés.
series: STEG
ordre: 2
duree: 45
demo: false
statut: publie
partie: Système d’information
objectifs:
  - Distinguer donnée et information
  - Décrire les fonctions d’un système d’information
  - Expliquer les limites des fichiers séparés et l’intérêt d’une base de données
  - Identifier table, champ, enregistrement, clé primaire et clé étrangère
prerequis:
  - Le tableur au service de la gestion
---

## Donnée et information

:::definition Donnée et information
- Une **donnée** est un fait brut : « 250 », « Ndiaye », « 12/03/2026 ».
- Une **information** est une donnée **interprétée**, qui a un sens pour celui qui la reçoit et l’aide à décider : « le client Ndiaye doit 250 000 F depuis le 12 mars ».
:::

Une information de qualité est **exacte**, **pertinente** (utile à la décision), **disponible à temps** et **compréhensible**.

## Le système d’information

:::definition Système d’information
Le **système d’information** (SI) est l’ensemble des **ressources** (personnes, matériels, logiciels, procédures, données) qui permettent de :
1. **collecter** les informations ;
2. les **mémoriser** (stocker) ;
3. les **traiter** (calculer, trier, regrouper) ;
4. les **diffuser** aux personnes qui en ont besoin.
:::

Le SI relie le **système de décision** (la direction) et le **système opérant** (les services qui produisent et vendent). Une partie du SI est **automatisée** : c’est le **système informatique**.

## Des fichiers aux bases de données

:::definition Fichier
Un **fichier** est un ensemble d’**enregistrements** de même nature (un fichier clients, un fichier articles). Chaque enregistrement est composé de **champs** (rubriques) : numéro, nom, adresse…
:::

Quand chaque service tient ses propres fichiers, apparaissent :
- la **redondance** : la même donnée est saisie plusieurs fois (l’adresse du client au service commercial et à la comptabilité) ;
- l’**incohérence** : une modification faite dans un fichier ne l’est pas dans l’autre ;
- des difficultés de **partage** et de mise à jour.

:::definition Base de données
Une **base de données** est un ensemble de données **structurées**, **non redondantes** et **partagées** par plusieurs utilisateurs. Elle est gérée par un **système de gestion de base de données** (SGBD : Access, MySQL, LibreOffice Base…) qui permet de créer, modifier, interroger et protéger les données.
:::

## Le vocabulaire des bases relationnelles

| Terme | Sens | Exemple |
| --- | --- | --- |
| **Table** | ensemble de données sur un même sujet | CLIENT |
| **Champ** (attribut) | une colonne, une caractéristique | NomClient |
| **Enregistrement** (ligne) | une occurrence | le client n° 15, Ndiaye, Thiès |
| **Clé primaire** | champ qui identifie chaque ligne de façon **unique** | NumClient |
| **Clé étrangère** | champ qui reprend la clé primaire d’une autre table et crée le **lien** | NumClient dans la table FACTURE |

:::exemple Une base de facturation
- CLIENT (**NumClient**, NomClient, VilleClient)
- FACTURE (**NumFacture**, DateFacture, MontantTTC, #NumClient)

Le nom du client n’est enregistré **qu’une fois**, dans CLIENT ; chaque facture le retrouve grâce à la clé étrangère NumClient. Si le client déménage, on modifie sa ville **une seule fois**.
:::

:::erreur Erreurs classiques
- Confondre donnée (brute) et information (interprétée).
- Choisir comme clé primaire un champ qui peut se répéter (le nom).
- Recopier les informations du client dans chaque facture : c’est de la redondance.
:::
