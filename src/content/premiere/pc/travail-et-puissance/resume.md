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

## L’essentiel du chapitre

:::formule Travail d’une force constante
$$
W = F \, d \, \cos\theta
$$

- $W$ en $\mathrm{J}$, $F$ en $\mathrm{N}$, $d$ en $\mathrm{m}$, $\theta$ angle entre $\vec{F}$ et $\vec{d}$.
- $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.
:::

:::formule Signe du travail
| $\theta$ | $\cos\theta$ | Travail |
| --- | --- | --- |
| $0\degree$ | $+1$ | **moteur** ($W > 0$) |
| $90\degree$ | $0$ | **nul** ($W = 0$) |
| $180\degree$ | $-1$ | **résistant** ($W < 0$) |
:::

:::formule Travail du poids
$$
W_{P} = - m \, g \, \Delta z = m \, g \, (z_i - z_f)
$$

- Montée : $W_P < 0$ ; descente : $W_P > 0$ ; aller-retour : $W_P = 0$.
- Ne dépend que des positions initiale et finale.
:::

:::formule Puissance
$$
\overline{P} = \frac{W}{\Delta t} \qquad P = F \, v
$$

- $\overline{P}$ en $\mathrm{W}$ ($1\ \mathrm{W} = 1\ \mathrm{J/s}$) ; $W$ en $\mathrm{J}$, $\Delta t$ en $\mathrm{s}$.
- $1\ \mathrm{kW} = 1000\ \mathrm{W}$.
:::

## Méthode express

1. Écrire la formule du travail : $W = F d \cos\theta$ (repérer l’angle !).
2. Classer : $W > 0$ moteur, $W < 0$ résistant, $W = 0$ (perpendiculaire).
3. Travail du poids : relever $z_i$, $z_f$ puis $W_P = -mg(z_f - z_i)$.
4. Puissance : $P = W/\Delta t$ si temps donné, $P = Fv$ si vitesse donnée.
5. Convertir les unités ($\mathrm{kJ}$, $\mathrm{kW}$, $\mathrm{h} \to \mathrm{s}$) et réécrire le résultat **avec son unité**.

:::erreur Les erreurs qui coûtent des points
1. Oublier $\cos\theta$ ou mal choisir l’angle (angle entre les **vecteurs**, pas entre les droites).
2. Signe du travail du poids inversé : la montée donne un travail **négatif**.
3. $P = W/t$ avec $t$ en heures au lieu de secondes.
4. Résultat en $\mathrm{kW}$ non converti en $\mathrm{W}$ (ou l’inverse).
5. Confondre travail ($\mathrm{J}$) et puissance ($\mathrm{W}$).
:::

## Vocabulaire

- **Travail** $W$ : produit scalaire force × déplacement, en $\mathrm{J}$.
- **Joule** ($\mathrm{J}$) : $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.
- **Travail moteur** : $W > 0$, la force fournit de l’énergie.
- **Travail résistant** : $W < 0$, la force prélève de l’énergie.
- **Force motrice / résistante** : force au travail moteur / résistant.
- **Puissance** $P$ : vitesse d’échange d’énergie, en $\mathrm{W}$.
- **Watt** ($\mathrm{W}$) : $1\ \mathrm{W} = 1\ \mathrm{J/s}$.
- **Puissance moyenne** : $\overline{P} = W/\Delta t$ sur une durée.
