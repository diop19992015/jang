---
titre: Définition et mesure de la croissance
accroche: Sens strict et large de la croissance, phases du cycle économique et calcul des taux de croissance.
series: L2, STEG
ordre: 1
duree: 35
demo: false
statut: publie
partie: Chapitre 1 — Croissance et développement
source: https://unesdoc.unesco.org/ark:/48223/pf0000191121
objectifs:
  - Distinguer le sens strict et le sens large de la croissance économique
  - Identifier les phases du cycle économique et la tendance de long terme
  - Calculer un taux de croissance annuel à partir du PIB
  - Calculer et interpréter un taux de croissance annuel moyen sur longue période
prerequis:
  - Notion de PIB et de comptabilité nationale (Première)
  - Calcul de pourcentages et de variations en chaîne
  - Lecture de tableaux et de courbes de séries temporelles
---

:::remarque À quoi ça sert au BAC ?
Le BAC ouvre presque toujours par une **question de définition** (« Définissez la croissance économique ») et une **question de calcul** (taux de croissance annuel ou annuel moyen sur un tableau de PIB). Savoir distinguer le sens strict du sens large, nommer les phases du cycle et poser les deux formules de taux vous fait gagner des points rapides et sûrs.
:::

## Deux sens de la croissance économique

:::definition Croissance économique (sens strict)
La **croissance économique**, au sens strict, est l'augmentation **soutenue et durable**, sur une longue période, de la **production de biens et services** d'un pays. Elle se mesure par le taux de variation du **PIB en volume** (prix constants).
:::

:::definition Croissance économique (sens large)
Au **sens large**, la croissance désigne l'ensemble des progrès qui accompagnent cette augmentation de production : progrès **technique**, progrès **social** (santé, éducation), élévation du **niveau de vie** et diversification de l'appareil de production.
:::

:::formule Formule de référence
$$
g = \frac{PIB_{\text{volume},\,t} - PIB_{\text{volume},\,t-1}}{PIB_{\text{volume},\,t-1}} \times 100
$$
:::

:::remarque Croissance et développement : deux notions distinctes
- la **croissance** est **quantitative** : elle mesure *combien* on produit de plus ;
- le **développement** est **quantitatif et qualitatif** : il mesure *comment* la richesse est produite **et répartie** (emploi, santé, éducation, inégalités).

Un pays peut donc croître sans se développer : c'est le cas d'un pays qui exporte davantage de phosphates sans améliorer pour autant l'éducation et la santé de ses populations.
:::

:::exemple La croissance du Sénégal
Le PIB du Sénégal progresse d'environ **4 à 6 % par an** depuis le milieu des années 2010 grâce à l'agriculture, au BTP, aux services (télécoms, transports) et plus récemment à la mise en service du gisement pétrolier offshore de **Sangomar** (2024). Cette croissance se traduit par de nouvelles routes, des usines et des emplois — mais aussi par des inégalités encore fortes entre Dakar et le reste du pays : c'est bien la preuve que croissance et développement restent à distinguer.
:::

## Les fluctuations : le cycle économique

:::definition Cycle économique
Le **cycle économique** est l'alternance, autour de la **tendance de long terme**, de phases d'accélération et de ralentissement de l'activité.
:::

:::formule Les phases du cycle
| Phase | Définition | Évolution du PIB |
| --- | --- | --- |
| **Expansion** | reprise durable : production, emploi et investissements augmentent | en hausse |
| **Sommet** (pic) | fin de l'expansion, tensions sur les prix | au plus haut |
| **Récession** | ralentissement : le PIB **baisse pendant au moins deux trimestres consécutifs** | en baisse |
| **Dépression** | récession **profonde et prolongée** (plusieurs années), chômage très élevé | fortement en baisse |
:::

:::definition Tendance (trend)
La **tendance** est la trajectoire **de long terme** de l'économie, obtenue en lissant les fluctuations : elle correspond à la croissance « normale » autour de laquelle le PIB oscille.
:::

:::exemple La crise de 2020 au Sénégal
En 2020, la pandémie de Covid-19 a fait passer la croissance sénégalaise de +6 % environ à **environ −0,2 %** : les frontières ont fermé, le tourisme et l'aviation se sont effondrés. C'est une **récession** conjoncturelle : l'économie a décroché par rapport à sa **tendance**, avant de rebondir fortement en 2021 (+6,5 % environ).
:::

:::erreur Attention
- **Récession ≠ dépression** : la récession est un ralentissement conjoncturel ; la dépression est un effondrement durable (ex. : la crise de 1929).
- Une seule année de baisse ne suffit pas : on parle de récession après **deux trimestres consécutifs** de baisse du PIB.
- La **tendance** n'est jamais observée telle quelle : elle se déduit par lissage (moyenne mobile).
- Ne jamais mélanger **PIB nominal** (tient compte des prix) et **PIB en volume** (prix constants) : seule la croissance **en volume** mesure la production.
:::

## Le taux de croissance annuel

:::formule Taux de croissance annuel
$$
g = \frac{V_t - V_{t-1}}{V_{t-1}} \times 100
$$

- $g$ : taux de croissance (en %) ;
- $V_t$ : valeur de l'année $t$ (année étudiée) ;
- $V_{t-1}$ : valeur de l'année précédente.
:::

