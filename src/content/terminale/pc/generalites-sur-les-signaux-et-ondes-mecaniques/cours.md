---
titre: P3. Généralités sur les signaux et ondes mécaniques
accroche: Signal et onde, célérité · Période et longueur d’onde · Réflexion et écho, superposition
series: L2
ordre: 3
duree: 50
demo: false
statut: publie
objectifs:
  - Signal et onde, célérité
  - Période et longueur d’onde
  - Réflexion et écho, superposition
partie: Physique — Phénomènes vibratoires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Ce chapitre pose les bases de l’étude des ondes : la propagation d’un **signal** et son **retard**, l’**onde progressive sinusoïdale** et sa double périodicité, la relation $\lambda = vT = v/N$, puis la réflexion (écho), la superposition, les interférences et les ondes stationnaires.
:::

## Signal et onde

:::definition Signal et onde
- Un **signal** est une perturbation de courte durée (un ébranlement) imposée à un point d’un milieu : secousse d’une corde, claquement de mains. Il peut transporter une information.
- Une **onde** est le phénomène de propagation d’une perturbation de proche en proche, avec **transport d’énergie mais sans transport de matière** : chaque point du milieu oscille autour de sa position d’équilibre, sans se déplacer avec l’onde.

Exemple : un bouchon posé sur l’eau monte et descend au passage d’une vague, mais n’avance pas avec elle.
:::

:::definition Onde mécanique
Une **onde mécanique** nécessite un milieu matériel pour se propager (contrairement à la lumière) : elle se propage sous forme d’une **vibration** qui se transmet de proche en proche.

| Type | Mouvement du milieu | Exemple |
| --- | --- | --- |
| **Onde longitudinale** | oscillations **parallèles** au sens de propagation | son dans l’air, ultrasons, séismes P |
| **Onde transversale** | oscillations **perpendiculaires** à la propagation | vibration d’une corde, séismes S |
:::

:::remarque Vitesse de propagation
La vitesse de l’onde dépend du milieu :
- dans l’air à 20 °C : $v_{\text{son}} \approx 340$ m·s$^{-1}$ ;
- dans l’eau : $\approx 1\,500$ m·s$^{-1}$ ;
- dans l’acier : $\approx 5\,000$ m·s$^{-1}$ ;
- séismes P dans le manteau : $\approx 8\,000$ m·s$^{-1}$.

Le son va en général **plus vite dans les liquides et les solides** que dans les gaz, car ces milieux sont beaucoup moins compressibles. La célérité dépend du milieu (nature, température, tension d’une corde…) mais **pas de la forme ni de l’amplitude** du signal.

Pour une corde tendue de tension $F$ et de masse linéique $\mu$ : $v = \sqrt{F/\mu}$.
:::

:::formule Retard
Un signal émis par la source $S$ arrive en un point $M$ situé à la distance $SM = x$ avec un **retard** :
$$
\theta = \frac{x}{v}
$$
Le point $M$ reproduit le mouvement de la source avec ce retard : $y_M(t) = y_S(t - \theta)$.
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que l’onde transporte de la matière : elle transporte de l’**énergie** et de l’information, pas de matière.
2. Oublier que les ondes mécaniques ont besoin d’un milieu (pas de son dans le vide).
3. Confondre onde longitudinale (son) et transversale (corde) dans le sens des oscillations.
:::

## Période, fréquence, longueur d’onde

