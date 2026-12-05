## Vitesse moyenne

:::formule Définition
$$
\vec{v_m} = \frac{\overrightarrow{AB}}{\Delta t} \qquad \text{et} \qquad v_m = \frac{d}{\Delta t}
$$

- $v_m$ : vitesse moyenne en mètres par seconde ($\mathrm{m/s}$)
- $d$ : distance ou longueur du déplacement en mètres ($\mathrm{m}$)
- $\Delta t$ : durée en secondes ($\mathrm{s}$)
:::

:::formule Conversions de vitesse
$$
1\ \mathrm{m/s} = 3{,}6\ \mathrm{km/h} \qquad \qquad 1\ \mathrm{km/h} = \frac{1}{3{,}6}\ \mathrm{m/s} \approx 0{,}278\ \mathrm{m/s}
$$

Exemples : $72\ \mathrm{km/h} = 20\ \mathrm{m/s}$ ; $10\ \mathrm{m/s} = 36\ \mathrm{km/h}$.
:::

:::formule Exemple type
Dakar–Thiès : $d = 70\ \mathrm{km} = 70\ 000\ \mathrm{m}$, $\Delta t = 1\ \mathrm{h} = 3600\ \mathrm{s}$ :

$$
v_m = \frac{70\ 000\ \mathrm{m}}{3600\ \mathrm{s}} \approx 19{,}4\ \mathrm{m/s}
$$
:::

:::remarque Distance ou déplacement ?
- **Distance** : longueur totale parcourue, toujours positive (aller-retour de $1\ \mathrm{km}$ = distance $2\ \mathrm{km}$).
- **Déplacement** $\overrightarrow{AB}$ : vecteur du départ à l’arrivée (aller-retour : $\overrightarrow{AB} = \vec{0}$).
- Si on revient au point de départ, $v_m = 0$ alors que la distance parcourue est non nulle.
:::

## Vitesse angulaire

:::formule Définition
$$
\omega = \frac{\Delta \theta}{\Delta t}
$$

- $\omega$ : vitesse angulaire en radians par seconde ($\mathrm{rad/s}$)
- $\Delta \theta$ : angle parcouru en radians ($\mathrm{rad}$)
- $\Delta t$ : durée en secondes ($\mathrm{s}$)
:::

:::formule Fréquence, période, angle
$$
\omega = 2\pi f \qquad T = \frac{1}{f} \qquad \Delta \theta = 2\pi n \ (n\ \text{tours})
$$

- $f$ : fréquence en hertz ($\mathrm{Hz}$) = tours par seconde
- $T$ : période en secondes ($\mathrm{s}$) = durée d’un tour
:::

:::formule Conversions
$$
1\ \text{tour} = 2\pi\ \mathrm{rad} \approx 6{,}28\ \mathrm{rad}
$$

$$
1\ \mathrm{tr/min} = \frac{2\pi}{60}\ \mathrm{rad/s} \approx 0{,}105\ \mathrm{rad/s}
$$
:::

:::formule Exemple : une roue
$n = 10$ tours en $\Delta t = 5\ \mathrm{s}$ :

$$
f = \frac{10}{5} = 2\ \mathrm{Hz} \qquad \omega = 2\pi f = 4\pi \approx 12{,}6\ \mathrm{rad/s} \qquad T = \frac{1}{f} = 0{,}5\ \mathrm{s}
$$

Une machine à $3000\ \mathrm{tr/min}$ : $\omega = 3000 \times 0{,}105 \approx 314\ \mathrm{rad/s}$.
:::

## Types de mouvements et trajectoires

| Notion | Définition | Exemple |
| --- | --- | --- |
| Trajectoire | ensemble des positions | chemin suivi par le mobile |
| Rectiligne | trajectoire en ligne droite | train sur voie droite |
| Curviligne | trajectoire courbe | Lune autour de la Terre |
| Translation | trajectoires **identiques** pour tous les points | tiroir, avion en palier |
| Rotation | cercles autour d’un **axe fixe** | roue, porte, aiguille d’horloge |

:::remarque Référentiels
| Situation | Référentiel | Mobile | État |
| --- | --- | --- | --- |
| Passager dans le train | le train | passager | au repos |
| Passager dans le train | le sol | passager | en mouvement |
| Ballon posé sur la tablette | le train | ballon | au repos |
| Balle lancée dans le wagon | le sol | balle | en mouvement (composé) |
:::

## Conversions rapides

| De | Vers | Opération |
| --- | --- | --- |
| $\mathrm{km/h}$ | $\mathrm{m/s}$ | $\div 3{,}6$ |
| $\mathrm{m/s}$ | $\mathrm{km/h}$ | $\times 3{,}6$ |
| $\mathrm{h}$ | $\mathrm{s}$ | $\times 3600$ |
| $\mathrm{min}$ | $\mathrm{s}$ | $\times 60$ |
| $\mathrm{tr/min}$ | $\mathrm{rad/s}$ | $\times 0{,}105$ |
| tours | radians | $\times 2\pi$ |

:::remarque Contrôle d’ordre de grandeur
Une voiture sur route : $\approx 20\ \mathrm{m/s}$ ($72\ \mathrm{km/h}$) ; un sprinter : $\approx 10\ \mathrm{m/s}$ ; une roue de vélo : quelques $\mathrm{rad/s}$. Si ton calcul donne $v = 2500\ \mathrm{m/s}$ pour une voiture, une conversion de $\mathrm{km/h}$ ou de durée est fausse.
:::
