---
titre: C4. Mole, grandeurs molaires
accroche: Mole et constante d’Avogadro · Masse molaire · Volume molaire des gaz, densité
series: S1, S2, S3, S4, S5, STIDD
ordre: 29
duree: 40
demo: false
objectifs:
  - Mole et constante d’Avogadro
  - Masse molaire
  - Volume molaire des gaz, densité
---

:::remarque À quoi ça sert au BAC ?
La mole est l’outil de calcul de toutes les questions de chimie : transformer une masse en nombre de moles ($n = m/M$), en nombre d’entités ($N = n \cdot N_A$), en volume de gaz ($V = n \cdot V_m$)… Toute la chimie quantitative du BAC S — équation-bilan, dosage, concentrations — commence par $n = m/M$. Trois à cinq points de chaque sujet de chimie reposent sur ces conversions : les maîtriser, c’est gagner des points « mécaniques » à coup sûr.
:::

## La mole et la constante d’Avogadro

:::definition Mole et quantité de matière
La **mole** (symbole $\mathrm{mol}$) est l’unité de **quantité de matière** $n$ : une mole contient autant d’entités (atomes, molécules, ions…) que d’atomes dans $12\ \mathrm{g}$ de carbone-12. On note **$1\ \mathrm{mol}$**.
:::

:::formule Nombre d’entités
$$
N = n \times N_A
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| Quantité de matière | $n$ | mole ($\mathrm{mol}$) |
| Nombre d’entités | $N$ | sans unité |
| Constante d’Avogadro | $N_A$ | $6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ |

Déduite : $n = N / N_A$.
:::

:::remarque Une mole, c’est combien ?
$N_A = 6{,}02 \times 10^{23} \approx 602\ 000\ 000\ 000\ 000\ 000\ 000\ 000$ entités par mole. C’est l’**équivalent en grains de sable de toutes les plages du Sénégal** : un chiffre gigantesque qui permet de « compter » des milliards de milliards de molécules en travaillant avec de petites masses ($18\ \mathrm{g}$ d’eau = $1\ \mathrm{mol}$ = $6{,}02 \times 10^{23}$ molécules !).
:::

:::methode Passer d’une masse au nombre d’entités
1. Calculer la **masse molaire** $M$ de l’espèce (tableau périodique ou addition des atomes).
2. Convertir la masse en moles : $n = m/M$ ($m$ en $\mathrm{g}$, $M$ en $\mathrm{g/mol}$, $n$ en $\mathrm{mol}$).
3. Passer au nombre d’entités : $N = n \times N_A$.
4. Résultat $N$ en **écriture scientifique** et **sans unité** ; vérifier l’ordre de grandeur ($1\ \mathrm{mol} \approx 6 \times 10^{23}$).
:::

:::exemple Du sel de mer aux ions
Le sel de mer est du chlorure de sodium $\mathrm{NaCl}$ ($M = 58{,}5\ \mathrm{g/mol}$). Pour $m = 11{,}7\ \mathrm{g}$ de sel :

$$
n = \frac{m}{M} = \frac{11{,}7}{58{,}5} = 0{,}2\ \mathrm{mol}
$$

$$
N = n \times N_A = 0{,}2 \times 6{,}02 \times 10^{23} = 1{,}204 \times 10^{23}\ \text{formules élémentaires}
$$

Dissoutes dans l’eau, ces formules libèrent $1{,}204 \times 10^{23}$ ions $\mathrm{Na^+}$ **et** $1{,}204 \times 10^{23}$ ions $\mathrm{Cl^-}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de diviser par $M$ : la masse $m$ (en $\mathrm{g}$) n’est **pas** la quantité de matière.
2. Confondre $N$ (nombre d’entités, **sans unité**) et $n$ (quantité de matière, en $\mathrm{mol}$).
3. Donner $N$ « en mol » : $N$ ne s’exprime pas en unité.
4. Mal placer la puissance de 10 : $1{,}2 \times 10^{23}$ et non $12 \times 10^{23}$.
:::

## La masse molaire

:::definition Masse molaire
La **masse molaire** $M$ d’une espèce chimique est la **masse d’une mole** de cette espèce. Elle s’exprime en **grammes par mole** ($\mathrm{g/mol}$) : elle se lit dans le **tableau périodique** (pour les atomes) ou se calcule à partir de la formule (pour les molécules).
:::

