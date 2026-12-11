---
titre: Nommer des liaisons et leurs solutions technologiques
difficulte: 2
type: bac
indices:
  - Liste les mouvements possibles entre les deux pièces.
  - Repère les arrêts axiaux (écrou, anneau élastique, épaulement).
---

## Énoncé

Dans un réducteur, on relève les contacts suivants :

1. Un arbre de sortie est guidé dans le corps par deux roulements à billes, avec un épaulement et un anneau élastique qui l’empêchent de se déplacer axialement.
2. Une roue dentée est montée sur l’arbre avec une clavette et maintenue par un écrou.
3. Un baladeur est monté sur un arbre cannelé et peut se déplacer le long de l’arbre.
4. Une vis de manœuvre tourne dans un écrou fixe et avance en tournant.

Pour chaque cas, donner le nom de la liaison, le nombre de degrés de liberté et la solution technologique.

## Solution

| Cas | Liaison | ddl | Solution technologique |
| --- | --- | --- | --- |
| 1. Arbre / corps | Pivot | 1 | deux roulements à billes + arrêts axiaux (épaulement, anneau élastique) |
| 2. Roue / arbre | Encastrement | 0 | clavette (rotation bloquée) + écrou (translation bloquée) |
| 3. Baladeur / arbre | Glissière | 1 | cannelures, sans arrêt axial |
| 4. Vis / écrou | Hélicoïdale | 1 | système vis-écrou : rotation et translation liées par le pas |

Pour la liaison hélicoïdale, la translation est imposée par la rotation : un tour de vis fait avancer d’un **pas** (multiplié par le nombre de filets).
