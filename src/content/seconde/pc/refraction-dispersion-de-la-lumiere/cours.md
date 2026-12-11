---
titre: P15. Réfraction – dispersion de la lumière
accroche: Indice et lois de la réfraction · Angle limite, fibre optique · Dispersion par un prisme
series: S1, S2, S3, S4, S5, STIDD
ordre: 25
duree: 70
demo: false
objectifs:
  - Indice et lois de la réfraction
  - Angle limite, fibre optique
  - Dispersion par un prisme
---

:::remarque À quoi ça sert au BAC ?
La réfraction est l’un des sujets d’optique les plus fréquents au BAC S : calculer un angle avec la loi de Snell-Descartes, interpréter un indice de réfraction, expliquer le mirage ou la fibre optique, décrire la dispersion d’un prisme. Ce chapitre conditionne aussi les questions de mesure de la vitesse de la lumière et d’indices : 4 à 6 points y passent régulièrement.
:::

## L’indice de réfraction

:::definition Indice de réfraction
L’**indice de réfraction** absolu $n$ d’un milieu transparent est le rapport entre la vitesse de la lumière dans le vide $c$ et sa vitesse $v$ dans le milieu :

$$
n = \frac{c}{v}
$$

- $n$ : indice (sans unité) ;
- $c = 3 \times 10^{8}\ \mathrm{m/s}$ : vitesse de la lumière dans le vide ;
- $v$ : vitesse de la lumière dans le milieu, en $\mathrm{m/s}$.
:::

:::formule Indices connus (à retenir)
| Milieu | Indice $n$ |
| --- | --- |
| Vide | $1$ |
| Air | $\approx 1$ (1,0003) |
| Eau | $\approx 1{,}33$ |
| Verre crown | $\approx 1{,}5$ |
| Verre flint | $\approx 1{,}6$ |
| Diamant | $\approx 2{,}42$ |
:::

:::remarque Propriétés de l’indice
- $n \geq 1$ toujours (le vide est le milieu le plus rapide).
- Plus $n$ est grand, plus la lumière est **ralentie** dans le milieu.
- $n$ est **sans unité** et dépend de la longueur d’onde (d’où la dispersion).
:::

:::exemple Calculer une vitesse
Dans le verre ($n = 1{,}5$) :

$$
v = \frac{c}{n} = \frac{3 \times 10^{8}}{1{,}5} = 2 \times 10^{8}\ \mathrm{m/s}
$$

La lumière est ralentie au tiers de sa vitesse dans le vide.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier que $n$ est **sans unité**.
2. Écrire $n = v/c$ : c’est $n = c/v$ (le plus rapide est au numérateur).
3. Utiliser $c$ au lieu de $v$ quand le milieu n’est pas le vide.
:::

## Les lois de la réfraction (Snell-Descartes)

:::formule Loi de Snell-Descartes
Un rayon passe d’un milieu 1 d’indice $n_1$ à un milieu 2 d’indice $n_2$ :

$$
n_1 \sin i_1 = n_2 \sin i_2
$$

- $i_1$ : angle d’incidence dans le milieu 1 (par rapport à la **normale**) ;
- $i_2$ : angle de réfraction dans le milieu 2 ;
- les rayons incident, normale et réfracté sont dans le **même plan**.
:::

:::formule Cas particuliers
- **Même milieu** ($n_1 = n_2$) : $i_1 = i_2$ (le rayon continue droit).
- **Incidence normale** ($i_1 = 0°$) : $i_2 = 0°$ (le rayon passe droit).
- **Du vide vers un milieu** ($n_1 = 1$) : $\sin i_1 = n_2 \sin i_2$.
:::

:::methode Appliquer Snell-Descartes
1. Identifier les deux milieux et leurs indices ($n_1$, $n_2$).
2. Repérer l’angle donné : toujours par rapport à la **normale**.
3. Écrire $n_1 \sin i_1 = n_2 \sin i_2$ puis remplacer.
4. Calculer l’angle inconnu avec $\arcsin$, vérifier que le rayon se **rapproche** de la normale si $n_2 > n_1$.
5. Vérifier : dans un milieu plus réfringent, le rayon se rapproche de la normale ($i_2 < i_1$).
:::

:::exemple Un rayon dans l’eau
Air ($n_1 = 1$) vers eau ($n_2 = 1{,}33$), $i_1 = 45°$ :

$$
1 \times \sin 45° = 1{,}33 \times \sin i_2 \Rightarrow \sin i_2 = \frac{0{,}707}{1{,}33} \approx 0{,}532 \Rightarrow i_2 \approx 32°
$$

