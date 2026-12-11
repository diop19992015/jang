---
titre: P3. Intensité du courant électrique
accroche: Débit de charges · Ampèremètre, calibre, incertitude · Loi des nœuds
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 50
demo: false
objectifs:
  - Débit de charges
  - Ampèremètre, calibre, incertitude
  - Loi des nœuds
---

## L’essentiel du chapitre

:::formule Débit de charges
$$
I = \frac{q}{t}
$$

- $I$ en ampères ($\mathrm{A}$), $q$ en coulombs ($\mathrm{C}$), $t$ en secondes ($\mathrm{s}$).
- $1\ \mathrm{A} = 1\ \mathrm{C/s}$.
- Ex. : $q = 2\ \mathrm{C}$ en $t = 10\ \mathrm{s} \Rightarrow I = 0{,}2\ \mathrm{A}$.
:::

:::formule Mesure de l’intensité
- **Ampèremètre** : branché **en série**, symbole A dans un cercle.
- Calibre choisi **supérieur** à la valeur attendue, jamais dépassé.
- Lecture : $I = (I_{\text{mesuré}} \pm U(I))\ \mathrm{A}$.
:::

:::formule Incertitudes
| Calibre | Incertitude $U(I)$ |
| --- | --- |
| $0 \sim 0{,}6\ \mathrm{A}$ | $\pm 0{,}02\ \mathrm{A}$ |
| $0 \sim 5\ \mathrm{A}$ | $\pm 0{,}1\ \mathrm{A}$ |

Incertitude relative : $\dfrac{U(I)}{I} \times 100\ \mathrm{\%}$ — on choisit le calibre qui la minimise.
:::

:::formule Loi des nœuds
$$
\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}
$$

En dérivation : $I = I_1 + I_2$ · En série : $I = I_1 = I_2$.
:::

## Méthode express

1. Pour un calcul : $I = q/t$ (ou $q = I \cdot t$), convertir la durée en **secondes**, ajouter l’unité $\mathrm{A}$.
2. Branchement : ampèremètre **en série** ; voltmètre **en dérivation** (voir chapitre tension).
3. Calibre : valeur max **supérieure** à l’attendu ; sinon passer au calibre supérieur.
4. Rédaction de la mesure : valeur $\pm$ incertitude, avec l’unité.
5. Nœud : entourer la zone, lister entrées/sorties, écrire $\sum I_{\text{entre}} = \sum I_{\text{sort}}$ et vérifier.

:::erreur Les erreurs qui coûtent des points
1. Ampèremètre branché **en dérivation** → court-circuit (erreur grave).
2. Incertitude oubliée ou donnée en pourcentage à la place de l’incertitude absolue.
3. Durée non convertie en secondes (donnée en minutes).
4. Appliquer la loi des nœuds en additionnant tous les courants sans distinguer **entrants** et **sortants**.
:::

## Vocabulaire

- **Intensité** $I$ : débit de charges, en ampères ($\mathrm{A}$).
- **Ampèremètre** : appareil de mesure de $I$, branché en série.
- **Calibre** : plage de mesure sélectionnée sur l’appareil.
- **Résolution / incertitude** $U(I)$ : précision de la mesure.
- **Incertitude relative** : rapport $U(I)/I$ en pourcentage.
- **Nœud** : point de rencontre de trois fils ou plus.
- **Loi des nœuds** : conservation du courant (et de la charge) en tout point.
