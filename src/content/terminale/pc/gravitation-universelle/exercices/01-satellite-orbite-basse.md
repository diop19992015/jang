---
titre: Satellite en orbite basse : vitesse et période
difficulte: 1
type: entrainement
indices:
  - Utilise $r = R_T + h$ : la distance se mesure depuis le centre de la Terre.
  - Applique $v = \sqrt{GM/r}$ puis $T = 2\pi r/v$.
  - Convertis les résultats en km·s$^{-1}$ et en minutes.
---

## Énoncé

On donne : $G = 6{,}67 \times 10^{-11}$ N·m²·kg$^{-2}$, $M_T = 5{,}97 \times 10^{24}$ kg, $R_T = 6{,}37 \times 10^{6}$ m.

Un satellite d’observation de la Terre circule sur une orbite circulaire à une altitude constante $h = 500$ km.

1. Calculer le rayon $r$ de l’orbite (en mètres).
2. Calculer la vitesse linéaire du satellite.
3. Calculer la période de révolution du satellite, en minutes.
4. Combien de tours de la Terre le satellite effectue-t-il en une journée ?

## Solution

**1. Rayon de l’orbite.**

La distance se mesure depuis le centre de la Terre :
$$
r = R_T + h = 6{,}37 \times 10^{6} + 5{,}00 \times 10^{5} = 6{,}87 \times 10^{6} \ \text{m}.
$$

**2. Vitesse du satellite.**

Dans l’orbite circulaire, l’attraction assure la force centripète :
$$
G\frac{M m}{r^{2}} = m\frac{v^{2}}{r} \Rightarrow v = \sqrt{\frac{GM}{r}}
$$
$$
v = \sqrt{\frac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{6{,}87 \times 10^{6}}}
= \sqrt{\frac{3{,}98 \times 10^{14}}{6{,}87 \times 10^{6}}}
$$
$$
v = \sqrt{5{,}80 \times 10^{7}} = 7\,615 \ \text{m·s}^{-1} \approx 7{,}6 \ \text{km·s}^{-1}.
$$

**3. Période de révolution.**

$$
T = \frac{2\pi r}{v} = \frac{2\pi \times 6{,}87 \times 10^{6}}{7\,615} = 5\,670 \ \text{s}
$$

En minutes :
$$
T = \frac{5\,670}{60} = 94{,}5 \ \text{min} \approx 1 \ \text{h} 35 \ \text{min}.
$$

**4. Nombre de tours par jour.**

$$
N = \frac{24 \ \text{h}}{T} = \frac{1\,440 \ \text{min}}{94{,}5 \ \text{min}} \approx 15 \ \text{tours}.
$$

Le satellite fait environ **15 tours par jour**. Comme la Terre tourne sous son orbite, il ne survole pas la même région à chaque tour : il observe successivement des bandes différentes du globe, ce qui convient à l’imagerie agricole et à la météorologie.

:::remarque Vérification par la troisième loi
$T^2 = \dfrac{4\pi^2 r^3}{GM}$ donne $T \approx 5\,700$ s : même résultat, les deux méthodes sont équivalentes.
:::
