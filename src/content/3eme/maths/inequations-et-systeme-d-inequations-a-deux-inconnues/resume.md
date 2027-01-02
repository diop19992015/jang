---
titre: Inéquations et système d’inéquations à deux inconnues
accroche: Programme officiel — Activités numériques.
ordre: 5
duree: 40
demo: false
objectifs:
  - Résoudre une inéquation à deux inconnues et représenter la solution dans le plan
  - Résoudre un système d’inéquations par la méthode graphique
  - Résoudre un problème de condition par un système d’inéquations
---

## L’essentiel du chapitre

:::formule Résolution d’une inéquation à une inconnue
- Ajouter ou soustraire un même nombre : le sens ne change pas.
- Multiplier ou diviser par un nombre **positif** : le sens ne change pas.
- Multiplier ou diviser par un nombre **négatif** : on **renverse** le sens ($<$ devient $>$).
:::

:::formule Inéquation à deux inconnues
$$
ax + by \le c
$$
La solution est un **demi-plan** : on trace la droite $ax + by = c$ puis on teste l’origine $O(0, 0)$.
:::

:::formule Trait de la frontière
- $\le$ ou $\ge$ → trait **plein** (la droite fait partie de la solution).
- $<$ ou $>$ → trait **pointillé** (la droite est exclue).
:::

:::formule Système d’inéquations
La solution du système est l’**intersection** des demi-plans : la zone qui vérifie **toutes** les inéquations à la fois (zone hachurée deux fois).
:::

## Méthode express

1. Nommer les inconnues : $x = \dots$, $y = \dots$.
2. Traduire chaque condition en une inéquation (« au plus » → $\le$, « au moins » → $\ge$).
3. Ajouter $x \ge 0$ et $y \ge 0$ si les quantités sont positives.
4. Tracer chaque droite frontière avec ses deux intercepts (plein ou pointillé).
5. Tester l’origine (ou un autre point si elle est sur la frontière) et hachurer selon la convention annoncée (zone solution, ou partie qui ne convient pas).
6. Repérer la zone commune, lire les sommets, vérifier dans toutes les inéquations.

:::erreur Les erreurs qui coûtent des points
1. Oublier de changer le sens en divisant par un nombre négatif.
2. Faire un trait plein pour une inéquation stricte ($<$ ou $>$).
3. Hachurer du mauvais côté faute de tester un point (l’origine, ou un autre point si elle est sur la frontière).
4. Ne retenir qu’un seul demi-plan : un système exige la zone commune.
5. Mélanger « au plus » et « au moins » : relis la phrase avant de traduire.
:::

## Vocabulaire

- **Inéquation** : inégalité contenant une inconnue.
- **Sens de l’inégalité** : direction de l’inégalité ($<$, $>$, $\le$, $\ge$) ; il se renverse quand on multiplie par un négatif.
- **Jeu de solutions** : tableau des couples $(x, y)$ qui vérifient l’inéquation.
- **Demi-plan** : région du plan délimitée par une droite ; elle contient les solutions d’une inéquation.
- **Droite frontière** : droite $ax + by = c$, lieu des points où l’égalité est atteinte.
- **Intersection** : partie du plan vérifiant toutes les conditions du système.
- **Problème de condition** : énoncé où l’on cherche les possibilités compatibles avec plusieurs contraintes (budget, quantité…).
