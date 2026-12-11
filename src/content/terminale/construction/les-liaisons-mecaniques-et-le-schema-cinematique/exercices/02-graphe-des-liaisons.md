---
titre: Construire un graphe des liaisons
difficulte: 2
type: entrainement
indices:
  - Regroupe d’abord les pièces encastrées entre elles.
  - Un cercle par classe, un trait par liaison.
---

## Énoncé

Un mécanisme de bride de serrage comprend : un **bâti** {1, 2} ; une **vis** {3, 4} qui se visse dans le bâti ; un **patin** 5 lié à l’extrémité de la vis par une rotule et qui glisse sur la pièce à serrer posée sur le bâti.

**1.** Lister les classes d’équivalence.

**2.** Construire le graphe des liaisons.

## Solution

**1.** Trois classes : A = bâti {1, 2} ; B = vis {3, 4} ; C = patin {5}.

**2.** Graphe des liaisons :

| Entre | Liaison | Justification |
| --- | --- | --- |
| A et B | hélicoïdale | la vis tourne et avance dans le taraudage du bâti |
| B et C | rotule (sphérique) | l’extrémité sphérique de la vis tourne librement dans le patin |
| C et la pièce serrée | appui plan | le patin s’appuie à plat sur la pièce |

La rotule permet au patin de rester **à plat** sur la pièce pendant que la vis tourne : le patin ne tourne pas avec la vis et n’abîme pas la surface serrée.
