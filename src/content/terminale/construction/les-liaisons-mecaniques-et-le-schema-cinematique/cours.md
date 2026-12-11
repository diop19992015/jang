---
titre: Les liaisons mécaniques et le schéma cinématique
accroche: Degrés de liberté, liaisons normalisées, solutions technologiques, classes d’équivalence et schéma cinématique.
series: S3, STIDD
ordre: 1
duree: 50
coefficient: 8
demo: false
statut: publie
partie: Analyse technologique
source: https://officedubac.sn/wp-content/uploads/2024/07/Construction-S3-1er-gr-2024.pdf
objectifs:
  - Identifier les classes d’équivalence d’un mécanisme à partir du dessin d’ensemble
  - Nommer une liaison à partir de ses degrés de liberté
  - Associer une liaison à sa solution technologique
  - Tracer le schéma cinématique d’un mécanisme
prerequis:
  - Lecture d’un dessin d’ensemble et de sa nomenclature
  - Repère orthonormé dans l’espace
---

:::remarque À quoi ça sert au BAC ?
L’épreuve de **construction mécanique** de S3 (coefficient 8) commence par l’**analyse technologique** d’un mécanisme : tracer le **schéma cinématique**, nommer les **liaisons** entre pièces et la **solution technologique** retenue. Ces questions valent plusieurs points et conditionnent tout le reste.
:::

## Les degrés de liberté

Dans l’espace, un solide libre peut faire **six mouvements élémentaires** par rapport à un autre : trois **translations** ($T_x$, $T_y$, $T_z$) et trois **rotations** ($R_x$, $R_y$, $R_z$).

:::definition Degré de liberté
Un **degré de liberté** est un mouvement élémentaire **possible** entre deux pièces. Une liaison **supprime** certains mouvements : elle laisse $6 - k$ degrés de liberté si elle en supprime $k$.
:::

## Les liaisons normalisées

| Liaison | Degrés de liberté | Mouvements possibles |
| --- | --- | --- |
| Encastrement (liaison fixe) | 0 | aucun |
| Pivot | 1 | 1 rotation |
| Glissière | 1 | 1 translation |
| Hélicoïdale | 1 | rotation et translation liées (vis-écrou) |
| Pivot glissant | 2 | 1 rotation + 1 translation de même axe |
| Sphérique à doigt | 2 | 2 rotations |
| Rotule (sphérique) | 3 | 3 rotations |
| Appui plan | 3 | 2 translations + 1 rotation |
| Linéaire annulaire (sphère-cylindre) | 4 | 1 translation + 3 rotations |
| Linéaire rectiligne (cylindre-plan) | 4 | 2 translations + 2 rotations |
| Ponctuelle (sphère-plan) | 5 | 2 translations + 3 rotations |

:::methode Reconnaître une liaison
1. Placer un repère sur la zone de contact.
2. Pour chacun des six mouvements, se demander : **est-il possible** sans déformer les pièces ?
3. Compter les mouvements possibles et lire le nom dans le tableau.
:::

## Les solutions technologiques

| Liaison | Solutions courantes |
| --- | --- |
| Encastrement | vis, goujons, goupilles, frettage, clavette avec arrêt axial, soudure |
| Pivot | roulements (à billes, à rouleaux), coussinets (bagues de frottement) avec arrêts axiaux |
| Glissière | clavette ou cannelures avec possibilité de coulisser, queue d’aronde, rails et patins |
| Hélicoïdale | système vis-écrou |
| Pivot glissant | arbre cylindrique dans un alésage, sans arrêt axial |

:::piege Une clavette ne fait pas tout
Une clavette seule supprime la **rotation** relative : avec un **arrêt axial** (écrou, anneau élastique, épaulement) elle réalise un **encastrement** ; sans arrêt axial, elle laisse coulisser et réalise une **glissière**.
:::

## Classes d’équivalence et schéma cinématique

:::definition Classe d’équivalence
Une **classe d’équivalence** est un ensemble de pièces **sans mouvement relatif** entre elles (liées par encastrement). On la note par une lettre ou par la liste de ses repères, par exemple $\{1, 2, 3\}$.
:::

:::methode Tracer le schéma cinématique
1. Colorier sur le dessin d’ensemble les pièces de chaque classe d’équivalence (les roulements et les joints sont mis à part).
2. Construire le **graphe des liaisons** : un cercle par classe, un trait par liaison, avec son nom.
3. Placer les symboles normalisés des liaisons aux bons endroits, en respectant la **position relative** des axes.
4. Relier les symboles par des traits représentant les classes, de couleurs différentes.
:::

:::definition Schéma cinématique minimal
Il ne représente que les **mouvements** : une seule liaison équivalente entre deux classes (par exemple, deux roulements entre un arbre et un carter forment **une** liaison pivot).
:::

## La désignation normalisée

Les éléments standard de la nomenclature ont une **désignation normalisée** qui permet de les commander. Exemples :

- **Vis à tête hexagonale ISO 4017 M8 × 30** : vis à tête hexagonale, diamètre 8 mm, longueur 30 mm ;
- **Roulement à une rangée de billes à contact radial**, défini par son type et ses dimensions (alésage, diamètre extérieur, largeur) ;
- **Anneau élastique pour arbre 20 × 1,2** : arrêt axial d’un arbre de diamètre 20 mm.

:::erreur Erreurs classiques
- Mettre deux pièces encastrées dans des classes différentes.
- Représenter deux liaisons pivot là où deux roulements guident un même arbre (une seule liaison équivalente).
- Oublier les arrêts axiaux et confondre pivot et pivot glissant.
:::
