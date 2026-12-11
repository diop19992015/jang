---
titre: "P13. Effet photoélectrique : mise en évidence et interprétation"
accroche: Seuil photoélectrique · Le photon, E = h·ν · Dualité onde-corpuscule
series: S1, S2, S3, S4, S5, STIDD
ordre: 23
duree: 40
demo: false
statut: publie
objectifs:
  - Seuil photoélectrique
  - Le photon, E = h·ν
  - Dualité onde-corpuscule
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
L’effet photoélectrique est la **preuve expérimentale de la quantification de l’énergie** et l’entrée du programme dans le monde de la physique moderne. Le BAC y pose trois questions types : expliquer l’existence d’un **seuil** (fréquence minimale), écrire la **relation d’Einstein** $E_c = h\nu - W$ et interpréter le rôle de l’intensité lumineuse. C’est un chapitre court où les points se prennent par une bonne rédaction et une correcte unité ($h = 6{,}63 \times 10^{-34}$ J·s).

:::

## Mise en évidence de l’effet photoélectrique

:::definition Effet photoélectrique
L’**effet photoélectrique** est l’émission d’électrons par une surface métallique (cathode) lorsqu’elle est éclairée par une lumière de fréquence suffisamment grande. Les électrons émis sont appelés **photoélectrons**.

Expérience de Lenard (1902) : une lumière éclaire une cathode ; les photoélectrons sont recueillis par une anode et mesurés sous forme de courant.
:::

:::formule Résultats expérimentaux
| Observation | Interprétation |
| --- | --- |
| Courant nul si $\nu < \nu_0$ (quel que soit l’éclairement) | il existe un **seuil** de fréquence |
| $E_c$ max des photoélectrons dépend de $\nu$ seulement | l’énergie dépend de la **couleur**, pas de l’intensité |
| Augmenter l’intensité augmente le **nombre** d’électrons (courant) | l’intensité conditionne le **flux** de photons |
| Émission **instantanée** ($< 10^{-9}$ s) | pas de temps d’accumulation énergétique |
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que la lumière intense finit toujours par arracher un électron : **faux**, si $\nu < \nu_0$, aucun électron n’est émis, même avec une lampe très puissante.
2. Confondre intensité lumineuse (nombre de photons) et fréquence (énergie par photon).
3. Oublier que l’effet est instantané : le modèle ondulatoire classique ne l’explique pas (il prévoyait un temps d’accumulation).
:::

## Le seuil photoélectrique

:::formule Énergie de liaison et seuil
Chaque métal a une **fonction de travail** $W$ : énergie minimale pour arracher un électron.

$$
\boxed{h\,\nu_0 = W} \qquad \text{seuil : } \nu_0 = \frac{W}{h}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Fonction de travail | $W$ | joule (J) |
| Fréquence seuil | $\nu_0$ | hertz (Hz) |
| Constante de Planck | $h$ | $6{,}63 \times 10^{-34}$ J·s |

- Si $\nu < \nu_0$ : **aucun** électron n’est émis.
- Si $\nu > \nu_0$ : les électrons sont émis, l’excès d’énergie devient énergie cinétique.
:::

:::formule Longueur d’onde seuil
$$
\lambda_0 = \frac{c}{\nu_0} = \frac{h\,c}{W}
$$

Exemple : pour un métal de $W = 3{,}0$ eV :
$$
\lambda_0 = \frac{6{,}63 \times 10^{-34} \times 3 \times 10^{8}}{3{,}0 \times 1{,}6 \times 10^{-19}} = 4{,}1 \times 10^{-7}\ \text{m} = 410\ \text{nm}
$$

Il faut de la lumière **violette ou ultraviolette** : le rouge ($\lambda > 700$ nm) ne provoque aucune émission, même très intense.
:::

:::remarque Le rôle du métal
$W$ dépend du métal : le **zinc** ($W \approx 4{,}3$ eV) exige de l’UV, tandis que le **césium** ($W \approx 2{,}1$ eV) peut réagir à la lumière visible. C’est pourquoi les cellules photoélectriques utilisent des métaux de faible fonction de travail.
:::

## Relation d’Einstein

:::formule Bilan énergétique (1905)
L’énergie d’un photon est $E = h\nu$ ; elle est intégralement transférée à un électron :

$$
\boxed{E_c^{\max} = h\,\nu - W = h\left(\nu - \nu_0\right)}
$$

$$
E_c^{\max} = h\,c\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)
$$

