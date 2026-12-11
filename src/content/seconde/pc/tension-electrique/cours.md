---
titre: P4. Tension électrique
accroche: Mesure d’une tension · Propriétés des tensions · Tensions continues et variables
series: S1, S2, S3, S4, S5, STIDD
ordre: 14
duree: 50
demo: false
objectifs:
  - Mesure d’une tension
  - Propriétés des tensions
  - Tensions continues et variables
---

:::remarque À quoi ça sert au BAC ?
La tension est la grandeur la plus mesurée au BAC : brancher un voltmètre, lire une tension avec son incertitude, additionner des tensions en série et en dérivation, distinguer tension continue et variable. Ces points ouvrent la chaîne « tension → loi d’Ohm → puissance » qui représente souvent 6 à 8 points du sujet d’électricité.
:::

## La tension électrique

:::definition Tension électrique
La **tension électrique** $U$ entre deux points A et B est la **différence de potentiels électriques** de ces deux points : elle traduit l’énergie fournie (ou restituée) par unité de charge quand une charge circule entre A et B.
:::

:::formule Unité de la tension
$$
U = \frac{W}{q}
$$

- $U$ : tension en volts ($\mathrm{V}$) ;
- $W$ : énergie en joules ($\mathrm{J}$) ;
- $q$ : quantité de charge en coulombs ($\mathrm{C}$) ;
- $1\ \mathrm{V} = 1\ \mathrm{J/C}$.
:::

:::exemple Repères de tension
- Pile de lampe de poche : $1{,}5\ \mathrm{V}$.
- Batterie de téléphone : $3{,}7\ \mathrm{V}$.
- Réseau domestique (Sénégal) : $220\ \mathrm{V}$ (ou $230\ \mathrm{V}$), $50\ \mathrm{Hz}$.
- Ligne haute tension : des dizaines de kilovolts ($\mathrm{kV}$), $1\ \mathrm{kV} = 1000\ \mathrm{V}$.
:::

:::remarque Pourquoi mesurer une tension ?
La tension mesure le « niveau » d’énergie électrique : c’est elle qui pousse les électrons dans le circuit. Une tension de $0\ \mathrm{V}$ entre deux points signifie qu’ils sont au même potentiel (reliés par un conducteur idéal).
:::

## La mesure d’une tension : le voltmètre

:::definition Voltmètre
Le **voltmètre** mesure la tension entre deux points. Il se branche **en dérivation** (en parallèle) avec le dipôle dont on mesure la tension : ses deux bornes touchent les deux bornes du dipôle. Son symbole est un **V** dans un cercle.
:::

:::methode Brancher un voltmètre correctement
1. Couper le générateur avant de câbler.
2. Relier la borne **+** du voltmètre à la borne **+** du dipôle, la borne **−** (commune) à la borne **−** : respecter les **signes**.
3. Choisir un calibre **supérieur** à la tension attendue.
4. Lire la valeur et rédiger avec l’incertitude du calibre.
:::

:::formule Calibres et incertitudes
| Calibre | Incertitude |
| --- | --- |
| $0 \sim 3\ \mathrm{V}$ | $\pm 0{,}1\ \mathrm{V}$ |
| $0 \sim 15\ \mathrm{V}$ | $\pm 0{,}5\ \mathrm{V}$ |
| $0 \sim 60\ \mathrm{V}$ (par ex.) | selon appareil |
:::

:::erreur Les erreurs qui coûtent des points
1. Brancher le voltmètre **en série** : sa résistance très élevée arrête presque le courant, les lampes ne s’allument plus et la mesure est fausse.
2. Inverser les signes : l’aiguille part vers la gauche (dérochage) — il faut alors inverser les bornes.
3. Oublier l’incertitude : $U = (2{,}4 \pm 0{,}1)\ \mathrm{V}$.
:::

:::piege Ampèremètre et voltmètre, le duo inversé
Ampèremètre = **série** (il doit être traversé par le courant). Voltmètre = **dérivation** (il compare deux points). Mémorise : « A en série, V en dérivation ».
:::

## Propriétés des tensions

:::formule Tensions en série et en dérivation
| Montage | Relation | Raison |
| --- | --- | --- |
| **En série** (dipôles sur une même boucle) | $U = U_1 + U_2$ | les tensions s’ajoutent |
| **En dérivation** (dipôles entre deux mêmes points) | $U = U_1 = U_2$ | même différence de potentiel |
:::

