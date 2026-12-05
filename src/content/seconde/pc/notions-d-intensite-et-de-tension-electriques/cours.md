---
titre: P3. Notions d’intensité et de tension électriques
accroche: Ampèremètre et voltmètre, choix du calibre · Oscilloscope · Caractéristique d’un résistor, loi d’Ohm
series: L
ordre: 3
duree: 60
demo: false
objectifs:
  - Ampèremètre et voltmètre, choix du calibre
  - Oscilloscope
  - Caractéristique d’un résistor, loi d’Ohm
---

:::remarque À quoi ça sert au BAC ?
Mesurer une intensité et une tension correctement (connectique et calibre), lire un oscilloscope, exploiter la caractéristique d’un résistor et appliquer la loi d’Ohm : ce sont les compétences exigées dans chaque exercice d’électricité du BAC L. Les manipulations d’appareils et l’interprétation de courbes rapportent des points rapides — à condition de ne jamais confondre ampèremètre en série et voltmètre en dérivation.
:::

## L’intensité du courant électrique

:::definition Intensité du courant
L’**intensité** $I$ du courant électrique est le quotient de la charge $Q$ transportée par la durée $\Delta t$ pendant laquelle elle circule :

$$
I = \frac{Q}{\Delta t}
$$

- $I$ : intensité en **ampères** ($\mathrm{A}$) ;
- $Q$ : charge en coulombs ($\mathrm{C}$) ;
- $\Delta t$ : durée en secondes ($\mathrm{s}$).

L’ampère se lit au **milliampère** ($1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$) ou au **microampère** ($1\ \mathrm{\mu A} = 10^{-6}\ \mathrm{A}$).
:::

:::exemple Ordres de grandeur
- Lampe de lampe de poche : $\approx 0{,}2\ \mathrm{A}$ (200 mA) ;
- écran de téléphone en charge : $\approx 1\ \mathrm{A}$ ;
- fusible domestique : $10$ à $16\ \mathrm{A}$ ;
- foudre : $\approx 20\ 000\ \mathrm{A}$ (quelques microsecondes).
:::

:::formule Formules déduites
$$
Q = I \cdot \Delta t \qquad \qquad \Delta t = \frac{Q}{I}
$$

Ex. : $I = 0{,}5\ \mathrm{A}$ pendant $\Delta t = 120\ \mathrm{s}$ → $Q = 0{,}5 \times 120 = 60\ \mathrm{C}$.
:::

:::definition L’ampèremètre
L’**ampèremètre** est l’appareil qui mesure l’intensité d’un courant. Il se branche **en série** : le courant doit **entrer par la borne +** (rouge) et **sortir par la borne –** (noir), il traverse l’appareil.
:::

:::methode Brancher un ampèremètre
1. **Couper** le générateur avant toute modification du circuit.
2. Relier l’ampèremètre **en série** : ouvrir le fil et insérer l’appareil dans la boucle.
3. Respecter le **sens** : courant entrant dans la borne + (sinon l’aiguille repart en butée).
4. Choisir le **calibre** : commencer par le calibre le plus grand, puis descendre.
5. Refermer le circuit et lire.
:::

:::erreur Les erreurs qui coûtent des points
1. Brancher l’ampèremètre **en dérivation** : son impédance étant très faible, cela provoque un **court-circuit** et fait griller le fusible ou l’appareil.
2. Inverser les bornes (+ / –) : aiguille en butée à gauche (aiguille inversée).
3. Choisir un calibre **inférieur** à la valeur mesurée : dépassement de calibre, risque de destruction.
:::

## La tension électrique

:::definition Tension électrique
La **tension** $U_{AB}$ entre deux points A et B est le rapport du travail $W_{AB}$ (énergie) fourni pour déplacer une charge $Q$ de A vers B :

$$
U_{AB} = \frac{W_{AB}}{Q}
$$

- $U_{AB}$ : tension en **volts** ($\mathrm{V}$) ;
- $W_{AB}$ : travail en joules ($\mathrm{J}$) ;
- $Q$ : charge en coulombs ($\mathrm{C}$).

Le volt se lit au millivolt ($\mathrm{mV}$), kilovolt ($\mathrm{kV}$) ou mégavolt ($\mathrm{MV}$).
:::

:::formule Formules déduites
$$
W_{AB} = U_{AB} \cdot Q \qquad \qquad Q = \frac{W_{AB}}{U_{AB}}
$$

Ex. : $U = 12\ \mathrm{V}$ et $Q = 3\ \mathrm{C}$ → $W = 12 \times 3 = 36\ \mathrm{J}$ d’énergie fournie.
:::

:::definition Le voltmètre
Le **voltmètre** mesure la tension entre deux points. Il se branche **en dérivation** aux bornes du dipôle étudié : ses bornes + et – sont reliées aux deux extrémités du dipôle, sans couper le circuit principal.
:::

