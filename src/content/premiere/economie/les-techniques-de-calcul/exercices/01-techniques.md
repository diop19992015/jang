---
titre: Appliquer taux, indice, part relative et déflation
difficulte: 1
type: entrainement
indices:
  - Pose la formule avant de calculer.
  - Contrôle chaque part relative par la somme 100 %.
  - Volume réel = k(valeur) ÷ k(prix).
---

## Énoncé

La production d’une coopérative de riz de la vallée du Fleuve Sénégal évolue ainsi :

| Année | Production (tonnes) | Prix moyen (FCFA/kg) |
| --- | --- | --- |
| 2023 | 400 t | 500 |
| 2024 | 460 t | 550 |

**1.** Calculer la valeur de la production en 2023 et en 2024 (en FCFA, sachant 1 t = 1 000 kg).

**2.** Calculer le **taux de croissance** de la valeur entre 2023 et 2024, puis son coefficient multiplicateur.

**3.** Calculer le **taux de croissance du volume** (la quantité produite).

**4.** L’indice des prix de la coopérative (base 2023 = 100) vaut combien en 2024 ? En déduire le taux d’inflation interne.

**5.** Sur un total de 10 000 tonnes produites dans la région, la coopérative en fournit 2 500. Calculer sa **part relative** et vérifier le résultat avec une seconde donnée : 3 coopératives ont respectivement 2 500 t, 4 000 t et 3 500 t.

## Solution

**1.** Conversions : 400 t = 400 000 kg ; 460 t = 460 000 kg.
- 2023 : $V_{2023} = 400\,000 \times 500 = \mathbf{200\,000\,000 \ FCFA}$ (200 millions).
- 2024 : $V_{2024} = 460\,000 \times 550 = \mathbf{253\,000\,000 \ FCFA}$ (253 millions).

**2.** 
$$
T_V = \frac{253\,000\,000 - 200\,000\,000}{200\,000\,000} \times 100 = \frac{53\,000\,000}{200\,000\,000} \times 100 = \mathbf{+26{,}5 \ \%}
$$
Coefficient multiplicateur : $k_V = 1 + 26{,}5/100 = \mathbf{1{,}265}$.

**3.** Le volume, c’est la **quantité** : de 400 t à 460 t.
$$
T_q = \frac{460 - 400}{400} \times 100 = \frac{60}{400} \times 100 = \mathbf{+15 \ \%} \qquad (k_q = 1{,}15)
$$

**4.** Indice des prix (base 2023) :
$$
I_{2024} = \frac{p_{2024}}{p_{2023}} \times 100 = \frac{550}{500} \times 100 = \mathbf{110}
$$
Taux : $T_p = 110 - 100 = \mathbf{+10 \ \%}$.

**Contrôle croisé** : la valeur a bougé de $k_q \times k_p = 1{,}15 \times 1{,}10 = 1{,}265$ ✓ — exactement le $k_V$ calculé en 2. La valeur (26,5 %) est bien le **cumul** du volume (15 %) et des prix (10 %) : c’est la preuve que 11,5 points de la hausse sont « physiques » et le reste « inflationniste ».

**5.** Part relative de la coopérative :
$$
PR = \frac{2\,500}{10\,000} \times 100 = \mathbf{25 \ \%}
$$
Vérification avec les trois coopératives : total $= 2\,500 + 4\,000 + 3\,500 = 10\,000$ t ; parts : $25 \% + 40 \% + 35 \% = \mathbf{100 \ \%}$ ✓. Le contrôle des parts relatives (somme exactement 100) est indispensable : il valide toute la colonne d’un tableau.

:::remarque À retenir
$T = \Delta V / V_0 \times 100$ ; $k = 1 + T/100$ ; $I = V_t/V_0 \times 100$ ; parts = $v_i/\sum v \times 100$ (somme 100) ; **valeur = volume × prix** en coefficients multiplicatifs.
:::
