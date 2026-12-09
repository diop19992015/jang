---
titre: Sujet type BFEM — Statistiques à classes (d'après BFEM 2025)
difficulte: 2
type: bfem
annee: 2025
indices:
  - Trie d'abord les valeurs dans les classes, puis complète les fréquences.
  - La médiane se cherche avec l'effectif cumulé n/2 : interpole par Thalès.
  - Pour un pourcentage, mets en commun le dénominateur (l'effectif total).
---

## Énoncé

Le tableau ci-dessous donne les durées d'attente, en minutes, mesurées auprès de 40 clients d'une agence bancaire de Dakar :

| | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 11 | 20 | 31 | 41 | 5 | 12 | 21 | 32 | 42 |
| 6 | 13 | 22 | 33 | 44 | 9 | 14 | 22 | 34 | 46 |
| 15 | 16 | 23 | 35 | 49 | 16 | 17 | 24 | 36 | 17 |
| 18 | 19 | 25 | 38 | 25 | 26 | 27 | 28 | 29 | 29 |

**1.** Regroupe ces données brutes par classes d'amplitude 10, la première classe étant $[0\,;10[$. Dresse un tableau comportant les classes, les effectifs, les fréquences et les fréquences cumulées décroissantes. *(2 pts)*

**2.** Calcule la durée d'attente moyenne. *(1 pt)*

**3.** Quel pourcentage des clients a attendu au plus 30 minutes ? *(1 pt)*

**4.** En utilisant le théorème de Thalès, calcule la médiane des durées d'attente. *(1,5 pt)*

## Solution

**1.** Les classes sont $[0\,;10[$, $[10\,;20[$, $[20\,;30[$, $[30\,;40[$, $[40\,;50[$.

| Classes | $[0\,;10[$ | $[10\,;20[$ | $[20\,;30[$ | $[30\,;40[$ | $[40\,;50[$ |
| --- | --- | --- | --- | --- | --- |
| Effectifs | 4 | 11 | 13 | 7 | 5 |
| Fréquences | 0,10 | 0,275 | 0,325 | 0,175 | 0,125 |
| F. cumulées décroissantes | 1 | 0,90 | 0,625 | 0,30 | 0,125 |

Total : $4+11+13+7+5=40$ ✓

**2.** Classes-milieux : 5, 15, 25, 35, 45.

$$
\bar x=\frac{4\times5+11\times15+13\times25+7\times35+5\times45}{40}=\frac{20+165+325+245+225}{40}=\frac{980}{40}=24{,}5\ \text{min}
$$

**3.** Les durées inférieures ou égales à 30 minutes sont celles des trois premières classes : $4+11+13=28$ clients :

$$
\frac{28}{40}=0{,}70=70\,\%
$$

**4.** $n/2=20$. L'effectif cumulé croissant vaut 15 à 20 minutes et 28 à 30 minutes : la médiane se situe dans $[20\,;30[$. Par interpolation (Thalès) :

$$
\frac{m_e-20}{30-20}=\frac{20-15}{28-15}=\frac5{13}
$$

$$
m_e=20+\frac{50}{13}=20+3{,}846\approx23{,}85\ \text{min}
$$

La médiane vaut environ **23,85 minutes** (à $10^{-2}$ près).
