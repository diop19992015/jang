---
titre: Sujet type BAC — Nuage de points, covariance et corrélation
difficulte: 3
type: bac
annee: 2023
indices:
  - Calcule $\bar{x}$ et $\bar{y}$ avant tout (tous les écarts en découlent).
  - Construis le tableau complet : $\Delta x_i$, $\Delta y_i$, $\Delta x_i \Delta y_i$, $\Delta x_i^2$, $\Delta y_i^2$.
  - Pour $r$, rappelle-toi : $r = S_{xy}/\sqrt{S_{xx} S_{yy}}$, et interprète avec $|r|$.
---

## Énoncé

On étudie la relation entre le temps de préparation $x$ (en minutes) et la note $y$ (sur 20) obtenue par 6 candidats :

| Candidat | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| $x$ (min) | 10 | 20 | 30 | 40 | 50 | 60 |
| $y$ | 6 | 9 | 12 | 14 | 17 | 19 |

**Partie A — Point moyen et nuage**

1. Calculer $\bar{x}$ et $\bar{y}$, puis donner le point moyen $M$.
2. Décrire le nuage de points (allure générale).

**Partie B — Droite de régression**

3. Calculer $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$ et $S_{xx} = \sum (x_i - \bar{x})^2$.
4. Calculer le coefficient directeur $a$ puis $b$ ; donner la droite de régression.
5. Quelle note prédit cette droite pour $x = 45$ minutes ?

**Partie C — Corrélation**

6. Calculer $S_{yy}$ puis le coefficient de corrélation $r$ (arrondi à 0,01 près).
7. Interpréter $r$ : quelle est la force et le sens de la relation ?

## Solution

**Partie A**

**1.**
$$
\bar{x} = \frac{10 + 20 + 30 + 40 + 50 + 60}{6} = \frac{210}{6} = 35
$$
$$
\bar{y} = \frac{6 + 9 + 12 + 14 + 17 + 19}{6} = \frac{77}{6} \approx 12{,}83
$$
$$
\boxed{M(35\,;12{,}83)}
$$

*(1 point)*

**2.** Le nuage est **croissant** : les notes augmentent avec le temps de préparation. Les points sont proches d'une droite (alignement net) : la relation est linéaire et **positive**.

*(1 point)*

**Partie B**

**3.** Tableau des écarts :

| $i$ | $x_i$ | $y_i$ | $\Delta x_i$ | $\Delta y_i$ | $\Delta x_i \Delta y_i$ | $\Delta x_i^2$ |
| --- | --- | --- | --- | --- | --- | --- |
| A | 10 | 6 | $-25$ | $-6{,}83$ | $170{,}83$ | $625$ |
| B | 20 | 9 | $-15$ | $-3{,}83$ | $57{,}50$ | $225$ |
| C | 30 | 12 | $-5$ | $-0{,}83$ | $4{,}17$ | $25$ |
| D | 40 | 14 | $5$ | $1{,}17$ | $5{,}83$ | $25$ |
| E | 50 | 17 | $15$ | $4{,}17$ | $62{,}50$ | $225$ |
| F | 60 | 19 | $25$ | $6{,}17$ | $154{,}17$ | $625$ |

(On utilise $\bar{y} = 77/6$ : $\Delta y_A = 6 - 12{,}833 = -6{,}833$ etc.)

$$
S_{xy} = 170{,}83 + 57{,}50 + 4{,}17 + 5{,}83 + 62{,}50 + 154{,}17 = \boxed{455}
$$
$$
S_{xx} = 625 + 225 + 25 + 25 + 225 + 625 = \boxed{1750}
$$

*Précision :* avec les fractions exactes, $S_{xy} = 455$ exactement.

*(2 points)*

**4.**
$$
a = \frac{S_{xy}}{S_{xx}} = \frac{455}{1750} = 0{,}26
$$
$$
b = \bar{y} - a\bar{x} = 12{,}833 - 0{,}26 \times 35 = 12{,}833 - 9{,}1 = 3{,}73
$$
$$
\boxed{y = 0{,}26x + 3{,}73}
$$

*Contrôle en $M$ :* $0{,}26 \times 35 + 3{,}73 = 9{,}1 + 3{,}73 = 12{,}83 = \bar{y}$ $ \checkmark$

*(2 points)*

**5.** En $x = 45$ :
$$
y = 0{,}26 \times 45 + 3{,}73 = 11{,}7 + 3{,}73 = 15{,}43.
$$
$$
\boxed{\text{Note prédite } \approx 15{,}4/20}
$$

*Remarque :* $x = 45$ est dans l'intervalle observé $[10\,;60]$ : l'estimation est fiable.

*(1 point)*

**Partie C**

**6.** $S_{yy} = \sum \Delta y_i^2$ :
$$
(-6{,}833)^2 + (-3{,}833)^2 + (-0{,}833)^2 + (1{,}167)^2 + (4{,}167)^2 + (6{,}167)^2
$$
$$
= 46{,}69 + 14{,}69 + 0{,}69 + 1{,}36 + 17{,}36 + 38{,}03 = 118{,}83 \ (\text{soit } S_{yy} = \tfrac{713}{6} \approx 118{,}83)
$$
$$
r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{455}{\sqrt{1750 \times 118{,}83}} = \frac{455}{\sqrt{207\,952}} \approx \frac{455}{456} \approx 0{,}998
$$
$$
\boxed{r \approx 1{,}00}
$$

*(2 points)*

**7.** $r \approx 1{,}00 > 0$ : la corrélation est **positive** (relation croissante) et **très forte** ($|r|$ très proche de 1) : le modèle linéaire $y = 0{,}26x + 3{,}73$ décrit très bien la relation entre temps de préparation et note.

*(1 point)*

:::methode Ce que le correcteur attend
- $M$ calculé **avant** tout le reste (les écarts en découlent).
- $S_{xy}$ et $S_{xx}$ obtenus avec le **tableau des écarts** visible (méthode, pas seulement le résultat).
- $a$ puis $b$ avec le **contrôle** $a\bar{x} + b = \bar{y}$.
- $r$ calculé et **interprété** : sens (signe) ET force (valeur absolue proche de 1).
- Les prédictions **accompagnées d'une prudence** si $x$ est hors domaine (pas ici : $45 \in [10\,;60]$).
:::