:::formule Grandeurs caractéristiques
$$
\boxed{v = \lambda\,f = \frac{\lambda}{T}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Célérité | $v$ | m·s$^{-1}$ |
| Longueur d’onde | $\lambda$ | m |
| Fréquence | $f$ | Hz = s$^{-1}$ |
| Période | $T$ | s |

Relations : $f = 1/T$, $T = 1/f$. La fréquence est imposée par la source : elle ne change pas quand l’onde passe d’un milieu à un autre, alors que $v$ et $\lambda$ changent.
:::

## Onde progressive sinusoïdale

:::formule Équation de l’onde
Si la source a un mouvement sinusoïdal $y_S(t) = a\sin(\omega t + \varphi)$, un point $M$ d’abscisse $x$ (dans le sens de propagation) a pour élongation :
$$
y_M(t) = a\sin\left(\omega t + \varphi - \frac{2\pi x}{\lambda}\right), \qquad \omega = \frac{2\pi}{T} = 2\pi N
$$
L’onde présente une **double périodicité** :
- **temporelle** : chaque point reproduit son mouvement avec la période $T$ ;
- **spatiale** : à un instant donné, l’aspect du milieu se répète tous les $\lambda$.
:::

:::formule Comparaison de deux points
Deux points $M_1$ et $M_2$ de la direction de propagation, séparés de $d = |x_2 - x_1|$, présentent un déphasage $\Delta\varphi = \dfrac{2\pi d}{\lambda}$ :
- **en phase** si $d = k\lambda$ ($k$ entier) ;
- **en opposition de phase** si $d = (2k+1)\dfrac{\lambda}{2}$ ;
- **en quadrature** si $d = (2k+1)\dfrac{\lambda}{4}$.
:::

:::methode Stroboscopie
Un stroboscope éclaire le milieu par des éclairs brefs de fréquence $N_e$. Si $N = k\,N_e$ ($k$ entier), le milieu est éclairé toujours dans le même état : on observe une **immobilité apparente**, ce qui permet de mesurer $\lambda$. Si $N_e$ est légèrement supérieure à $N$, on observe un mouvement apparent ralenti en sens inverse ; légèrement inférieure, un mouvement ralenti dans le sens réel.
:::

:::formule Définitions
- **Période $T$** : durée d’une oscillation complète.
- **Fréquence $f$** : nombre d’oscillations par seconde. Pour le son, elle détermine la **hauteur** : aigu = fréquence élevée, grave = fréquence basse.
- **Longueur d’onde $\lambda$** : distance entre deux maxima consécutifs (ou deux points en phase).
:::

:::exemple Calculs types
Le son dans l’air ($v = 340$ m·s$^{-1}$) :
- $f = 1\,000$ Hz : $\lambda = v/f = 340/1\,000 = 0{,}34$ m ;
- $\lambda = 17$ cm : $f = 340/0{,}17 = 2\,000$ Hz.

Les ultrasons médicaux ($f = 3$ MHz dans l’eau) :
$$
\lambda = \frac{1\,500}{3 \times 10^{6}} = 5 \times 10^{-4}\ \text{m} = 0{,}5\ \text{mm}
$$
Cette petite longueur d’onde permet une grande finesse d’image : d’où leur usage en échographie.
:::

:::methode Résoudre un problème d’onde
1. Repérer le milieu pour choisir la célérité ($v = 340$ m·s$^{-1}$ dans l’air, 1 500 dans l’eau…).
2. Identifier l’inconnue : $\lambda$, $f$, $T$ ou $v$.
3. Appliquer $v = \lambda f$ avec toutes les longueurs en mètres.
4. Vérifier : $f$ en Hz, $\lambda$ en m ; $\lambda = v/f$ est d’autant plus grande que $f$ est petite.
5. Interpréter (hauteur du son, finesse d’image, portée de l’écho…).
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\lambda = vT$ au lieu de $\lambda = v/f$ (ou oublier $T = 1/f$).
2. Donner $f$ en kHz ou MHz sans conversion.
3. Utiliser la mauvaise célérité (son dans l’eau au lieu de l’air).
:::

## Réflexion, écho, superposition

:::formule Réflexion
Lorsqu’une onde rencontre une paroi, elle est **réfléchie** :
- **Surface rigide** : la réflexion s’accompagne d’une inversion de phase ($\pi$).
- **Surface libre** : pas d’inversion de phase.

Loi de réflexion : l’angle d’incidence est égal à l’angle de réflexion (comme pour la lumière).
:::

:::formule Écho
L’écho résulte de la réflexion du son sur un obstacle lointain. Pour un émetteur et un récepteur **en un même point** :

$$
\boxed{d = \frac{v\,\Delta t}{2}}
$$

Le facteur 1/2 tient au fait que le son **fait l’aller-retour** ($2d$) pendant le temps $\Delta t$ mesuré.
:::

:::exemple Mesure d’écho
Un automobiliste entend l’écho de son klaxon après $\Delta t = 0{,}60$ s dans l’air ($v = 340$ m·s$^{-1}$) :
$$
d = \frac{340 \times 0{,}60}{2} = 102\ \text{m}
$$

L’obstacle est à **102 m**. C’est le principe du sonar (mesure de profondeur, détection des bancs de poissons) et de l’échographie.
:::

:::formule Superposition
Quand deux ondes se rencontrent, l’élongation résultante est la **somme** des élongations individuelles (**principe de superposition**) ; après leur croisement, chaque onde continue sans être modifiée :

- si les ondes sont **en phase** : renforcement (amplitudes qui s’ajoutent) ;
- si elles sont **en opposition de phase** : affaiblissement, voire extinction si les amplitudes sont égales.

Avec deux sources **cohérentes** (même fréquence et déphasage constant, par exemple deux pointes reliées au même vibreur), on observe des **interférences** : des zones fixes d’amplitude maximale et d’autres d’amplitude nulle ou minimale. Pour deux sources en phase et un point $M$ à la différence de marche $\delta = d_2 - d_1$ :
- amplitude **maximale** si $\delta = k\lambda$ ;
- amplitude **minimale** (nulle si les amplitudes sont égales) si $\delta = (2k+1)\dfrac{\lambda}{2}$.
:::

:::formule Ondes stationnaires
Superposition de deux ondes de même fréquence et de même amplitude se propageant en sens opposés :

$$
\text{Nœuds} \ (\text{amplitude nulle}), \qquad
\text{Ventre} \ (\text{amplitude maximale})
$$

Écart entre deux nœuds (ou deux ventres) consécutifs, et entre un nœud et un ventre voisins :
$$
d_{\text{nœuds}} = d_{\text{ventres}} = \frac{\lambda}{2}, \qquad d_{\text{nœud-ventre}} = \frac{\lambda}{4}
$$

Exemples : corde de guitare (nœuds aux extrémités), tuyau d’orgue, expérience de Melde (corde reliée à un vibreur), figures de Chladni (le sable se regroupe sur les lignes nodales d’une plaque vibrante).
:::

:::methode Décrire une onde stationnaire
1. Rappeler qu’elle résulte de deux ondes identiques en sens opposés.
2. Citer les **nœuds** (amplitude nulle) et les **ventres** (amplitude maximale).
3. Donner l’écart : $\lambda/2$ entre deux nœuds consécutifs comme entre deux ventres consécutifs, $\lambda/4$ entre un nœud et un ventre voisins.
4. Mentionner les conditions aux limites : nœud sur une paroi rigide, ventre sur une surface libre.
:::

:::piege « L’onde stationnaire ne se propage pas »
Elle résulte bien de deux ondes qui se propagent en sens opposés, mais l’**enveloppe** (le profil de l’oscillation) reste fixe : aucune énergie nette n’est transportée. C’est la différence avec une onde progressive.
:::

:::remarque Applications
Les ondes mécaniques ont de nombreuses applications : l’**échographie** utilise les ultrasons, la **prospection sismique** étudie le sous-sol (pétrole, gaz, nappes d’eau), le **sonar** équipe les bateaux de pêche et les navires. Le son reste aussi un moyen de communication traditionnel (tambours, comme le tama ou le sabar).
:::

## Ce qu’il faut retenir

- Onde : transport d’énergie et d’information **sans matière** ; les ondes mécaniques exigent un milieu.
- Longitudinale (son, séismes P) : oscillations parallèles ; transversale (corde, séismes S) : perpendiculaires.
- Relation fondamentale : $v = \lambda f = \lambda/T$ ; $f = 1/T$ ; retard $\theta = x/v$.
- Onde sinusoïdale : $y_M(t) = a\sin(\omega t + \varphi - 2\pi x/\lambda)$ ; en phase si $d = k\lambda$, en opposition si $d = (2k+1)\lambda/2$.
- Stroboscopie : immobilité apparente si $N = kN_e$.
- Dans l’air : $v \approx 340$ m·s$^{-1}$ ; l’eau et les solides sont plus rapides.
- Écho : $d = v\Delta t/2$ (aller-retour).
- Superposition : phases identiques → renforcement, phases opposées → affaiblissement ; interférences (sources cohérentes, $\delta = k\lambda$ : maximum) et ondes stationnaires (nœuds/ventres, écart $\lambda/2$).
