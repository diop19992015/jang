---
titre: P4. Mouvements – Vitesse
accroche: Référentiel et trajectoire · Translation et rotation · Vitesse moyenne, vecteur vitesse
series: L
ordre: 4
duree: 50
demo: false
objectifs:
  - Référentiel et trajectoire
  - Translation et rotation
  - Vitesse moyenne, vecteur vitesse
---

:::remarque À quoi ça sert au BAC ?
Décrire un mouvement, choisir un référentiel, distinguer translation et rotation, calculer une vitesse moyenne : ce sont les bases de toute la mécanique au BAC. Le calcul $v = d/t$ et l’interprétation du vecteur vitesse reviennent chaque année dans les exercices de physique, souvent en première étape d’un problème plus long.
:::

## Référentiel et trajectoire

:::definition Référentiel
Le **référentiel** est le repère par rapport auquel on étudie le mouvement d’un corps : c’est le corps choisi comme **immobile**. Un même corps peut être mobile par rapport à un référentiel et immobile par rapport à un autre.
:::

:::exemple Le choix du référentiel
- Un passager assis dans un bus : mobile par rapport au **sol**, immobile par rapport au **bus**.
- Le Soleil : immobile par rapport aux **étoiles lointaines**, en mouvement par rapport au **centre de la galaxie**.
:::

:::erreur Attention
Il n’existe pas de « vraie » immobilité : **tout mouvement se décrit par rapport à un référentiel**. Écrire « le train est immobile » a un sens uniquement si l’on précise « par rapport à la gare ». Oublier de citer le référentiel coûte des points au BAC.
:::

:::definition Trajectoire
La **trajectoire** est la ligne suivie par le mobile dans le référentiel considéré. On distingue les cas suivants :

| Type de trajectoire | Forme | Exemple |
| --- | --- | --- |
| Rectiligne | droite | voiture sur une route droite |
| Circulaire | cercle | roue de vélo, pendule |
| Curviligne | courbe quelconque | balle lancée |

:::

:::remarque Trajectoire et référentiel
La trajectoire **dépend du référentiel** : pour un oiseau en vol, la trajectoire par rapport au sol est curviligne, mais par rapport à l’air (si le vent le porte) elle peut être rectiligne.
:::

## Translation et rotation

:::formule Les deux mouvements simples
| Mouvement | Description | Exemple |
| --- | --- | --- |
| **Translation** | tous les points du mobile ont la **même trajectoire** et la **même vitesse** | un bus qui avance, un tiroir |
| **Rotation** | tous les points du mobile décrivent des **cercles** autour d’un **axe fixe** | roue de vélo, aiguilles d’une horloge |
:::

:::remarque Mouvement complexe
Beaucoup de mouvements réels combinent les deux : la **Terre** tourne sur elle-même (rotation, $24\ \mathrm{h}$) tout en tournant autour du Soleil (translation, $365$ jours) ; une roue de vélo qui avance exécute une rotation et une translation à la fois.
:::

:::exemple Un tour de manivelle
Chaque point de la manivelle décrit un cercle autour de l’axe : c’est une **rotation**. Si l’on porte la manivelle en marchant, elle exécute en plus une **translation**.
:::

## Vitesse moyenne

:::formule Vitesse moyenne
$$
v = \frac{d}{\Delta t}
$$

- $v$ : vitesse moyenne en mètre par seconde ($\mathrm{m/s}$) ;
- $d$ : distance parcourue en mètres ($\mathrm{m}$) ;
- $\Delta t$ : durée en secondes ($\mathrm{s}$).
:::

:::formule Formules déduites
$$
d = v \cdot \Delta t \qquad \qquad \Delta t = \frac{d}{v}
$$

:::

