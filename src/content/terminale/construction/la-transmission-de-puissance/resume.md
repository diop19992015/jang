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

## L’essentiel du chapitre

:::formule Rapports
$$
r = \frac{N_s}{N_e} \qquad \text{Engrenage} : \frac{Z_1}{Z_2} \qquad \text{Roue et vis} : \frac{n_{\text{filets}}}{Z_{\text{roue}}} \qquad \text{Poulies} : \frac{d_1}{d_2}
$$
:::

- Engrenage : $d = mZ$ ; entraxe $a = m(Z_1 + Z_2)/2$ ; sens **inversé** à chaque contact extérieur.
- Plusieurs étages : rapports **multipliés**.
- Roue et vis : grand rapport, peut être **irréversible**.

:::remarque Méthode
Écris la chaîne cinématique (moteur → poulies → vis → roue → pignons → sortie), puis le rapport global, puis $N_s = r \times N_e$.
:::
