## Effectifs et fréquences

:::formule Relations de base
$$
N=\sum_i n_i, \qquad f_i=\frac{n_i}{N}, \qquad \sum_i f_i=1 \iff \sum_i 100 f_i\,\%=100\,\%
$$
:::

| Grandeur | Formule | Unité |
| --- | --- | --- |
| Effectif $n_i$ | nombre d’individus | sans unité |
| Fréquence $f_i$ | $n_i/N$ | sans unité (ou %) |
| Effectif total $N$ | $\sum n_i$ | sans unité |

:::remarque Vérification
Si les fréquences sont données en pourcentage, leur somme doit valoir exactement 100 %. Un écart signale une faute de calcul.
:::

## Mesures de position

:::formule Mode, médiane, moyenne
- **Mode** : valeur ayant le plus grand effectif (plusieurs possibles).
- **Médiane** : valeur au rang $\dfrac{N+1}{2}$ de la série **ordonnée**.
- **Moyenne** : $\bar{x}=\dfrac{\sum n_i x_i}{N}=\dfrac{\sum x_i}{N}$ (effectifs tous égaux à 1).
:::

:::formule Quartiles
| Quartile | Rang dans la série ordonnée |
| --- | --- |
| $Q_1$ | $\dfrac{N+1}{4}$ |
| Médiane $Q_2$ | $\dfrac{N+1}{2}$ |
| $Q_3$ | $\dfrac{3(N+1)}{4}$ |
:::

:::formule Étendue et interquartile
$$
R=x_{\max}-x_{\min}, \qquad I=Q_3-Q_1
$$
:::

:::remarque Cas d’un rang non entier
Si $\dfrac{N+1}{4}$ n’est pas entier, on prend la moyenne des deux valeurs qui encadrent ce rang. Exemple : rang 3,75 entre les valeurs d’indice 3 et 4.
:::

## Mesures de dispersion

:::formule Variance et écart-type
$$
V=\frac{\sum n_i(x_i-\bar{x})^2}{N}, \qquad \sigma=\sqrt{V}
$$
:::

:::formule Variance par développement
$$
V=\frac{\sum n_i x_i^2}{N}-\bar{x}^2
$$
Plus rapide quand les calculs sont lourds.
:::

| Indicateur | Ce qu’il mesure | Unité |
| --- | --- | --- |
| Étendue $R$ | amplitude totale | unité des données |
| Interquartile $I$ | amplitude des 50 % centraux | unité des données |
| Variance $V$ | écart moyen au carré | unité **au carré** |
| Écart-type $\sigma$ | écart moyen | unité des données |

:::remarque Interprétation
- $\sigma$ petit → valeurs resserrées autour de la moyenne.
- $\sigma$ grand → valeurs très dispersées.
- La variance est toujours positive ; elle est nulle si toutes les valeurs sont égales.
:::

## Ordre des calculs

1. Effectifs → fréquences.
2. Moyenne.
3. Écarts à la moyenne → carrés → variance → écart-type.
4. Médiane et quartiles : **toujours** sur les valeurs ordonnées.

:::remarque Attention au tableau groupé
Quand les données sont regroupées (classes), la moyenne se calcule en prenant la valeur centrale de chaque classe comme $x_i$, pondérée par l’effectif de la classe.
:::
