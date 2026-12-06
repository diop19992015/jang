## Les formules de base

:::formule Taux de croissance annuel
$$
g = \frac{V_t - V_{t-1}}{V_{t-1}} \times 100
$$

- $V_t$ : valeur de l'année étudiée ;
- $V_{t-1}$ : valeur de l'année précédente ;
- $g$ est exprimé **en %**.

$g > 0$ : croissance · $g = 0$ : stabilité · $g < 0$ : **décroissance** (récession si elle dure deux trimestres).
:::

:::formule Taux de croissance annuel moyen (longue période)
$$
g_m = \left(\frac{V_n}{V_0}\right)^{\frac{1}{n}} - 1
$$

puis × 100. $V_0$ = année de départ, $V_n$ = année d'arrivée, $n$ = **nombre d'années écoulées**.

Approximation acceptable quand les taux sont faibles :

$$
g_m \approx \frac{V_n - V_0}{n \times V_0} \times 100
$$
:::

:::formule Croissance du PIB par habitant
$$
g_{\text{PIB/hab}} \approx g_{\text{PIB}} - g_{\text{population}}
$$
:::

:::formule Croissance du PIB réel et croissance des prix
$$
g_{\text{PIB nominal}} \approx g_{\text{PIB volume}} + \text{inflation}
$$

Seule la composante **en volume** mesure la production réelle.
:::

## Exemple d'application complet

:::exemple Taux annuel et taux moyen — données du Sénégal (valeurs indicatives, PIB en volume en milliards FCFA)
| Année | PIB en volume |
| --- | --- |
| 2019 | 14 000 |
| 2020 | 13 900 |
| 2021 | 14 900 |
| 2022 | 15 500 |
| 2023 | 16 500 |
:::

**1. Taux de croissance 2020 :**
$$
g_{2020} = \frac{13\,900 - 14\,000}{14\,000} \times 100 = \frac{-100}{14\,000} \times 100 \approx \mathbf{-0{,}7 \ \%}
$$
Interprétation : légère **décroissance** en 2020 (choc de la pandémie).

**2. Taux de croissance 2021 :**
$$
g_{2021} = \frac{14\,900 - 13\,900}{13\,900} \times 100 \approx \mathbf{+7{,}2 \ \%}
$$
Interprétation : **rebond** après la crise.

**3. Taux annuel moyen 2019 → 2023** ($n = 4$ années) :
$$
g_m = \left(\frac{16\,500}{14\,000}\right)^{\frac{1}{4}} - 1 \approx 1{,}0419 - 1 \approx \mathbf{+4{,}2 \ \% \ par\ an}
$$

Avec l'approximation : $g_m \approx 2\,500 / (4 \times 14\,000) \times 100 \approx 4{,}5\,\%$.

**4. Croissance par habitant** si la population croît de 2,7 % par an :
$$
g_{\text{PIB/hab}} \approx 4{,}2 - 2{,}7 = \mathbf{+1{,}5 \ \% \ par\ an}
$$
:::

## Méthode de résolution

1. Lire le tableau : repérer les **colonnes** (année, PIB en volume) et l'**unité** (milliards FCFA).
2. Vérifier qu'on travaille en **volume** (prix constants) : sinon, la croissance mesurée est faussée par l'inflation.
3. Poser la formule adaptée : taux **annuel** (une année) ou taux **moyen** (plusieurs années).
4. Compter $n$ : années **écoulées** ($2023 - 2019 = 4$).
5. Calculer, arrondir au dixième, **interpréter** avec signe et unité.

:::erreur Erreurs fréquentes
- Diviser par $V_t$ au lieu de $V_{t-1}$ (l'année de départ est toujours le **dénominateur**).
- Compter $n = 5$ entre 2019 et 2023 : $n$ est le nombre d'années écoulées, soit **4**.
- Utiliser le PIB **courant** (prix de l'année) au lieu du PIB **en volume**.
- Donner un résultat sans **interprétation** ni **unité**.
:::

:::remarque Règle du 72 (à connaître comme outil de vérification)
Le temps de doublement $t_d$ d'une grandeur qui croît à $g$ % par an se calcule approximativement par :
$$
t_d \approx \frac{72}{g}
$$
Exemple : au rythme de 4,2 % par an, le PIB du Sénégal double en environ $72 / 4{,}2 \approx 17$ ans.
:::
