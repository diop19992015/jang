---
titre: Sujet type BFEM — Interpolation, Thalès et cône (d'après BFEM 2024)
difficulte: 3
type: bfem
annee: 2024
indices:
  - Reconstitue d'abord les effectifs par différence d'effectifs cumulés.
  - La médiane se trouve là où l'effectif cumulé croise n/2 : interpolate ensuite par Thalès.
  - Pour le cône, raccroche le secteur au périmètre de la base avant de calculer le volume.
---

## Énoncé

L'Office des Eaux et Forêts d'une région du Sénégal a mesuré la hauteur de $n = 60$ aliments de la forêt classée de la Casamance. Les données sont regroupées en classes :

| Classes de hauteur (cm) | $]0\,;20]$ | $]20\,;40]$ | $]40\,;60]$ | $]60\,;80]$ |
| --- | --- | --- | --- | --- |
| Effectifs cumulés croissants | 12 | 30 | 51 | 60 |

1. Reconstitue le tableau des effectifs, puis donne la classe modale. *(2 pts)*
2. Calcule la moyenne et la médiane des hauteurs par interpolation. *(3 pts)*
3. Un artisan de Thiès fabrique des cônes de révolution en bois dont le patron est un secteur circulaire de rayon $R = 15$ cm et d'angle $\alpha = 216°$, la base étant le cercle complémentaire.
   a) Détermine le rayon $r$ de la base. *(1,5 pt)*
   b) Calcule le volume du cône (arrondi à l'unité près). *(2 pts)*

## Solution

**1.** Effectifs par différence d'effectifs cumulés croissants :

$$
12,\quad 30-12=18,\quad 51-30=21,\quad 60-51=9.
$$

L'effectif maximal est 21 : la classe modale est $]40\,;60]$.

**2.** Classes-milieux : 10, 30, 50, 70.

**Moyenne** :

$$
\bar{x}=\frac{12\times10+18\times30+21\times50+9\times70}{60}=\frac{120+540+1050+630}{60}=\frac{2340}{60}=39\ \text{cm}.
$$

**Médiane** : on cherche l'effectif cumulé $\dfrac{60}{2}=30$, atteint à la borne $40$ cm : la médiane est exactement la borne supérieure de la 2e classe, $S_{me}=40$ cm.

(Plus précisément, l'effectif cumulé vaut 30 au terme de la classe $]20\,;40]$ : l'interpolation donne $40 - 0 = 40$ cm.)

**3. a)** Le secteur employé est le **petit secteur** : son angle est $\alpha=216°$, le rayon du cercle complémentaire est $R=15$ cm. L'arc vaut le périmètre de la base :

$$
2\pi r=\frac{216°}{360°}\times2\pi R \;\Longrightarrow\; r=15\times\frac{216}{360}=15\times0{,}6=9\ \text{cm}.
$$

**b)** La génératrice du cône est $g=R=15$ cm, donc

$$
h=\sqrt{g^2-r^2}=\sqrt{225-81}=\sqrt{144}=12\ \text{cm}.
$$

$$
V=\frac13\pi r^2h=\frac13\pi\times81\times12=324\pi\approx1018\ \text{cm}^3.
$$

Le volume du cône est d'environ **1 018 cm³**.
