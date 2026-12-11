---
titre: P2. Travail et puissance
accroche: Travail moteur, résistant, nul · Travail du poids · Puissance moyenne et instantanée
series: L2, S1, S2, S3, S4, S5, STIDD
ordre: 2
duree: 40
demo: false
objectifs:
  - Travail moteur, résistant, nul
  - Travail du poids
  - Puissance moyenne et instantanée
---

:::remarque À quoi ça sert au BAC ?
Le travail et la puissance sont les ponts entre la dynamique et l’énergie. Au BAC, on vous demande de calculer le travail d’une force ($W = F \cdot d \cdot \cos\theta$), de classer un travail en moteur, résistant ou nul, de calculer le travail du poids, puis la puissance ($P = W/t$ ou $P = F \cdot v$). Ces notions reviennent dans presque tous les sujets de mécanique, seuls ou avec l’énergie cinétique.
:::

## Le travail d’une force

:::definition Travail d’une force
Le travail $W$ d’une force constante $\vec{F}$ le long d’un déplacement $\vec{d}$ est le produit scalaire de $\vec{F}$ par $\vec{d}$ :
:::

:::formule Travail d’une force constante
$$
W = \vec{F} \cdot \vec{d} = F \, d \, \cos\theta
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Travail | $W$ | joule ($\mathrm{J}$) |
| Force | $F$ | newton ($\mathrm{N}$) |
| Déplacement | $d$ | mètre ($\mathrm{m}$) |
| Angle entre $\vec{F}$ et $\vec{d}$ | $\theta$ | degré ($\degree$) ou radian ($\mathrm{rad}$) |

- $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.
- Le travail est une **grandeur algébrique** (peut être négatif).
:::

:::remarque Cosinus : le secret du signe
- $\theta = 0\degree$ : $\cos 0 = 1$ → $W = +F d$ (force dans le sens du mouvement).
- $\theta = 90\degree$ : $\cos 90 = 0$ → $W = 0$ (force perpendiculaire).
- $\theta = 180\degree$ : $\cos 180 = -1$ → $W = -F d$ (force contre le mouvement).
:::

:::exemple Calculer un travail
Un cheval tire une charrette avec $F = 200\ \mathrm{N}$ sur $d = 50\ \mathrm{m}$, la corde étant horizontale ($\theta = 0\degree$) :

$$
W = F \, d \, \cos 0\degree = 200 \times 50 \times 1 = 10\,000\ \mathrm{J} = 10\ \mathrm{kJ}
$$

Si la corde fait un angle de $60\degree$ avec l’horizontal : $W = 200 \times 50 \times \cos 60\degree = 5000\ \mathrm{J}$.
:::

## Travail moteur, résistant, nul

:::formule Classification d’un travail
| Signe de $W$ | Nom | Exemple |
| --- | --- | --- |
| $W > 0$ | Travail **moteur** | le moteur d’une voiture pousse la voiture |
| $W < 0$ | Travail **résistant** | les frottements freinent le mobile |
| $W = 0$ | Travail **nul** | force perpendiculaire au déplacement (poids pendant une marche horizontale) |
:::

:::definition Force motrice et force résistante
- **Force motrice** : force dont le travail est moteur (elle fournit de l’énergie au mobile).
- **Force résistante** : force dont le travail est résistant (elle prélève de l’énergie : frottements, poids lors d’une montée).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le cosinus : $W = F d \cos\theta$, pas seulement $F d$ (sauf si $\theta = 0$).
2. Donner un travail **sans signe** : un travail résistant doit être écrit négatif ($W = -200\ \mathrm{J}$).
3. Utiliser des unités incohérentes : force en $\mathrm{N}$, distance en $\mathrm{m}$, travail en $\mathrm{J}$.
4. Confondre travail et force : le travail dépend du déplacement parcouru.
:::

## Le travail du poids

:::formule Travail du poids pendant une montée ou une descente
$$
W_{P} = - m \, g \, \Delta z = m \, g \, (z_i - z_f)
$$

- $m$ : masse en $\mathrm{kg}$ ;
- $g$ : accélération de la pesanteur, $\approx 9{,}8\ \mathrm{m \cdot s^{-2}}$ ;
- $\Delta z = z_f - z_i$ : variation d’altitude en $\mathrm{m}$ ;
- $W_P < 0$ lors d’une **montée** (le poids s’oppose au mouvement) ;
- $W_P > 0$ lors d’une **descente** (le poids aide le mouvement).
:::