Le rayon se rapproche de la normale en entrant dans l’eau (comme prévu : $32° < 45°$).
:::

:::piege Du plus réfringent au moins réfringent
En passant d’un milieu plus réfringent ($n$ grand) vers un moins réfringent ($n$ petit), le rayon **s’écarte** de la normale ($i_2 > i_1$) — c’est ce qui peut provoquer la réflexion totale. Dire systématiquement « grand $n$ → rayon collé à la normale » évite de se tromper de sens.
:::

## Angle limite et réflexion totale

:::definition Angle limite
Dans un passage d’un milieu plus réfringent ($n_1$) vers un moins réfringent ($n_2$), l’angle de réfraction vaut $90°$ pour un certain angle d’incidence appelé **angle limite** $\theta_L$ :

$$
\sin \theta_L = \frac{n_2}{n_1}
$$

:::

:::definition Réflexion totale
Si l’angle d’incidence $i_1$ **dépasse** l’angle limite ($i_1 > \theta_L$), il n’y a plus de rayon réfracté : le rayon est **entièrement réfléchi** dans le milieu initial. C’est la **réflexion totale**.
:::

:::exemple Eau → air
$$
\sin \theta_L = \frac{1}{1{,}33} \approx 0{,}75 \Rightarrow \theta_L \approx 48{,}8° \approx 49°
$$

Depuis l’eau, tout rayon faisant plus de $49°$ avec la normale est totalement réfléchi : c’est pourquoi un nageur voit le monde aquatique dans un **cercle** au-dessus de lui (cercle de Snell).
:::

:::formule La fibre optique
Une fibre optique (verre $n_1 \approx 1{,}5$) entourée d’un revêtement ($n_2 \approx 1{,}48$, plus faible) guide la lumière par **réflexion totale** successive : les rayons incidents à plus de $\theta_L$ rebondissent à l’intérieur du cœur sans jamais s’échapper, sur des dizaines de kilomètres (télécoms, endoscopie).
:::

:::remarque Applications au Sénégal
Les câbles sous-marins de fibre optique relient le Sénégal au réseau mondial (câble ACE, arrivant à Dakar) : la lumière y voyage par réflexion totale, avec des pertes minimes et des débits très élevés par rapport au cuivre.
:::

## La dispersion par un prisme

:::definition Dispersion
La **dispersion** est la décomposition de la lumière blanche en ses couleurs (spectre) lorsqu’elle traverse un milieu dont l’indice **dépend de la longueur d’onde** : le violet, plus réfracté, a un indice plus grand que le rouge.
:::

:::formule Spectre de la lumière blanche
Ordre des couleurs dans le spectre d’un prisme :

$$
\text{rouge} \longrightarrow \text{orange} \longrightarrow \text{jaune} \longrightarrow \text{vert} \longrightarrow \text{bleu} \longrightarrow \text{indigo} \longrightarrow \text{violet}
$$

Le **violet** est le plus dévié (indice le plus grand), le **rouge** le moins dévié.
:::

:::exemple L’arc-en-ciel
Après la pluie, les gouttes d’eau jouent le rôle de micro-prismes : la lumière blanche du Soleil est dispersée et l’œil perçoit l’arc-en-ciel, avec le rouge en haut et le violet en bas (l’observateur regarde toujours le Soleil en face).
:::

:::remarque Lumière blanche et lumière monochromatique
- **Lumière blanche** : mélange de toutes les couleurs (Soleil, lampe) → dispersée par un prisme.
- **Lumière monochromatique** : une seule longueur d’onde (laser rouge) → déviée sans dispersion (pas d’arc-en-ciel).
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser l’ordre des couleurs : le **violet** est le plus réfracté (pas le rouge).
2. Confondre réflexion totale (milieu → milieu, $i > \theta_L$) et dispersion (décomposition des couleurs).
3. Oublier que l’indice est sans unité.
:::

## Ce qu’il faut retenir

- $n = c/v$ : indice **sans unité**, $n \geq 1$ ; eau $\approx 1{,}33$, verre $\approx 1{,}5$.
- **Snell-Descartes** : $n_1 \sin i_1 = n_2 \sin i_2$, angles à la normale.
- Vers un milieu plus réfringent : le rayon se **rapproche** de la normale ; vers un moins réfringent : il s’**écarte**.
- **Angle limite** : $\sin \theta_L = n_2/n_1$ (avec $n_1 > n_2$) ; au-delà, **réflexion totale** — principe des fibres optiques.
- **Dispersion** : un prisme décompose la lumière blanche ; le **violet** est le plus dévié, le **rouge** le moins.
- Toujours tracer la normale et mesurer les angles par rapport à elle.
