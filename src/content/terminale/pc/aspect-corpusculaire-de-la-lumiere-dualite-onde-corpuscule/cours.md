---
titre: P5. Aspect corpusculaire de la lumière ; dualité onde-corpuscule
accroche: Effet photoélectrique · Le photon · Dualité onde-corpuscule
series: L
ordre: 5
duree: 40
demo: false
statut: publie
objectifs:
  - Effet photoélectrique
  - Le photon
  - Dualité onde-corpuscule
partie: Physique — Phénomènes vibratoires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Pour la série **L**, ce chapitre est la porte d’entrée de la physique moderne : le BAC y vérifie la compréhension de l’**effet photoélectrique** (existence d’un seuil), la maîtrise de la relation d’Einstein $E_c = h\nu - W$ et la capacité à rédiger sur la **dualité onde-corpuscule**. Les points se gagnent avec une bonne argumentation : « l’intensité augmente le nombre de photons, la fréquence augmente l’énergie d’un photon ». Les applications (cellules solaires, capteurs de lumière) se citent facilement au Sénégal.

## L’effet photoélectrique

:::definition Effet photoélectrique
L’**effet photoélectrique** est l’émission d’électrons par une surface métallique (cathode) lorsqu’elle est éclairée par une lumière d’énergie suffisante. Les électrons émis sont appelés **photoélectrons**.

Découvert par Hertz (1887), expliqué par Einstein en 1905 : c’est l’une des preuves de la **quantification de l’énergie lumineuse**.
:::

:::formule Résultats expérimentaux
| Observation | Signification |
| --- | --- |
| Pas de courant si $\\nu < \\nu_0$, même avec une lampe puissante | il existe un **seuil de fréquence** |
| $E_c$ maximale dépend de $\\nu$ seulement | l’énergie dépend de la **couleur** |
| Augmenter l’intensité augmente le **courant** | plus d’électrons émis par seconde |
| Émission **instantanée** | pas d’accumulation d’énergie |
:::

:::erreur Les erreurs qui coûtent des points
1. Affirmer qu’une lumière très intense finit par arracher un électron : **faux**, sous le seuil rien n’émerge.
2. Confondre intensité lumineuse (nombre de photons) et fréquence (énergie d’un photon).
3. Dire que l’effet est progressif : il est **instantané** (moins de $10^{-9}$ s).
:::

## Le photon

:::definition Le photon
Le **photon** est le quantum (paquet) d’énergie lumineuse : une particule sans masse en repos qui transporte une énergie

$$
\boxed{E = h\,\nu = \frac{h\,c}{\lambda}}
$$

avec la constante de Planck $h = 6{,}63 \times 10^{-34}$ J·s.
:::

:::formule Unités pratiques
$$
1\ \text{eV} = 1{,}60 \times 10^{-19}\ \text{J}
\qquad
hc \approx 1240\ \text{eV·nm}
$$

$$
E\ (\text{eV}) = \frac{1240}{\lambda\ (\text{nm})}
$$

Exemple : $\\lambda = 620$ nm → $E = 1240/620 = 2{,}0$ eV.
:::

:::formule Seuil photoélectrique
Chaque métal possède une **fonction de travail** $W$ (énergie minimale d’arrachement) :

$$
\boxed{h\,\nu_0 = W} \qquad \nu_0 = \frac{W}{h}, \qquad \lambda_0 = \frac{h\,c}{W}
$$

- Si $\\nu < \\nu_0$ (ou $\\lambda > \\lambda_0$) : **aucun** photoélectron.
- Si $\\nu > \\nu_0$ : l’excès d’énergie devient énergie cinétique.
:::

:::exemple Longueur d’onde seuil
Pour un métal de $W = 2{,}5$ eV :
$$
\lambda_0 = \frac{1240}{2{,}5} = 496\ \text{nm}
$$

Il faut de la lumière bleue ou plus courte : le rouge ($\\lambda > 620$ nm) ne provoque aucune émission, même très intense.
:::

## La relation d’Einstein

:::formule Bilan énergétique
L’énergie du photon est intégralement transférée à l’électron :