:::methode Calculer un taux de croissance en 4 gestes
1. Repérer les **deux valeurs** et vérifier qu'elles sont exprimées **en volume** (prix constants) et dans la même unité.
2. Poser $g = (V_t - V_{t-1}) \div V_{t-1}$.
3. Multiplier par 100 et arrondir au **dixième**.
4. **Interpréter** : $g > 0$ → croissance ; $g < 0$ → **décroissance** (ou récession) ; toujours écrire l'unité et la période.
:::

:::exemple Calcul type BAC
Le PIB en volume du Sénégal passe de **13 900** à **14 900** milliards FCFA entre 2020 et 2021 :
$$
g = \frac{14\,900 - 13\,900}{13\,900} \times 100 = \frac{1\,000}{13\,900} \times 100 \approx \mathbf{7{,}2 \ \%}
$$
L'économie sénégalaise a donc **crû de 7,2 %** en 2021 : c'est un **rebond** après la crise de 2020.
:::

## Le taux de croissance annuel moyen (longue période)

:::formule Taux annuel moyen sur $n$ années
$$
g_m = \left(\frac{V_n}{V_0}\right)^{\frac{1}{n}} - 1
$$

puis on multiplie par 100. En **approximation** (suffisante au BAC quand les taux sont faibles) :

$$
g_m \approx \frac{V_n - V_0}{n \times V_0} \times 100
$$

- $V_0$ : valeur de l'année de **départ** ; $V_n$ : valeur de l'année d'**arrivée** ;
- $n$ : nombre d'**années écoulées** (et non le nombre de lignes du tableau).
:::

:::exemple Application au Sénégal
Le PIB en volume passe de **14 000** milliards FCFA en 2019 à **16 500** en 2023, soit $n = 4$ années :
$$
g_m = \left(\frac{16\,500}{14\,000}\right)^{\frac{1}{4}} - 1 \approx 1{,}042 - 1 = \mathbf{4{,}2 \ \% \ par\ an}
$$
Avec l'approximation : $g_m \approx 2\,500 / (4 \times 14\,000) = 4{,}5 \%$. L'approximation **surrexpose légèrement** les taux positifs : au BAC, donnez la formule exacte si elle est demandée, l'approximation sinon.
:::

:::erreur Attention
- $n$ est le **nombre d'années écoulées** : entre 2019 et 2023, $n = 4$, pas 5.
- Le taux moyen n'est **pas** la moyenne arithmétique des taux annuels : on utilise la formule à la puissance $1/n$ (taux en **chaîne**).
- Rappeler les unités : « 4,2 % **par an** ».
:::

## Croissance du PIB et croissance par habitant

:::formule Relation fondamentale
$$
g_{\text{PIB/hab}} \approx g_{\text{PIB}} - g_{\text{population}}
$$

La croissance **par habitant** retranche au taux de croissance du PIB le taux de croissance de la population : c'est elle qui mesure réellement l'élévation du niveau de vie.
:::

:::exemple Exemple chiffré
Le PIB du Sénégal croît de **6 %** alors que la population croît de **2,7 %** :
$$
g_{\text{PIB/hab}} \approx 6 - 2{,}7 = \mathbf{3{,}3 \ \% \ par\ an}
$$
Le revenu moyen progresse donc moins vite que la production totale : c'est le défi démographique des pays d'Afrique de l'Ouest.
:::

## La croissance du Sénégal et de l'UEMOA

:::formule Taux de croissance du PIB (valeurs indicatives, en %)
| Année | Sénégal | UEMOA |
| --- | --- | --- |
| 2019 | +6,3 | +5,7 |
| 2020 | −0,2 | −0,1 |
| 2021 | +6,5 | +5,7 |
| 2022 | +3,8 | +5,0 |
| 2023 | +6,3 | +5,6 |
:::

:::remarque Lecture du tableau
- La zone **UEMOA** (15 pays de l'Afrique de l'Ouest utilisant le franc CFA) croit de façon plus **stable** que le Sénégal, qui est davantage exposé aux chocs (agriculture pluviale, tourisme, pétrole).
- En 2020, **tous les pays** ont décroché : la crise du Covid-19 est un choc **mondial**.
- Depuis, le Sénégal fait partie des économies **les plus dynamiques** d'Afrique grâce aux investissements pétroliers, aux infrastructures et à une demande intérieure portée par la jeunesse.
:::

:::remarque Pourquoi mesurer « en volume » ?
Si le PIB passe de 100 à 110 alors que les **prix** ont augmenté de 10 %, la production réelle n'a **pas** changé : la croissance « nominale » n'est qu'une **inflation**. Seul le PIB **en volume** (base = année de prix constants) mesure la croissance réelle.
:::

## Ce qu'il faut retenir

- **Sens strict** : augmentation durable de la production (PIB en volume). **Sens large** : progrès technique, social et élévation du niveau de vie.
- **Croissance ≠ développement** : la croissance mesure la quantité, le développement la répartition et la qualité.
- **Cycle** : expansion → sommet → récession (2 trimestres de baisse) → dépression ; la **tendance** est la trajectoire de long terme.
- **Taux annuel** : $g = (V_t - V_{t-1}) / V_{t-1} \times 100$.
- **Taux annuel moyen** : $g_m = (V_n / V_0)^{1/n} - 1$, avec $n$ = nombre d'années écoulées.
- **Par habitant** : $g_{\text{PIB/hab}} \approx g_{\text{PIB}} - g_{\text{population}}$.
- Toujours interpréter le signe du taux et donner l'unité : « +4,2 % par an ».
