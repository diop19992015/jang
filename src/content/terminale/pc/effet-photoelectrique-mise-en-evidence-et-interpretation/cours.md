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

:::remarque Objectif du chapitre
L’effet photoélectrique a montré que les échanges d’énergie entre la lumière et la matière se font par **quanta** (les photons). Il faut savoir décrire l’expérience, expliquer l’existence d’un **seuil** de fréquence, écrire la **relation d’Einstein** $E_c^{\max} = h\nu - W_0$ et interpréter le rôle de l’intensité lumineuse ($h = 6{,}63 \times 10^{-34}$ J·s).
:::

## Mise en évidence de l’effet photoélectrique

:::definition Effet photoélectrique
L’**effet photoélectrique** est l’émission d’électrons par une surface métallique (cathode) lorsqu’elle est éclairée par une lumière de fréquence suffisamment grande. Les électrons émis sont appelés **photoélectrons**.

L’effet a été découvert par Hertz (1887) et étudié par Hallwachs (1888) puis Lenard (1902).
:::

:::exemple Expérience de Hallwachs (plaque de zinc)
Une plaque de zinc fraîchement décapée est fixée sur un électroscope.
- Plaque **chargée négativement**, éclairée par une lampe à **ultraviolets** : l’électroscope se **décharge** ; la plaque perd des électrons.
- Plaque chargée négativement, avec une **plaque de verre** entre la lampe et le zinc : le verre absorbe l’ultraviolet et la décharge **cesse**. La lumière visible, même intense, ne suffit pas.
- Plaque **chargée positivement** : pas de décharge visible ; les électrons éventuellement extraits sont aussitôt attirés par la plaque positive.
:::

:::formule Cellule photoélectrique
Une **cellule photoélectrique** est une ampoule vide contenant une **cathode** métallique (qui reçoit la lumière et émet des électrons) et une **anode** (qui les collecte). Avec une tension $U = V_A - V_C$ appliquée, on mesure l’intensité $I$ du courant :
- pour $U$ assez grande, $I$ atteint le **courant de saturation** $I_s$ : tous les électrons émis sont collectés. Si $n$ électrons sont émis par seconde, $I_s = n\,e$ ; $I_s$ est proportionnel à la puissance lumineuse reçue ;
- pour $U < 0$, les électrons sont freinés ; le courant s’annule pour $U = -U_0$, où $U_0$ est le **potentiel d’arrêt** : $e\,U_0 = E_c^{\max}$.

Le **rendement quantique** est le rapport du nombre d’électrons émis au nombre de photons reçus (toujours inférieur à 1).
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
Chaque métal a un **travail d’extraction** $W_0$ (ou fonction de travail, noté aussi $W$) : énergie minimale à fournir pour arracher un électron au métal.

$$
\boxed{h\,\nu_0 = W} \qquad \text{seuil : } \nu_0 = \frac{W}{h}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Travail d’extraction | $W_0$ | joule (J) ou électron-volt (eV) |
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
$W_0$ dépend du métal : le **zinc** ($W_0 \approx 4{,}3$ eV, $\lambda_0 \approx 290$ nm) exige de l’ultraviolet, tandis que le **césium** ($W_0 \approx 1{,}9$ eV, $\lambda_0 \approx 650$ nm) réagit à la lumière visible. C’est pourquoi les cellules photoélectriques utilisent souvent des métaux alcalins, de faible travail d’extraction.
:::

## Relation d’Einstein

:::formule Bilan énergétique (1905)
L’énergie d’un photon est $E = h\nu$ ; lors de l’interaction, un photon est absorbé par **un seul** électron, qui reçoit toute son énergie. Une partie sert à extraire l’électron ($W_0$), le reste devient énergie cinétique (maximale pour les électrons les moins liés) :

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

:::exemple Calcul type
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
Non. Augmenter l’intensité, c’est augmenter le **nombre de photons par seconde** : le courant augmente, mais l’énergie cinétique maximale reste fixée par $h\nu - W_0$. C’est ce que le modèle ondulatoire classique ne pouvait pas expliquer.
:::

## Photon et dualité onde-corpuscule

:::definition Le photon
Le **photon** est le quantum d’énergie lumineuse : une particule de masse nulle, de charge nulle, se déplaçant à la vitesse $c$, qui transporte une énergie

$$
\boxed{E = h\,\nu = \frac{h\,c}{\lambda}}
$$

et une quantité de mouvement $p = h/\lambda$. La lumière se comporte comme un ensemble de **corpuscules** lors des échanges d’énergie avec la matière.
:::

:::formule Dualité onde-corpuscule
La lumière présente les deux aspects selon l’expérience :

| Aspect ondulatoire | Aspect corpusculaire |
| --- | --- |
| Interférences (Young) | Effet photoélectrique |
| Diffraction, polarisation | Compton (choc photon-électron) |
| Franges de diffraction | Émission de photoélectrons |

De même, la matière (électrons) présente une dualité : à une particule de quantité de mouvement $p$ est associée une onde de longueur d’onde $\lambda = h/p$ (de Broglie ; diffraction des électrons, Davisson et Germer, 1927).
:::

:::remarque Portée de la relation de Planck
$h = 6{,}63 \times 10^{-34}$ J·s est minuscule : la quantification est négligeable dans la vie courante (une lampe de quelques watts émet de l’ordre de $10^{19}$ à $10^{20}$ photons par seconde : le flux paraît continu) mais devient dominante à l’échelle microscopique — c’est le fondement de la physique quantique.
:::

:::remarque Applications
- **Cellules photoélectriques** : détecteurs de passage (portes automatiques, alarmes), mesure de l’éclairement, photomultiplicateurs.
- **Panneaux solaires** : ils reposent sur l’**effet photovoltaïque**, proche de l’effet photoélectrique : dans un semi-conducteur (silicium), un photon d’énergie suffisante libère un électron qui participe au courant, sans quitter le matériau. Le Sénégal, très ensoleillé (de l’ordre de 5 à 6 kWh par m² et par jour), développe ces centrales solaires.
:::

## Ce qu’il faut retenir

- Effet photoélectrique : émission d’électrons par une cathode éclairée, **instantanée**.
- **Seuil** : $\nu \geq \nu_0 = W_0/h$ (ou $\lambda \leq \lambda_0 = hc/W_0$) ; sinon, rien, quelle que soit l’intensité.
- Relation d’Einstein : $E_c^{\max} = h\nu - W_0 = hc(1/\lambda - 1/\lambda_0)$ ; potentiel d’arrêt : $eU_0 = E_c^{\max}$.
- Courant de saturation : $I_s = n\,e$, proportionnel à la puissance lumineuse.
- Intensité → nombre de photons → **courant** ; fréquence → énergie par photon → **énergie cinétique**.
- Photon : masse nulle, vitesse $c$, $E = h\nu = hc/\lambda$, $p = h/\lambda$.
- Dualité : lumière ondes (interférences) + corpuscules (photoélectrique) ; matière aussi ($p = h/\lambda$).