:::formule Masse molaire et quantité de matière
$$
M = \frac{m}{n} \qquad n = \frac{m}{M} \qquad m = n \times M
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| Masse | $m$ | gramme ($\mathrm{g}$) |
| Masse molaire | $M$ | gramme par mole ($\mathrm{g/mol}$) |
| Quantité de matière | $n$ | mole ($\mathrm{mol}$) |
:::

:::methode Calculer la masse molaire d’une molécule
1. Lire la formule : $\mathrm{H_2O}$ contient **2** atomes d’hydrogène et **1** atome d’oxygène.
2. Prendre les masses atomiques dans le tableau périodique : $\mathrm{H} = 1$, $\mathrm{O} = 16$.
3. Additionner en multipliant chaque atome par **son indice** : $M = 2 \times 1 + 16 = 18\ \mathrm{g/mol}$.
4. Vérifier l’ordre de grandeur : une petite molécule a $M$ entre $2$ et $200\ \mathrm{g/mol}$ environ.
:::

:::exemple Quatre masses molaires incontournables
| Espèce | Calcul | $M$ ($\mathrm{g/mol}$) |
| --- | --- | --- |
| Eau $\mathrm{H_2O}$ | $2 \times 1 + 16$ | $18$ |
| Chlorure de sodium $\mathrm{NaCl}$ | $23 + 35{,}5$ | $58{,}5$ |
| Dioxyde de carbone $\mathrm{CO_2}$ | $12 + 2 \times 16$ | $44$ |
| Dioxygène $\mathrm{O_2}$ | $2 \times 16$ | $32$ |

Ces quatre valeurs reviennent à chaque sujet : à connaître par cœur.
:::

:::piege L’oxygène ne « vaut » pas toujours 16
On part **toujours des atomes** puis on multiplie par les indices : $M(\mathrm{O_2}) = 2 \times 16 = 32\ \mathrm{g/mol}$, $M(\mathrm{O_3}) = 48\ \mathrm{g/mol}$. De même, le coefficient devant la formule multiplie la quantité : $2\ \mathrm{mol}$ de $\mathrm{H_2}$ pèsent $2 \times 2 = 4\ \mathrm{g}$, pas $2\ \mathrm{g}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Additionner sans les indices : $M(\mathrm{CO_2}) = 12 + 16 = 28$ au lieu de $44$.
2. Oublier la moitié de la paire dans $\mathrm{O_2}$ : $M = 16$ au lieu de $32\ \mathrm{g/mol}$.
3. Écrire $M$ en $\mathrm{mol/g}$ ou en $\mathrm{g}$ : l’unité est bien $\mathrm{g/mol}$.
4. Utiliser $M$ sans convertir la masse : $m$ doit être en $\mathrm{g}$ avant $n = m/M$.
:::

## Volume molaire des gaz et densité

:::definition Volume molaire
Le **volume molaire** $V_m$ d’un gaz est le volume occupé par **une mole** de ce gaz. Aux **conditions normales de température et de pression** (NTP : $0°\mathrm{C}$ et $1013\ \mathrm{hPa}$), **tous les gaz** occupent le même volume molaire.
:::

:::formule Volume molaire aux NTP
$$
V_m = 22{,}4\ \mathrm{L/mol}
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| Volume molaire (gaz, NTP) | $V_m$ | litre par mole ($\mathrm{L/mol}$) |
| Volume du gaz | $V$ | litre ($\mathrm{L}$) |
| Quantité de matière | $n$ | mole ($\mathrm{mol}$) |

Déduites : $V = n \times 22{,}4$ et $n = V / 22{,}4$.
:::

:::remarque Trois points de vigilance
- Les $22{,}4\ \mathrm{L}$ ne valent que pour un corps **à l’état gazeux** : $18\ \mathrm{mL}$ d’eau liquide contiennent bien $1\ \mathrm{mol}$ de $\mathrm{H_2O}$, mais son volume n’est **pas** $22{,}4\ \mathrm{L}$ !
- La règle vaut pour **tous les gaz** ($\mathrm{O_2}$, $\mathrm{CO_2}$, air…) : à $0°\mathrm{C}$, $1\ \mathrm{mol}$ de n’importe quel gaz occupe $22{,}4\ \mathrm{L}$.
- Aux conditions ambiantes ($20°\mathrm{C}$, $1013\ \mathrm{hPa}$), $V_m \approx 24\ \mathrm{L/mol}$ : si le sujet fournit $24\ \mathrm{L/mol}$, c’est cette valeur qu’on utilise.
:::