| Grandeur | Unité SI | Unité pratique |
| --- | --- | --- |
| $E_c$ | J | eV ($1\ \text{eV} = 1{,}6 \times 10^{-19}$ J) |
| $\nu$ | Hz | — |
| $\lambda$ | m | nm ($10^{-9}$ m) |
:::

:::methode Résoudre un problème photoélectrique
1. Vérifier si $\nu > \nu_0$ (ou $\lambda < \lambda_0$) : sinon, $E_c = 0$ et aucun électron.
2. Convertir : $\lambda$ en m, $W$ en joules (ou $h\nu$ en eV).
3. Calculer l’énergie du photon : $E = h\nu = hc/\lambda$.
4. Calculer $E_c^{\max} = h\nu - W$ (en J, puis convertir en eV si demandé).
5. Relier l’intensité au **nombre** de photons et donc au courant mesuré.
:::

:::exemple Calcul type BAC
Lumière de $\lambda = 400$ nm sur un métal de $W = 2{,}0$ eV :
$$
E = \frac{hc}{\lambda} = \frac{6{,}63 \times 10^{-34} \times 3 \times 10^{8}}{400 \times 10^{-9}} = 5{,}0 \times 10^{-19}\ \text{J} = 3{,}1\ \text{eV}
$$
$$
E_c^{\max} = 3{,}1 - 2{,}0 = 1{,}1\ \text{eV} = 1{,}8 \times 10^{-19}\ \text{J}
$$

Puisque $E > W$, l’émission a bien lieu, avec un excès d’énergie de 1,1 eV transformé en énergie cinétique.
:::

:::piege « Intensité forte = énergie forte »
Non. Augmenter l’intensité, c’est augmenter le **nombre de photons par seconde** : le courant augmente, mais l’énergie de chaque photoélectron reste fixée par $h\nu - W$. C’est la distinction qui a fait échouer le modèle ondulatoire classique.
:::

## Photon et dualité onde-corpuscule

:::definition Le photon
Le **photon** est le quantum d’énergie lumineuse : une particule sans masse en repos qui transporte une énergie

$$
\boxed{E = h\,\nu = \frac{h\,c}{\lambda}}
$$

et un moment cinétique $p = h/\lambda$. La lumière se propage à la vitesse $c$ et se comporte comme un **corpuscule** lors des échanges avec la matière.
:::

:::formule Dualité onde-corpuscule
La lumière présente les deux aspects selon l’expérience :

| Aspect ondulatoire | Aspect corpusculaire |
| --- | --- |
| Interférences (Young) | Effet photoélectrique |
| Diffraction, polarisation | Compton (choc photon-électron) |
| Franges de diffraction | Émission de photoélectrons |

De même, la matière (électrons) présente une dualité : $p = h/\lambda$ (diffraction électronique, Davisson et Germer).
:::

:::remarque Portée de la relation de Planck
$h = 6{,}63 \times 10^{-34}$ J·s est minuscule : la quantification est négligeable dans la vie courante (une ampoule de 60 W émet $\sim 10^{20}$ photons par seconde, le continuum paraît continu) mais devient dominante à l’échelle microscopique — c’est le fondement de la physique quantique.
:::

:::remarque Au Sénégal
Les **panneaux solaires** reposent sur l’effet photoélectrique (plus précisément l’effet photovoltaïque, cousin de l’effet photoélectrique) : chaque photon d’énergie supérieure au gap libère des porteurs de charge qui constituent le courant. Avec l’ensoleillement intense du Sahel (5 à 6 kWh/m²/jour), dimensionner un champ solaire suppose de connaître $E = h\nu$ et le spectre solaire.
:::

## Ce qu’il faut retenir

- Effet photoélectrique : émission d’électrons par une cathode éclairée, **instantanée**.
- **Seuil** : $\nu \geq \nu_0 = W/h$ (ou $\lambda \leq \lambda_0 = hc/W$) ; sinon, rien, quelle que soit l’intensité.
- Relation d’Einstein : $E_c^{\max} = h\nu - W = hc(1/\lambda - 1/\lambda_0)$.
- Intensité → nombre de photons → **courant** ; fréquence → énergie par photon → **énergie cinétique**.
- Photon : $E = h\nu = hc/\lambda$, $p = h/\lambda$.
- Dualité : lumière ondes (interférences) + corpuscules (photoélectrique) ; matière aussi ($p = h/\lambda$).
