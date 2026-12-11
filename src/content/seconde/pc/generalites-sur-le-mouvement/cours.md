---
titre: P8. Généralités sur le mouvement
accroche: Relativité du mouvement, référentiels · Trajectoire, translation et rotation · Vitesse moyenne et vitesse angulaire
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 50
demo: false
objectifs:
  - Relativité du mouvement, référentiels
  - Trajectoire, translation et rotation
  - Vitesse moyenne et vitesse angulaire
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre pose les fondations de toute la mécanique du BAC : choisir un référentiel, décrire une trajectoire, distinguer translation et rotation, calculer une vitesse moyenne ou angulaire. Les questions de cinématique reviennent chaque année, seules ou en introduction d’un exercice de dynamique : les points y sont rapides si le vocabulaire est maîtrisé.
:::

## Relativité du mouvement et référentiels

:::definition Référentiel
Un **référentiel** est un point de repère (ou un solide de référence) par rapport auquel on étudie les mouvements. Un corps est **en mouvement** ou **au repos** par rapport à un référentiel donné : il n’y a pas de mouvement « absolu ».
:::

:::definition Relativité du mouvement
Le mouvement est **relatif** : un même corps peut être en mouvement par rapport à un référentiel et au repos par rapport à un autre.
:::

:::exemple Dans le train
Un passager assis est **au repos** par rapport au train, mais **en mouvement** par rapport au sol (à $90\ \mathrm{km/h}$ environ). Un ballon posé sur la tablette est au repos dans les deux cas ; lancé le long du couloir, il est en mouvement par rapport au train **et** par rapport au sol.
:::

:::methode Choisir son référentiel
1. Pour étudier le mouvement d’un train par rapport à la gare : référentiel = **le sol**.
2. Pour étudier le mouvement d’un passager dans le train : référentiel = **le train**.
3. Dans presque tous les exercices du BAC, on prend le référentiel **terrestre** (le sol), assimilé à un référentiel **galiléen** si on néglige les effets de la rotation de la Terre.
:::

:::remarque Référentiel galiléen
Un référentiel est **galiléen** si tout corps non soumis à une force est au repos ou en mouvement rectiligne uniforme. Le sol, en première approximation, en tient lieu : c’est le référentiel de travail habituel.
:::

:::erreur Attention
Ne jamais écrire « le passager est immobile » sans préciser **par rapport à quoi**. Toute affirmation de mouvement doit citer son référentiel : c’est le premier point sanctionné dans les sujets de mécanique.
:::

## Trajectoire et types de mouvements

:::definition Trajectoire
La **trajectoire** d’un mobile est l’ensemble des positions qu’il occupe successivement dans un référentiel. Elle dépend du référentiel choisi.
:::

:::formule Les formes de trajectoire
| Trajectoire | Exemple |
| --- | --- |
| **Rectiligne** | un train sur une voie droite, une voiture lancée sur une route droite |
| **Curviligne** (circulaire, parabolique…) | la Lune autour de la Terre, un ballon lancé |
:::

:::formule Translation et rotation
| Type | Définition | Exemple |
| --- | --- | --- |
| **Translation** | tous les points du solide ont des trajectoires **identiques** (même direction, même sens, même longueur) | un tiroir qu’on ouvre, un avion en palier |
| **Rotation** | tous les points du solide décrivent des **cercles** autour d’un axe fixe | une roue, une porte, les aiguilles d’une horloge |
:::

:::exemple Un vélo
Quand le vélo avance **sans** que les roues tournent (translation du solide), tous ses points ont la même trajectoire. Les roues, elles, **tournent** : chaque point d’une roue décrit un cercle autour de l’axe — c’est une rotation.
:::

:::piege Un mouvement peut être composé
La roue d’un vélo qui avance : rotation autour de l’axe **+** translation du centre. En exercice, on traite chaque mouvement séparément en choisissant le bon référentiel (sol pour la translation, axe de la roue pour la rotation).
:::

## Vitesse moyenne

:::formule Vitesse moyenne
$$
\vec{v_m} = \frac{\overrightarrow{AB}}{\Delta t}
$$

- $\overrightarrow{AB}$ : vecteur déplacement, de A (position initiale) vers B (position finale), en mètres ($\mathrm{m}$) ;
- $\Delta t$ : durée du déplacement, en secondes ($\mathrm{s}$) ;
- $v_m$ : vitesse moyenne, en mètres par seconde ($\mathrm{m/s}$).
:::

:::formule Module de la vitesse moyenne
$$
v_m = \frac{d}{\Delta t}
$$