:::methode Brancher un voltmètre
1. Repérer les **bornes du dipôle** dont on mesure la tension (A et B).
2. Relier la borne **+** du voltmètre à la borne **+** du dipôle (côté pôle positif du générateur) et la borne **–** à l’autre extrémité.
3. Le voltmètre se place **en dérivation**, en **parallèle** du dipôle.
4. Choisir le calibre supérieur à la tension estimée.
:::

:::piege La règle à ne jamais oublier
**Ampèremètre EN SÉRIE, voltmètre EN DÉRIVATION.** Un moyen mnémotechnique : l’ampèremètre doit **sentir** passer tout le courant (il l’intercepte dans la boucle), le voltmètre doit seulement **observer** la différence de tension aux bornes (il se connecte « à côté »). Inverser les deux provoque un court-circuit.
:::

:::exemple Lecture sur un appareil
Un voltmètre donne $U = 4{,}5\ \mathrm{V}$ sur le calibre $15\ \mathrm{V}$ ; l’aiguille indique 9 graduations sur 30 → $U = (9/30) \times 15 = 4{,}5\ \mathrm{V}$. Le résultat s’exprime toujours avec le **calibre choisi** (la graduation n’a de sens que rapportée au calibre).
:::

## Le choix du calibre

:::methode Choisir le bon calibre
1. **Estimer** l’ordre de grandeur de la grandeur mesurée (calcul ou expérience préalable).
2. Prendre le calibre **le plus proche mais supérieur** à cette valeur : la mesure est alors précise et l’appareil protégé.
3. Si on ignore la valeur : commencer par le **plus grand calibre**, puis redescendre pour affiner la lecture.
4. Après mesure, **rapporter la lecture au calibre** : valeur indiquée = (graduation lue / nombre total de graduations) × calibre.
:::

:::erreur Les erreurs qui coûtent des points
1. Mésurer une tension de $200\ \mathrm{V}$ sur le calibre $20\ \mathrm{V}$ : dépassement, cadran abîmé.
2. Lire le chiffre brut sans le rapporter au calibre choisi.
3. Oublier de couper le générateur avant de modifier un circuit.
:::

## L’oscilloscope

:::definition Oscilloscope
L’**oscilloscope** est un appareil qui permet de **visualiser et mesurer l’évolution d’une tension électrique dans le temps** (forme de l’onde). C’est l’outil de référence pour les signaux variables : secteur, audio, capteurs.
:::

:::formule Les deux réglages essentiels
| Réglage | Unité | Rôle |
| --- | --- | --- |
| **Déviation verticale** (sensibilité) | $\mathrm{V/div}$ | combien de volts correspond une division verticale |
| **Base de temps** | $\mathrm{s/div}$ | combien de secondes correspond une division horizontale |

La sonde est en général réglée sur $\times 10$ : multiplier la valeur lue par 10 (vérifier l’indication de la sonde).
:::

:::methode Mesurer une tension à l’oscilloscope
1. Repérer l’axe horizontal central (**zéro**) et le trait de la forme d’onde.
2. Compter le nombre de divisions $n_V$ entre le haut et le bas de la forme (ou entre le zéro et le sommet).
3. Appliquer : $U = n_V \times (\text{déviation verticale})$, éventuellement $\times 10$ selon la sonde.
4. Idem pour le temps : $T = n_t \times (\text{base de temps})$.
:::

:::exemple Tension du secteur à l’oscilloscope
Le secteur fournit une tension sinusoïdale de fréquence $f = 50\ \mathrm{Hz}$. La période vaut :

$$
T = \frac{1}{f} = \frac{1}{50} = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}
$$

Si la base de temps est réglée à $5\ \mathrm{ms/div}$, la forme d’onde occupe $20/5 = 4$ divisions horizontales. Le crête à crête mesuré donne $U_{CC}$ ; l’amplitude est $U_{CC}/2$.
:::

:::remarque Période, fréquence, tension d’onde
$$
T = \frac{1}{f} \qquad \qquad f = \frac{1}{T}
$$

$T$ : période en secondes ($\mathrm{s}$) ; $f$ : fréquence en hertz ($\mathrm{Hz}$), où $1\ \mathrm{Hz} = 1\ \mathrm{s^{-1}}$. Le secteur sénégalais fonctionne à $50\ \mathrm{Hz}$ : $T = 20\ \mathrm{ms}$.
:::

:::piege divisions et multiplications
Ne jamais oublier ni la **base de temps** (en $\mathrm{s/div}$) ni la **sensibilité verticale** (en $\mathrm{V/div}$) : une forme qui « occupe 3 divisions » ne veut rien dire sans ces réglages. Et vérifier la **position du zéro** : on mesure parfois crête-créte ($U_{CC}$), parfois crête (amplitude) — les deux diffèrent d’un facteur 2.
:::

