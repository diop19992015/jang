---
titre: Lire une courbe et interpoler
difficulte: 1
type: entrainement
indices:
  - Lis d'abord les axes et leurs unités avant de calculer.
  - Le taux de variation se rapporte à la première valeur.
  - Pour interpoler, cherche l'intervalle qui contient la valeur demandée.
---

## Énoncé

Le tableau ci-dessous donne l’évolution de la production d’une coopérative rizicole de la vallée du fleuve Sénégal (en tonnes) :

| Année | 2019 | 2020 | 2021 | 2022 | 2023 |
| --- | --- | --- | --- | --- | --- |
| Production (t) | 800 | 950 | 1100 | 1250 | 1400 |

**1.** Calculer le taux de variation de la production entre 2019 et 2020.

**2.** Calculer la variation moyenne annuelle entre 2019 et 2023 (en tonnes par an).

**3.** En supposant une évolution régulière, estimer la production pour l’année 2021,5 (milieu de l’intervalle 2021-2022).

**4.** Estimer la production de l’année 2022,5 par interpolation linéaire.

**5.** Estimer la production de 2024 par extrapolation, puis préciser pourquoi cette valeur est moins fiable.

## Solution

**1.** Taux de variation entre 2019 et 2020 :

$$
t=\frac{950-800}{800}\times100=\frac{150}{800}\times100=18{,}75\,\%.
$$

La production a augmenté de **18,75 %** en un an.

**2.** La variation totale entre 2019 et 2023 vaut :

$$
1400-800=600 \text{ t}
$$

sur 4 années (2023 − 2019 = 4). La variation moyenne annuelle est donc :

$$
\frac{600}{4}=150 \text{ tonnes par an}.
$$

**3.** Pour $x=2021{,}5$, on utilise l’intervalle $[2021\,;2022]$ avec $y_1=1100$ (2021) et $y_2=1250$ (2022) :

$$
y=1100+\frac{1250-1100}{2022-2021}\times(2021{,}5-2021)=1100+150\times0{,}5=1175 \text{ t}.
$$

L’estimation est de **1 175 tonnes**.

**4.** Pour $x=2022{,}5$, on utilise l’intervalle $[2022\,;2023]$ avec $y_1=1250$ (2022) et $y_2=1400$ (2023) :

$$
y=y_1+\frac{y_2-y_1}{x_2-x_1}(x-x_1)=1250+\frac{1400-1250}{2023-2022}\times(2022{,}5-2022)
$$

$$
y=1250+150\times0{,}5=1250+75=1325 \text{ t}.
$$

L’estimation est de **1 325 tonnes**.

**5.** Pour 2024, on prolonge la tendance observée entre 2022 et 2023 (+150 t/an) :

$$
y_{2024}=1400+150=1550 \text{ t}.
$$

Cette valeur de **1 550 tonnes** est une extrapolation : elle suppose que la tendance se poursuit à l’identique, alors que sécheresse, prix ou surface cultivée peuvent changer. Une interpolation reste plus fiable car elle s’appuie sur des mesures de part et d’autre.