:::methode Calculer une vitesse moyenne
1. Convertir toutes les durées en **secondes** ($1\ \mathrm{min} = 60\ \mathrm{s}$, $1\ \mathrm{h} = 3600\ \mathrm{s}$) et les distances en **mètres** ($1\ \mathrm{km} = 1000\ \mathrm{m}$).
2. Écrire la formule $v = d/\Delta t$ avec les unités.
3. Remplacer et calculer, avec l’unité $\mathrm{m/s}$.
4. Vérifier l’ordre de grandeur : marche $\approx 1{,}4\ \mathrm{m/s}$, voiture en ville $\approx 10\ \mathrm{m/s}$.
:::

:::exemple Trajet Dakar–Thiès
La route Dakar–Thiès fait $d \approx 70\ \mathrm{km} = 70\ 000\ \mathrm{m}$. Si le bus met $\Delta t = 1\ \mathrm{h} = 3600\ \mathrm{s}$ :

$$
v = \frac{d}{\Delta t} = \frac{70\ 000}{3600} \approx 19{,}4\ \mathrm{m/s}
$$

Soit $19{,}4 \times 3{,}6 \approx 70\ \mathrm{km/h}$.
:::

:::formule Conversions utiles
| De | Vers | Multiplication |
| --- | --- | --- |
| $\mathrm{km/h}$ | $\mathrm{m/s}$ | $\div 3{,}6$ |
| $\mathrm{m/s}$ | $\mathrm{km/h}$ | $\times 3{,}6$ |
| $\mathrm{km}$ | $\mathrm{m}$ | $\times 1000$ |
| minute | seconde | $\times 60$ |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir : $70\ \mathrm{km/h}$ n’est pas $70\ \mathrm{m/s}$ !
2. Utiliser la distance totale avec une durée partielle (ou l’inverse).
3. Donner le résultat sans unité ou en $\mathrm{km/h}$ alors qu’on demande $\mathrm{m/s}$.
4. Confondre distance et déplacement (la vitesse moyenne « à la coccinelle » se calcule avec la distance parcourue).
:::

## Le vecteur vitesse

:::definition Vecteur vitesse
Le **vecteur vitesse** $\vec{v}$ d’un mobile donne à la fois :
- son **module** : la valeur de la vitesse ($\mathrm{m/s}$) ;
- sa **direction** : celle de la trajectoire ;
- son **sens** : le sens de marche du mobile.
:::

:::remarque Trajectoire et vecteur vitesse
Le vecteur vitesse est toujours **tangent à la trajectoire**, dans le sens du mouvement :
- mouvement **rectiligne** : $\vec{v}$ est le long de la droite, dans le sens de marche ;
- mouvement **circulaire** : $\vec{v}$ est tangent au cercle à chaque instant (sa direction change en permanence).
:::

:::exemple Un virage
Dans un virage à $30\ \mathrm{m/s}$, le module de la vitesse reste constant mais sa **direction** change : le vecteur vitesse, lui aussi, change. On dit que le mouvement n’est pas uniforme même à vitesse constante.
:::

:::piege Uniforme ≠ rectiligne
Un mouvement **circulaire uniforme** (module constant) n’a pas de vecteur vitesse constant, car la **direction** change. Le vecteur vitesse est constant uniquement si module, direction et sens sont tous les trois fixes (cas du mouvement rectiligne uniforme).
:::

## Ce qu’il faut retenir

- Tout mouvement se décrit **par rapport à un référentiel** : toujours le citer.
- **Trajectoire** : ligne suivie par le mobile (rectiligne, circulaire, curviligne) ; elle dépend du référentiel.
- **Translation** : mêmes trajectoires et vitesses pour tous les points ; **rotation** : cercles autour d’un axe fixe.
- $v = d/\Delta t$ : distances en $\mathrm{m}$, durées en $\mathrm{s}$, vitesse en $\mathrm{m/s}$ ; $1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h}$.
- **Vecteur vitesse** : tangent à la trajectoire, dans le sens du mouvement ; il combine module, direction et sens.
- Un vecteur vitesse constant impose les trois caractéristiques fixes — sinon, le mouvement n’est pas uniforme.
