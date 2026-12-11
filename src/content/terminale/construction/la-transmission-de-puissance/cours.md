---
titre: La transmission de puissance
accroche: Engrenages, roue et vis sans fin, poulies-courroies et chaînes ; rapport de transmission et fréquences de rotation.
series: S3, STIDD
ordre: 2
duree: 50
coefficient: 8
demo: false
statut: publie
partie: Transmission de puissance
source: https://officedubac.sn/wp-content/uploads/2024/07/Construction-S3-1er-gr-2024.pdf
objectifs:
  - Identifier les éléments d’une chaîne cinématique de transmission
  - Calculer les caractéristiques d’un engrenage (diamètre primitif, entraxe)
  - Calculer un rapport de transmission et une fréquence de rotation de sortie
  - Déterminer un sens de rotation
prerequis:
  - Les liaisons mécaniques et le schéma cinématique
---

:::remarque À quoi ça sert au BAC ?
Les sujets demandent de **représenter la chaîne cinématique** du moteur à l’arbre de sortie, puis de **calculer la fréquence de rotation** de sortie. Le rapport de transmission est la clé de ces questions.
:::

## La chaîne cinématique

:::definition Chaîne cinématique
La **chaîne cinématique** est la suite des éléments qui transmettent le mouvement du **moteur** (élément moteur) à l’**organe récepteur** : accouplement, poulies et courroie, engrenages, roue et vis sans fin, chaîne.
:::

## Le rapport de transmission

:::formule Rapport de transmission
$$
r = \frac{N_{\text{sortie}}}{N_{\text{entrée}}} = \frac{\omega_{\text{sortie}}}{\omega_{\text{entrée}}}
$$
$r < 1$ : **réducteur** (la vitesse baisse, le couple augmente). $r > 1$ : **multiplicateur**.
:::

Pour une chaîne de plusieurs étages, les rapports se **multiplient** :
$$
r_{\text{global}} = r_1 \times r_2 \times \dots
$$

## Les engrenages

:::definition Caractéristiques d’une roue dentée
- $Z$ : nombre de dents ; $m$ : **module** (mm), identique pour deux roues qui engrènent.
- Diamètre primitif : $d = m \times Z$.
- Pas : $p = \pi \times m$.
:::

:::formule Engrenage extérieur (deux roues)
$$
r = \frac{N_2}{N_1} = \frac{Z_1}{Z_2} \qquad a = \frac{m\,(Z_1 + Z_2)}{2}
$$
L’indice 1 désigne la roue **menante**, 2 la roue **menée** ; $a$ est l’entraxe. Les deux roues tournent en **sens inverse**.
:::

:::formule Train d’engrenages simple
$$
r = (-1)^n \times \frac{\text{Produit des } Z \text{ menantes}}{\text{Produit des } Z \text{ menées}}
$$
$n$ : nombre de contacts **extérieurs** (chaque contact extérieur inverse le sens de rotation).
:::

## La roue et vis sans fin

:::formule Rapport roue et vis sans fin
$$
r = \frac{N_{\text{roue}}}{N_{\text{vis}}} = \frac{n_{\text{filets}}}{Z_{\text{roue}}}
$$
:::

Elle donne de **grands rapports de réduction** en un seul étage et peut être **irréversible** : la roue ne peut pas entraîner la vis, ce qui sert de sécurité (maintien d’une charge). Les axes sont **orthogonaux**.

:::exemple Réduction par roue et vis
Vis à 2 filets tournant à 800 tr/min ; roue de 40 dents :
$$
N_{\text{roue}} = 800 \times \frac{2}{40} = 40 \text{ tr/min}
$$
:::

## Poulies-courroies et chaînes

:::formule Poulies et courroie (sans glissement)
$$
N_1 \times d_1 = N_2 \times d_2 \quad\Rightarrow\quad r = \frac{N_2}{N_1} = \frac{d_1}{d_2}
$$
Les deux poulies tournent dans le **même sens** (courroie ouverte).
:::

:::formule Pignons et chaîne
$$
N_1 \times Z_1 = N_2 \times Z_2 \quad\Rightarrow\quad r = \frac{Z_1}{Z_2}
$$
:::

| Transmission | Avantages | Limites |
| --- | --- | --- |
| Engrenages | rapport exact, puissances élevées, compact | entraxe court, lubrification |
| Roue et vis sans fin | grand rapport, irréversibilité possible | rendement faible |
| Poulies-courroie | grand entraxe, silencieux, amortit les chocs | glissement possible (courroie plate ou trapézoïdale) |
| Chaîne | grand entraxe, rapport exact, pas de glissement | bruit, lubrification, usure |

:::erreur Erreurs classiques
- Inverser menante et menée dans le rapport $Z_1 / Z_2$.
- Additionner les rapports d’un train au lieu de les **multiplier**.
- Oublier le **nombre de filets** de la vis (une vis à 2 filets fait avancer la roue de 2 dents par tour).
:::