:::exemple Vérifier les lois
- Deux lampes en série sur une pile de $3\ \mathrm{V}$ : $U_1 = 1{,}2\ \mathrm{V}$ et $U_2 = 1{,}8\ \mathrm{V}$, car $1{,}2 + 1,8 = 3\ \mathrm{V}$. ✓
- Deux lampes en dérivation sur une pile de $220\ \mathrm{V}$ : chacune reçoit $220\ \mathrm{V}$, comme tout appareil d’une maison.
:::

:::remarque Tension aux bornes d’un générateur
La tension $U$ d’une pile (f.e.m.) est la tension mesurée à ses bornes **à vide** (sans récepteur) ou en charge pour un générateur idéal. En série, les piles s’ajoutent : deux piles de $1{,}5\ \mathrm{V}$ en série donnent $3\ \mathrm{V}$ ; en opposition (pôles + qui se font face), elles se soustraient : $0\ \mathrm{V}$.
:::

:::methode Calculer une tension inconnue
1. Identifier le montage (série ou dérivation).
2. Écrire la relation : $U = U_1 + U_2$ (série) ou $U = U_1 = U_2$ (dérivation).
3. Remplacer les valeurs connues, avec l’unité $\mathrm{V}$.
4. Vérifier : les tensions en série sur une pile doivent **sommer** à la tension de la pile.
:::

## Tensions continues et variables

:::definition Tension continue et tension variable
- **Tension continue (continue, CC)** : valeur **constante** dans le temps, polarité fixe (pile, batterie, panneau solaire) : $U = 9\ \mathrm{V}$.
- **Tension variable** : valeur qui **varie** avec le temps. On distingue :
  - la tension **sinusoïdale** (réseau $220\ \mathrm{V}$, $50\ \mathrm{Hz}$) : elle alterne autour de zéro ;
  - les tensions **pulsatoires** (sortie de redresseur).
:::

:::formule Valeur efficace et crête d’une tension sinusoïdale
$$
U_{\text{eff}} = \frac{U_{\text{crête}}}{\sqrt{2}} \approx 0{,}71 \times U_{\text{crête}}
$$

- $U_{\text{eff}}$ : valeur efficace (celle indiquée par les appareils) en $\mathrm{V}$ ;
- $U_{\text{crête}}$ : valeur maximale instantanée en $\mathrm{V}$.
:::

:::exemple Réseau domestique
Le réseau indique $U_{\text{eff}} = 220\ \mathrm{V}$. La tension crête vaut :

$$
U_{\text{crête}} = U_{\text{eff}} \times \sqrt{2} = 220 \times 1{,}41 \approx 311\ \mathrm{V}
$$

L’oscilloscope permet de mesurer la forme et la période $T$ : $T = 1/f = 1/50 = 0{,}02\ \mathrm{s} = 20\ \mathrm{ms}$.
:::

:::remarque Lecture sur un oscilloscope
Sur l’écran, l’axe horizontal représente le **temps**, l’axe vertical la **tension**. Pour connaître $U_{\text{crête}}$, on multiplie le nombre de divisions verticales occupées par la **sensibilité** ($\mathrm{V/div}$).
:::

## Ce qu’il faut retenir

- La tension se mesure en **volts** ($\mathrm{V}$) : $U = W/q$ avec $W$ en $\mathrm{J}$ et $q$ en $\mathrm{C}$.
- Le **voltmètre** se branche **en dérivation**, avec le bon signe et un calibre supérieur à la valeur attendue ; l’**ampèremètre** reste en série.
- En **série** : $U = U_1 + U_2$ ; en **dérivation** : $U = U_1 = U_2$.
- Mesure rédigée avec incertitude : $U = (2{,}4 \pm 0{,}1)\ \mathrm{V}$.
- **Continue** : constante (pile) ; **variable** : $220\ \mathrm{V}$, $50\ \mathrm{Hz}$ est sinusoïdale.
- Pour une sinusoïde : $U_{\text{crête}} = U_{\text{eff}} \times \sqrt{2} \approx 1{,}41 \times U_{\text{eff}}$.
