---
titre: L’ordinateur et le système informatique
accroche: Matériel et logiciel, périphériques, mémoires, unités de mesure, système d’exploitation, fichiers et dossiers.
series: STEG
ordre: 1
duree: 40
demo: false
statut: publie
partie: Notions de base
objectifs:
  - Distinguer matériel et logiciel
  - Classer les périphériques d’entrée, de sortie et de stockage
  - Distinguer mémoire vive et mémoire de stockage, et convertir des unités
  - Organiser ses fichiers dans des dossiers
prerequis: []
---

## L’informatique et l’ordinateur

:::definition Informatique
L’**informatique** est le traitement **automatique** de l’information par des machines : les **ordinateurs**. Un ordinateur **reçoit** des données (entrée), les **traite** selon un programme, les **conserve** et **restitue** des résultats (sortie).
:::

Un système informatique comprend :
- le **matériel** (hardware) : tout ce qu’on peut toucher ;
- les **logiciels** (software) : les programmes ;
- les **utilisateurs** et les **données**.

## Le matériel

### L’unité centrale

- Le **processeur** (CPU) exécute les instructions des programmes : c’est le « cerveau » de l’ordinateur.
- La **mémoire vive** (RAM) garde les programmes et les données **en cours d’utilisation**. Elle est rapide mais **volatile** : son contenu s’efface à l’arrêt de l’ordinateur.
- La **mémoire morte** (ROM) contient des programmes de démarrage ; elle n’est pas effacée.
- La **carte mère** relie tous les composants.

### Les périphériques

| Type | Rôle | Exemples |
| --- | --- | --- |
| **Entrée** | faire entrer des données | clavier, souris, scanner, micro, webcam |
| **Sortie** | restituer les résultats | écran, imprimante, haut-parleurs |
| **Entrée-sortie** | les deux | écran tactile, imprimante multifonction |
| **Stockage** | conserver durablement | disque dur, SSD, clé USB, carte mémoire |

## Les unités de mesure

:::definition Bit et octet
Le **bit** (0 ou 1) est la plus petite unité d’information. Un **octet** compte **8 bits** et permet de coder un caractère.
:::

| Unité | Valeur |
| --- | --- |
| 1 kilo-octet (Ko) | 1 024 octets |
| 1 méga-octet (Mo) | 1 024 Ko |
| 1 giga-octet (Go) | 1 024 Mo |
| 1 téra-octet (To) | 1 024 Go |

:::piege 1 000 ou 1 024 ?
En informatique, on utilise traditionnellement les puissances de 2 (1 Ko = 1 024 octets). Les fabricants de disques comptent souvent par 1 000 : c’est pourquoi un disque vendu « 500 Go » affiche un peu moins dans l’ordinateur.
:::

:::exemple Conversion
Une clé USB de 16 Go peut contenir environ $16 \times 1\,024 = 16\,384$ Mo, soit environ 3 200 photos de 5 Mo.
:::

## Les logiciels

| Type | Rôle | Exemples |
| --- | --- | --- |
| **Système d’exploitation** | gère le matériel, les fichiers et les autres programmes | Windows, Linux, Android, macOS |
| **Logiciels d’application** | réaliser une tâche précise | traitement de texte, tableur, logiciel de comptabilité, navigateur |

## Fichiers et dossiers

:::definition Fichier et dossier
- Un **fichier** est un ensemble de données enregistrées sous un **nom** et une **extension** qui indique son type : `facture.xlsx` (tableur), `lettre.docx` (traitement de texte), `photo.jpg` (image), `rapport.pdf`.
- Un **dossier** (répertoire) regroupe des fichiers et d’autres dossiers. L’ensemble forme une **arborescence**.
:::

Le **chemin d’accès** indique l’emplacement d’un fichier : `C:\Comptabilite\2026\facture-mars.xlsx`.

:::methode Bien organiser ses fichiers
1. Créer un dossier par grand thème (Comptabilité, Droit, Économie).
2. Donner des noms clairs, sans caractères spéciaux.
3. Faire des **sauvegardes** régulières sur un autre support (clé USB, disque externe, stockage en ligne).
:::

:::erreur Erreurs classiques
- Confondre **mémoire vive** (temporaire) et **disque dur** (stockage durable).
- Classer l’imprimante parmi les périphériques d’entrée.
- Oublier qu’un octet vaut **8 bits**.
:::
