---
titre: P3. Intensité du courant électrique
accroche: Débit de charges · Ampèremètre, calibre, incertitude · Loi des nœuds
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 50
demo: false
objectifs:
  - Débit de charges
  - Ampèremètre, calibre, incertitude
  - Loi des nœuds
---

:::remarque À quoi ça sert au BAC ?
La mesure de l’intensité est l’un des grands classiques du BAC S : brancher un ampèremètre, choisir le bon calibre, écrire une incertitude, appliquer la loi des nœuds dans un circuit ramifié. Ces questions rapportent des points sûrs et conditionnent la réussite des mesures qui suivent (tension, résistance, loi d’Ohm).
:::

## Le débit de charges

:::definition Intensité du courant
L’**intensité** du courant est le **débit de charges**, c’est-à-dire la quantité de charge qui traverse une section de conducteur par unité de temps.
:::

:::formule Débit de charges
$$
I = \frac{q}{t} = \frac{\Delta q}{\Delta t}
$$

- $I$ : intensité en ampères ($\mathrm{A}$) ;
- $q$ : quantité de charge en coulombs ($\mathrm{C}$) ;
- $t$ : durée en secondes ($\mathrm{s}$) ;
- $1\ \mathrm{A} = 1\ \mathrm{C/s}$.
:::

:::exemple Mesurer un débit
Un courant de $I = 0{,}2\ \mathrm{A}$ circule dans un fil : en $t = 10\ \mathrm{s}$, la charge qui traverse une section vaut

$$
q = I \cdot t = 0{,}2 \times 10 = 2\ \mathrm{C}
$$

soit un nombre d’électrons $n = \dfrac{q}{e} = \dfrac{2}{1{,}6 \times 10^{-19}} = 1{,}25 \times 10^{19}$ électrons.
:::

:::remarque Un ampère, ça représente quoi ?
Le courant d’une lampe de poche vaut environ $0{,}3\ \mathrm{A}$, celui d’un fer à repasser environ $5\ \mathrm{A}$, et $1\ \mathrm{A}$ correspond au passage de $1\ \mathrm{C}$ en une seconde, soit $6{,}25 \times 10^{18}$ électrons par seconde.
:::

## L’ampèremètre

:::definition Ampèremètre
L’**ampèremètre** est l’appareil qui mesure l’intensité du courant. Il se branche **en série** avec le dipôle à mesurer : tout le courant doit le traverser. Son symbole est un **A** dans un cercle.
:::

:::methode Brancher un ampèremètre correctement
1. Couper le générateur avant de câbler.
2. Brancher l’ampèremètre **en série** : ouvrir le circuit et glisser l’appareil dans la boucle.
3. Repérer la **borne négative (commune)** et la borne de **calibre** (+ ou +1 A, +5 A…).
4. Régler le calibre **au-dessus** de la valeur attendue.
5. Si l’aiguille part vers la gauche (dérochage), inverser les bornes du courant continu.
:::

:::formule Calibre et lecture
| Calibre | Résolution (incertitude type) |
| --- | --- |
| $0 \sim 0{,}6\ \mathrm{A}$ | $\pm 0{,}02\ \mathrm{A}$ |
| $0 \sim 5\ \mathrm{A}$ | $\pm 0{,}1\ \mathrm{A}$ |
:::

:::erreur Les erreurs qui coûtent des points
1. Brancher l’ampèremètre **en dérivation** : c’est un court-circuit, l’appareil est hors service.
2. Choisir un calibre trop petit : l’aiguille « s’écrase » sur la droite, risque de casse.
3. Oublier l’incertitude dans la rédaction : $I = (0{,}32 \pm 0{,}02)\ \mathrm{A}$.
:::

:::piege Le piège du court-circuit
Un ampèremètre a une résistance **très faible** : branché en dérivation, il relie les deux points par un quasi-circuit court : le courant devient très élevé et l’appareil (ou la pile) peut griller. C’est le point le plus sanctionné sur la manipulation.
:::

## Incertitude de mesure

:::definition Incertitude
L’**incertitude** $U(I)$ traduit la précision de la mesure : la valeur vraie se situe dans l’intervalle $[I - U(I);\ I + U(I)]$.
:::

:::formule Incertitude absolue et relative
- Incertitude absolue : $U(I) = $ résolution de l’échelle utilisée (par ex. $\pm 0{,}02\ \mathrm{A}$).
- Incertitude relative :

$$
\frac{U(I)}{I} \times 100\ \mathrm{\%}
$$

:::

:::exemple Écrire une mesure
Avec le calibre $0 \sim 0{,}6\ \mathrm{A}$, l’aiguille indique $0{,}32\ \mathrm{A}$ :

$$
I = (0{,}32 \pm 0{,}02)\ \mathrm{A} \qquad \text{soit} \qquad \frac{0{,}02}{0{,}32} \times 100 \approx 6\ \mathrm{\%}
$$

Si l’on passe au calibre $0 \sim 5\ \mathrm{A}$, $I = (3{,}2 \pm 0{,}1)\ \mathrm{A}$, soit $\approx 3\ \mathrm{\%}$ : on choisit toujours le calibre qui donne la **plus petite incertitude relative**, sans dépasser le maximum.
:::

## Loi des nœuds

:::definition Nœud
Un **nœud** (ou nœud du circuit) est un point où trois fils ou plus se rencontrent : le courant qui entre doit forcément ressortir.
:::

:::formule Loi des nœuds (loi de Kirchhoff des courants)
En tout point d’un circuit, la somme des intensités qui **entrent** est égale à la somme des intensités qui **sortent** :

$$
\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}
$$

:::

:::exemple Appliquer la loi des nœuds
Un point reçoit $I_1 = 0{,}6\ \mathrm{A}$ et $I_2 = 0{,}9\ \mathrm{A}$. Le courant total qui part est :

$$
I = I_1 + I_2 = 0{,}6 + 0{,}9 = 1{,}5\ \mathrm{A}
$$

À la sortie, deux branches portent $1{,}5\ \mathrm{A}$ qui se séparent en $0{,}6\ \mathrm{A}$ et $0{,}9\ \mathrm{A}$ : la loi est vérifiée.
:::

:::methode Démontrer la loi des nœuds sur un schéma
1. Entourer un nœud (ou un ensemble de points reliés par des fils).
2. Lister les courants qui **entrent** dans la zone et ceux qui **sortent**.
3. Écrire $\sum I_{\text{entre}} = \sum I_{\text{sort}}$ et remplacer par les valeurs.
4. Vérifier numériquement : les deux membres doivent être égaux (à l’incertitude près).
:::

:::remarque Conservation de la charge
La loi des nœuds traduit la **conservation de la charge** : les électrons ne disparaissent pas à un nœud. Ce qui entre sort : c’est exactement la même logique que pour l’eau dans un réseau de canalisations.
:::

## Ce qu’il faut retenir

- L’intensité est le **débit de charges** : $I = q/t$, $1\ \mathrm{A} = 1\ \mathrm{C/s}$.
- L’**ampèremètre** se branche **en série**, avec un calibre **supérieur** à la valeur attendue.
- Une mesure s’écrit avec son **incertitude** : $I = (0{,}32 \pm 0{,}02)\ \mathrm{A}$ ; on choisit le calibre qui minimise l’incertitude relative.
- Un ampèremètre en dérivation provoque un **court-circuit** : c’est l’erreur la plus grave.
- **Loi des nœuds** : $\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}$ — la charge se conserve en tout point du circuit.
- En dérivation : $I = I_1 + I_2$ ; en série : $I = I_1 = I_2$.
