---
titre: Trouver la production optimale et le profit maximum
difficulte: 1
type: entrainement
indices:
  - Calcule $RT = P \times Q$ puis le profit $\pi = RT - CT$ pour chaque ligne.
  - Calcule ensuite $Cm = \Delta CT / \Delta Q$ et compare-le au prix.
  - La production optimale est là où le profit est maximal, donc où $Rmarg \geq Cm$ pour la dernière fois.
---

## Énoncé

Une entreprise de production d’œufs du Sine-Saloum vend ses œufs au prix de **800 FCFA la douzaine**. Ses coûts sont les suivants :

| Production (douzaines) | Coût total (FCFA) |
| --- | --- |
| 0 | 120 000 |
| 50 | 180 000 |
| 100 | 235 000 |
| 150 | 290 000 |
| 200 | 350 000 |
| 250 | 420 000 |

**1.** Calculer la recette totale et le profit pour chaque niveau de production. Présenter les résultats dans un tableau.

**2.** Calculer le coût marginal pour chaque intervalle de production.

**3.** Déterminer la production optimale et justifier par la règle $Rmarg = Cm$.

**4.** Calculer le coût moyen aux niveaux 150 et 250 douzaines et dire si l’entreprise est rentable à ces niveaux.

## Solution

**1.** Recette totale : $RT = P \times Q$ avec $P = 800$ FCFA la douzaine ; profit : $\pi = RT - CT$.

| Production (douzaines) | $RT$ (FCFA) | $CT$ (FCFA) | Profit (FCFA) |
| --- | --- | --- | --- |
| 0 | 0 | 120 000 | −120 000 |
| 50 | 40 000 | 180 000 | −140 000 |
| 100 | 80 000 | 235 000 | −155 000 |
| 150 | 120 000 | 290 000 | −170 000 |
| 200 | 160 000 | 350 000 | −190 000 |
| 250 | 200 000 | 420 000 | −220 000 |

**2.** $Cm = \Delta CT / \Delta Q$, avec $\Delta Q = 50$ :

| Intervalles | $\Delta CT$ | $Cm$ (FCFA/douzaine) |
| --- | --- | --- |
| 0 → 50 | 60 000 | 1 200 |
| 50 → 100 | 55 000 | 1 100 |
| 100 → 150 | 55 000 | 1 100 |
| 150 → 200 | 60 000 | 1 200 |
| 200 → 250 | 70 000 | 1 400 |

**3.** La recette marginale vaut le prix, soit $Rmarg = 800$ FCFA pour toutes les unités (prix unique). Or le coût marginal est **partout supérieur** à 800 FCFA (de 1 100 à 1 400 FCFA). La condition $Rmarg \geq Cm$ n’est donc **jamais remplie** : aucune production n’est optimale au sens du profit.

Le profit est maximal (c’est-à-dire le moins mauvais) à **production nulle** : l’entreprise limite sa perte à ses seuls coûts fixes, 120 000 FCFA. Chaque douzaine produite lui coûte plus qu’elle ne lui rapporte et aggrave la perte. La production optimale dans ces conditions est $Q^* = 0$ : il faut cesser l’activité ou agir sur les coûts/prix.

**4.** Coût moyen : $CM = CT / Q$.
- À 150 douzaines : $290\,000 / 150 \approx 1\,933$ FCFA la douzaine.
- À 250 douzaines : $420\,000 / 250 = 1\,680$ FCFA la douzaine.

Dans les deux cas, le coût moyen (1 933 et 1 680 FCFA) est **supérieur** au prix de vente (800 FCFA) : l’entreprise n’est **pas rentable**, elle perd 1 133 FCFA à 150 douzaines et 880 FCFA à 250 douzaines sur chaque douzaine vendue. Elle doit réduire ses coûts (achats d’aliments, effectifs) ou augmenter son prix de vente pour couvrir au minimum son coût moyen.

:::remarque À retenir
Le profit peut être **maximal tout en étant négatif** : la règle $Rmarg = Cm$ donne le « moins mauvais » niveau, à comparer ensuite au **seuil de rentabilité** $P \geq CM$.
:::