où $d$ est la **longueur du déplacement** (distance A–B) en mètres.
:::

:::exemple Calculer une vitesse moyenne
- Dakar–Thiès : $d = 70\ \mathrm{km} = 70\ 000\ \mathrm{m}$ en $\Delta t = 1\ \mathrm{h} = 3600\ \mathrm{s}$ :

$$
v_m = \frac{70\ 000}{3600} \approx 19{,}4\ \mathrm{m/s}
$$

soit $v_m \approx 70\ \mathrm{km/h}$ (on retrouve $\mathrm{km/h} \to \mathrm{m/s}$ en divisant par $3{,}6$).
:::

:::methode Calculer une vitesse moyenne
1. Convertir la distance en **mètres** et le temps en **secondes** ($1\ \mathrm{h} = 3600\ \mathrm{s}$, $1\ \mathrm{km/h} = 1/3{,}6\ \mathrm{m/s}$).
2. Écrire $v_m = d/\Delta t$ avec les unités.
3. Remplacer et donner le résultat en $\mathrm{m/s}$ (arrondi à 0,1 ou 1 près selon les données).
4. Vérifier l’ordre de grandeur : une voiture ≈ $10$–$30\ \mathrm{m/s}$, un sprinter ≈ $10\ \mathrm{m/s}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir $\mathrm{km}$ en $\mathrm{m}$ ou $\mathrm{h}$ en $\mathrm{s}$ : $v = 70/1 = 70\ \mathrm{m/s}$ est faux (c’est $\mathrm{km/h}$).
2. Confondre distance parcourue et déplacement : pour un aller-retour, la distance est le double du déplacement, la vitesse moyenne nulle si on revient au point de départ.
3. Résultat sans unité.
:::

## Vitesse angulaire

:::formule Vitesse angulaire
Pour un solide en rotation, la vitesse angulaire mesure la rapidité de la rotation :

$$
\omega = \frac{\Delta \theta}{\Delta t}
$$

- $\omega$ : vitesse angulaire en radians par seconde ($\mathrm{rad/s}$) ;
- $\Delta \theta$ : angle parcouru en radians ($\mathrm{rad}$) ;
- $\Delta t$ : durée en secondes ($\mathrm{s}$).
:::

:::formule Relations utiles
$$
\omega = 2\pi f \qquad \qquad T = \frac{1}{f} = \frac{2\pi}{\omega}
$$

- $f$ : fréquence en hertz ($\mathrm{Hz}$) : nombre de tours par seconde ;
- $T$ : période en secondes ($\mathrm{s}$) : durée d’un tour complet ;
- $1\ \text{tour} = 2\pi\ \mathrm{rad}$.
:::

:::exemple Vitesse angulaire d’une roue
Une roue fait $n = 10$ tours en $\Delta t = 5\ \mathrm{s}$ :

$$
f = \frac{n}{\Delta t} = \frac{10}{5} = 2\ \mathrm{Hz} \qquad \omega = 2\pi f = 4\pi \approx 12{,}6\ \mathrm{rad/s}
$$

Période : $T = 1/f = 0{,}5\ \mathrm{s}$ par tour.
:::

:::remarque Le tour par minute
Les machines parlent en tours par minute ($\mathrm{tr/min}$ ou $\mathrm{rpm}$) :

$$
1\ \mathrm{tr/min} = \frac{2\pi}{60}\ \mathrm{rad/s} \approx 0{,}105\ \mathrm{rad/s}
$$

Exemple : $3000\ \mathrm{tr/min} = 3000 \times 0{,}105 \approx 314\ \mathrm{rad/s}$.
:::

## Ce qu’il faut retenir

- Le mouvement est **relatif** : toujours préciser le **référentiel** (dans les exercices : le sol).
- **Trajectoire** : ensemble des positions ; rectiligne ou curviligne, selon le référentiel.
- **Translation** : trajectoires identiques ; **rotation** : cercles autour d’un axe.
- Vitesse moyenne : $v_m = d/\Delta t$, en $\mathrm{m/s}$ avec $d$ en $\mathrm{m}$ et $t$ en $\mathrm{s}$ ($1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h}$).
- Vitesse angulaire : $\omega = \Delta\theta/\Delta t$ en $\mathrm{rad/s}$, $\omega = 2\pi f$, $T = 1/f$.
- Convertir toujours avant de calculer : $\mathrm{km} \to \mathrm{m}$, $\mathrm{h} \to \mathrm{s}$, $\mathrm{tr/min} \to \mathrm{rad/s}$.
