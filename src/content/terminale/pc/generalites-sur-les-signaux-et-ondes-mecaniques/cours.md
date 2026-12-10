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

:::remarque À quoi ça sert au BAC ?
Pour la série **L**, ce chapitre est le socle de toutes les questions d’ondes : le BAC y vérifie la maîtrise de $v = \lambda f$ (ou $v = \lambda/T$), la distinction **signal / onde**, et les lois de la **réflexion** (écho) et de la **superposition**. Les sujets typés : calculer une célérité ou une longueur d’onde, exploiter un écho pour mesurer une distance, et décrire la formation d’une onde stationnaire. Les applications (son, ultrasons, séismes) sont directement mobilisables dans les exemples.

:::

## Signal et onde

:::definition Signal et onde
- Un **signal** est une perturbation qui transporte une information d’un point à un autre : il peut être mécanique (son), électrique (téléphone), lumineux (fibre optique).
- Une **onde** est le transport d’une énergie et d’une perturbation **sans transport de matière** : le milieu oscille autour de sa position d’équilibre, mais ne se déplace pas en bloc.

Exemple : dans l’océan, les vagues déplacent l’eau en circulation, mais l’eau reste sur place — seule l’information (la houle) progresse.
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

Le son va **plus vite dans les solides** que dans les gaz : les molécules y sont plus serrées et la transmission plus efficace.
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

Relations : $f = 1/T$, $T = 1/f$.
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
Un klaxon entend son écho après $\Delta t = 0{,}60$ s dans l’air ($v = 340$ m·s$^{-1}$) :
$$
d = \frac{340 \times 0{,}60}{2} = 102\ \text{m}
$$

L’obstacle est à **102 m**. C’est le principe du sonar sous-marin (Sénégal : recherche halieutique, bathymétrie côtière) et du radar acoustique.
:::

:::formule Superposition
Quand deux ondes se rencontrent, le déplacement résultant est la **somme vectorielle** des déplacements individuels (**principe de superposition**) :

- si les ondes sont **en phase** : renforcement (amplitudes qui s’ajoutent) ;
- si elles sont **en opposition de phase** : affaiblissement, voire extinction.

Si les deux ondes ont la même fréquence et des amplitudes égales, on obtient des **interférences** : points fixes de renforcement et d’extinction.
:::

:::formule Ondes stationnaires
Superposition de deux ondes de même fréquence et de même amplitude se propageant en sens opposés :

$$
\text{Nœuds} \ (\text{amplitude nulle}), \qquad
\text{Ventre} \ (\text{amplitude maximale})
$$

Écart entre deux nœuds consécutifs :
$$
d_{\text{nœuds}} = \frac{\lambda}{2}
$$

Exemples : vibration d’une corde de guitare (nœuds aux extrémités), tuyau d’orgue, poussière sur une corde en vibration qui se regroupe aux nœuds (expérience de Chladni).
:::

:::methode Décrire une onde stationnaire
1. Rappeler qu’elle résulte de deux ondes identiques en sens opposés.
2. Citer les **nœuds** (amplitude nulle) et les **ventres** (amplitude maximale).
3. Donner l’écart : $\lambda/2$ entre nœuds, $\lambda$ entre deux ventres.
4. Mentionner les conditions aux limites : nœud sur une paroi rigide, ventre sur une surface libre.
:::

:::piege « L’onde stationnaire ne se propage pas »
Elle résulte bien de deux ondes qui se propagent en sens opposés, mais l’**enveloppe** (le profil de l’oscillation) reste fixe : aucune énergie nette n’est transportée. C’est la différence avec une onde progressive.
:::

:::remarque Au Sénégal
Les ondes mécaniques sont au cœur des applications quotidiennes : la **sonothérapie** et l’échographie utilisent les ultrasons, la **prospection sismique** (ondes P et S) explore le sous-sol pétrolier et les nappes phréatiques, et le **sonar** équipe la flotte de pêche. Le son y reste aussi un outil de communication traditionnel (tambours, messages à distance).
:::

## Ce qu’il faut retenir

- Onde : transport d’énergie et d’information **sans matière** ; les ondes mécaniques exigent un milieu.
- Longitudinale (son, séismes P) : oscillations parallèles ; transversale (corde, séismes S) : perpendiculaires.
- Relation fondamentale : $v = \lambda f = \lambda/T$ ; $f = 1/T$.
- Dans l’air : $v \approx 340$ m·s$^{-1}$ ; l’eau et les solides sont plus rapides.
- Écho : $d = v\Delta t/2$ (aller-retour).
- Superposition : phases identiques → renforcement, phases opposées → extinction ; interférences et ondes stationnaires (nœuds/ventres, écart $\lambda/2$).