:::methode Calculer le travail du poids
1. Repérer l’altitude initiale $z_i$ et finale $z_f$.
2. Calculer $\Delta z = z_f - z_i$.
3. Appliquer $W_P = - m g \Delta z$.
4. Vérifier le signe : montée → négatif, descente → positif, aller-retour → nul.
:::

:::exemple Ascension d’une colline
Un sac de $10\ \mathrm{kg}$ est monté à $20\ \mathrm{m}$ de haut ($g = 9{,}8\ \mathrm{m \cdot s^{-2}}$) :

$$
W_{P} = - m g \Delta z = - 10 \times 9{,}8 \times 20 = -1960\ \mathrm{J}
$$

Le travail du poids est résistant : $W_P = -1960\ \mathrm{J}$. Redescendu au point de départ, le travail total du poids sur l’aller-retour est nul.
:::

:::remarque Propriété importante
Le travail du poids ne dépend **que des positions initiale et finale**, pas du chemin suivi. C’est la base de la conservation de l’énergie mécanique (chapitre suivant).
:::

## Puissance

:::definition Puissance
La puissance mesure la **vitesse d’échange d’énergie** : c’est le travail effectué par unité de temps.
:::

:::formule Puissance moyenne et puissance instantanée
$$
\overline{P} = \frac{W}{\Delta t} \qquad \text{et} \qquad P = \frac{dW}{dt}
$$

- $\overline{P}$ : puissance moyenne en watts ($\mathrm{W}$) ;
- $W$ : travail en $\mathrm{J}$ ;
- $\Delta t$ : durée en $\mathrm{s}$ ;
- $1\ \mathrm{W} = 1\ \mathrm{J/s}$.
:::

:::formule Puissance d’une force motrice
$$
P = F \, v
$$

- $F$ : force en $\mathrm{N}$, $v$ : vitesse en $\mathrm{m \cdot s^{-1}}$ ;
- $P$ : puissance en $\mathrm{W}$.
:::

:::exemple Ordres de grandeur
- Une ampoule de $60\ \mathrm{W}$ échange $60\ \mathrm{J}$ d’énergie par seconde.
- Une pompe à eau d’une ferme à Dakar : $P = 750\ \mathrm{W}$, travaille $\Delta t = 2\ \mathrm{h} = 7200\ \mathrm{s}$ :

$$
W = P \Delta t = 750 \times 7200 = 5\,400\,000\ \mathrm{J} = 5{,}4\ \mathrm{MJ}
$$

- Une moto : $F = 500\ \mathrm{N}$ à $v = 20\ \mathrm{m \cdot s^{-1}}$ donne $P = F v = 10\,000\ \mathrm{W} = 10\ \mathrm{kW}$.
:::

:::methode Résoudre un problème de puissance
1. Si le travail et le temps sont donnés : $P = W / \Delta t$.
2. Si la force et la vitesse sont données : $P = F v$.
3. Convertir : $1\ \mathrm{kW} = 1000\ \mathrm{W}$, $1\ \mathrm{h} = 3600\ \mathrm{s}$.
4. Vérifier l’unité : $[\mathrm{J/s}] = [\mathrm{W}]$.
:::

:::piege Attention à la puissance négative
Pour une force résistante, $P = Fv$ avec $F$ résistante donne une puissance **négative** : le mobile perd de l’énergie. On parle souvent de puissance **absorbée** (positive) : il faut alors préciser « puissance résistante » ou changer de signe selon le contexte de l’énoncé.
:::

## Ce qu’il faut retenir

- Travail : $W = F d \cos\theta$, en **joules** ($1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$).
- Signe : $W > 0$ moteur, $W < 0$ résistant, $W = 0$ si force perpendiculaire.
- Travail du poids : $W_P = - m g \Delta z$ (montée négatif, descente positif, aller-retour nul).
- Puissance moyenne : $\overline{P} = W / \Delta t$, en **watts** ($1\ \mathrm{W} = 1\ \mathrm{J/s}$).
- Puissance d’une force motrice : $P = F v$ ($F$ en $\mathrm{N}$, $v$ en $\mathrm{m \cdot s^{-1}}$).
- Toujours écrire les formules avant les calculs et donner les résultats **avec leur unité**.