:::methode Calculer le volume d’un gaz
1. Vérifier que la substance est un **gaz** et repérer les conditions ($0°\mathrm{C}$, $1013\ \mathrm{hPa}$ → $22{,}4\ \mathrm{L/mol}$).
2. Convertir la masse en moles : $n = m/M$.
3. Appliquer $V = n \times 22{,}4\ \mathrm{L/mol}$.
4. Convertir en $\mathrm{mL}$ si demandé : $1\ \mathrm{L} = 1000\ \mathrm{mL}$.
:::

:::exemple Le volume d’un dioxygène
Quel volume occupe $3{,}2\ \mathrm{g}$ de $\mathrm{O_2}$ à $0°\mathrm{C}$ et $1013\ \mathrm{hPa}$ ?

$$
n = \frac{m}{M} = \frac{3{,}2}{32} = 0{,}1\ \mathrm{mol} \qquad V = n \times V_m = 0{,}1 \times 22{,}4 = 2{,}24\ \mathrm{L}
$$

Soit $2{,}24\ \mathrm{L} = 2240\ \mathrm{mL}$ de dioxygène.
:::

:::formule Densité d’un gaz
$$
d = \frac{M}{M_{\text{air}}} = \frac{M}{29}
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| Densité du gaz | $d$ | sans unité |
| Masse molaire du gaz | $M$ | gramme par mole ($\mathrm{g/mol}$) |
| Masse molaire de l’air | $M_{\text{air}}$ | $29\ \mathrm{g/mol}$ |
:::

:::remarque Lire une densité
- $d > 1$ : le gaz est **plus lourd que l’air** : $\mathrm{CO_2}$ a $d = 44/29 \approx 1{,}52$ → il se dépose au fond d’une pièce mal ventilée.
- $d < 1$ : le gaz est **plus léger que l’air** : $\mathrm{H_2}$ a $d = 2/29 \approx 0{,}07$, le méthane $\mathrm{CH_4}$ a $d = 16/29 \approx 0{,}55$ → ils s’élèvent (ballons, montgolfières).
- L’air lui-même a $d = 1$ : c’est le mélange de $\mathrm{N_2}$ ($M = 28$) et $\mathrm{O_2}$ ($M = 32$), de masse molaire moyenne $29\ \mathrm{g/mol}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $V_m = 22{,}4\ \mathrm{L/mol}$ pour un **liquide** ou un solide (la règle est réservée aux gaz).
2. Oublier $n = m/M$ avant $V = n \cdot V_m$ : donner la masse comme si c’était une quantité de matière.
3. Confondre densité $d = M/29$ (**sans unité**, rapport de masses molaires) et masse volumique $\rho$ (en $\mathrm{g/cm^3}$).
4. Oublier l’unité du volume final ($\mathrm{L}$ ou $\mathrm{mL}$) dans la réponse.
:::

## Ce qu’il faut retenir

- **Mole** ($\mathrm{mol}$) : unité de quantité de matière ; $N = n \cdot N_A$ avec $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ ; $N$ est un nombre **sans unité**.
- **Masse molaire** $M$ en $\mathrm{g/mol}$ : $n = m/M$ et $m = n \cdot M$ ; $M$ se calcule en additionnant les masses atomiques **multipliées par les indices** ($M(\mathrm{H_2O}) = 18$, $M(\mathrm{NaCl}) = 58{,}5$, $M(\mathrm{CO_2}) = 44$, $M(\mathrm{O_2}) = 32\ \mathrm{g/mol}$).
- **Volume molaire des gaz** : aux NTP ($0°\mathrm{C}$, $1013\ \mathrm{hPa}$), $V_m = 22{,}4\ \mathrm{L/mol}$ pour **tout gaz** ; $V = n \cdot V_m$.
- **Densité d’un gaz** : $d = M/29$ (sans unité) ; $d > 1$ : plus lourd que l’air ; $d < 1$ : plus léger.
- **Chaîne de conversions** : $m \xrightarrow{\;/M\;} n \xrightarrow{\;\times N_A\;} N$ et $n \xrightarrow{\;\times 22{,}4\;} V$ — chaque résultat avec son unité.
- Au BAC : dès la lecture d’un énoncé, repérer « masse → moles » : presque tout le calcul en dépend.