$$
\boxed{E_c^{\max} = h\,\nu - W}
$$

$$
E_c^{\max} = h\,c\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)
$$

| Grandeur | Symbole | Unité |
| --- | --- | --- |
| Énergie cinétique maximale | $E_c^{\max}$ | J ou eV |
| Fréquence | $\\nu$ | Hz |
| Fonction de travail | $W$ | J ou eV |
:::

:::methode Résoudre un problème photoélectrique
1. Vérifier le seuil : $\\nu \\geq \\nu_0$ ou $\\lambda \\leq \\lambda_0$ (sinon, $E_c = 0$).
2. Convertir : $\\lambda$ en m, $W$ en joules (ou garder les eV des deux côtés).
3. Calculer l’énergie du photon : $E = h\\nu = hc/\\lambda$ (raccourci : $1240/\\lambda$ en nm).
4. Calculer $E_c^{\max} = E - W$ et convertir en eV si demandé.
5. Interpréter : l’intensité modifie le courant, jamais $E_c^{\max}$.
:::

:::exemple Calcul type BAC
$\\lambda = 400$ nm sur un métal de $W = 2{,}0$ eV :
$$
E = \frac{1240}{400} = 3{,}1\ \text{eV}
$$
$$
E_c^{\max} = 3{,}1 - 2{,}0 = 1{,}1\ \text{eV} = 1{,}8 \times 10^{-19}\ \text{J}
$$
:::

:::piege « Plus la lumière est puissante, plus les électrons vont vite »
Non. L’augmentation de l’intensité augmente le **nombre** de photons par seconde : le courant augmente, mais l’énergie de chaque photoélectron reste $h\\nu - W$. C’est précisément ce que le modèle ondulatoire classique ne prévoyait pas.
:::

## Dualité onde-corpuscule

:::formule Deux aspects, deux expériences
| Aspect **ondulatoire** | Aspect **corpusculaire** |
| --- | --- |
| Interférences de Young | Effet photoélectrique |
| Diffraction | Effet Compton |
| Polarisation | Émission de photoélectrons |

La lumière se comporte comme une **onde** lors de sa propagation et comme un **corpuscule** lors de ses échanges avec la matière : c’est la **dualité onde-corpuscule**.
:::

:::formule Dualité de la matière
L’électron lui-même possède une longueur d’onde :
$$
\boxed{p = \frac{h}{\lambda} = m_e\,v}
$$

La diffraction des électrons (Davisson et Germer, 1927) confirme que la matière aussi est dualitaire.
:::

:::remarque Portée de la quantification
$h$ est minuscule : dans la vie courante, la quantification est invisible (une lampe de 60 W émet environ $10^{20}$ photons par seconde, le flux paraît continu) mais elle domine à l’échelle atomique. C’est le fondement de la physique quantique et des lasers.
:::

:::remarque Au Sénégal
Les **panneaux solaires** reposent sur ce principe : chaque photon d’énergie supérieure au gap du silicium libère un porteur de charge qui alimente le courant électrique. Avec l’ensoleillement du Sahel (5 à 6 kWh par mètre carré et par jour), le dimensionnement d’une installation solaire fait directement appel à $E = h\\nu$ et au spectre solaire. Les capteurs de lumière des feux et des alarmes utilisent eux aussi l’effet photoélectrique.
:::

## Ce qu’il faut retenir

- Effet photoélectrique : émission d’électrons par une cathode éclairée, **instantanée**.
- **Seuil** : $\\nu \\geq \\nu_0 = W/h$ ; sinon, aucun électron, quelle que soit l’intensité.
- Photon : $E = h\\nu = hc/\\lambda$ ; $h = 6{,}63 \\times 10^{-34}$ J·s ; $hc \\approx 1240$ eV·nm.
- Relation d’Einstein : $E_c^{\max} = h\\nu - W$.
- Intensité → **nombre** de photons → courant ; fréquence → **énergie** du photon → $E_c^{\max}$.
- Dualité : ondes (Young, diffraction) et corpuscules (photoélectrique) pour la lumière ; $p = h/\\lambda$ pour la matière.