## La caractéristique d’un résistor et la loi d’Ohm

:::definition Résistor et résistance
Un **résistor** est un dipôle passif qui **oppose une résistance** $R$ au passage du courant. Sa résistance se mesure en **ohms** ($\Omega$) :

$$
R = \frac{U}{I}
$$

- $R$ : résistance en ohms ($\Omega$) ;
- $U$ : tension aux bornes en volts ($\mathrm{V}$) ;
- $I$ : intensité en ampères ($\mathrm{A}$).

$1\ \Omega = 1\ \mathrm{V/A}$.
:::

:::formule Loi d’Ohm
Pour un résistor, la tension aux bornes est proportionnelle à l’intensité qui le traverse :

$$
U = R \cdot I
$$

- $U$ : tension en volts ($\mathrm{V}$) ;
- $R$ : résistance en ohms ($\Omega$) (constante du résistor) ;
- $I$ : intensité en ampères ($\mathrm{A}$).

Formules déduites : $I = U/R$ et $R = U/I$.
:::

:::formule Caractéristique d’un résistor
La **caractéristique** d’un résistor est la courbe $U = f(I)$ : c’est une **droite passant par l’origine**, dont la **pente vaut $R$**.

$$
\text{pente} = \frac{\Delta U}{\Delta I} = R
$$

Un composant dont la caractéristique est une droite passant par l’origine est dit **ohmique** (ou linéaire).
:::

:::methode Exploiter une caractéristique
1. Vérifier que les axes portent leurs **unités** ($U$ en $\mathrm{V}$, $I$ en $\mathrm{A}$ ou $\mathrm{mA}$ — convertir !).
2. Vérifier que la courbe est une **droite passant par l’origine** (si non, ce n’est pas un résistor ohmique).
3. Choisir un point **net** sur la droite (de préférence loin de l’origine) et lire $(I, U)$.
4. Calculer $R = U/I$ avec $U$ en volts et $I$ en ampères.
5. Utiliser ensuite la droite pour **prédire** : par exemple, à $I = 0{,}2\ \mathrm{A}$, lire $U$ ou calculer $U = R \cdot I$.
:::

:::exemple Lecture de caractéristique
Sur la caractéristique d’un résistor, on lit le point $(I = 0{,}3\ \mathrm{A}; U = 6\ \mathrm{V})$ :

$$
R = \frac{U}{I} = \frac{6}{0{,}3} = 20\ \Omega
$$

À $I = 0{,}5\ \mathrm{A}$ : $U = R \cdot I = 20 \times 0{,}5 = 10\ \mathrm{V}$. La proportionnalité est vérifiée : $10/0{,}5 = 20\ \Omega$ aussi.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la **conversion mA → A** : $I = 50\ \mathrm{mA} = 0{,}05\ \mathrm{A}$ (sinon la résistance est fausse d’un facteur 1000).
2. Utiliser deux points **éloignés de l’origine** sans vérifier que la droite passe par $(0\,;0)$.
3. Inverser la pente : $R = \Delta U/\Delta I$, pas $\Delta I/\Delta U$.
4. Croire que $R$ dépend de $U$ et $I$ : le rapport $U/I$ est **constant**, c’est justement la propriété du résistor.
:::

:::piege Une droite, mais…
Si la caractéristique est une **courbe** (par exemple une lampe incandescente : le filament chauffe et $R$ augmente), le composant **n’est pas ohmique** : $R$ n’est plus constant et $U = R \cdot I$ ne s’applique qu’**instantanément**. Ne jamais conclure « $R$ varie avec la tension » pour un résistor : c’est la courbe qui doit être une droite.
:::

## Ce qu’il faut retenir

- $I = Q/\Delta t$ : intensité en **ampères** ($\mathrm{A}$), $1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$ ; $U = W/Q$ : tension en **volts** ($\mathrm{V}$).
- **Ampèremètre EN SÉRIE** (borne + dans le sens du courant, impédance faible) ; **voltmètre EN DÉRIVATION** aux bornes du dipôle (borne + côté pôle positif).
- **Calibre** : supérieur à la valeur estimée ; sinon commencer au plus grand ; rapporter la lecture au calibre choisi.
- **Oscilloscope** : évolution de $U$ dans le temps ; $U = n_V \times \mathrm{V/div}$, $T = n_t \times \mathrm{s/div}$ ; $f = 1/T$ (secteur $50\ \mathrm{Hz}$ → $T = 20\ \mathrm{ms}$).
- **Loi d’Ohm** : $U = R \cdot I$ avec $R$ en $\Omega$ ($1\ \Omega = 1\ \mathrm{V/A}$) ; caractéristique $U = f(I)$ : droite par l’origine, **pente = R**.
- Convertir **avant** de calculer : mA → A, mV → V ; et toujours écrire l’unité.
