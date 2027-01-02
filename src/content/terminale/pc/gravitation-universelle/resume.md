---
titre: P4. Gravitation universelle
accroche: Loi de la gravitation · Champ de gravitation · Satellites et planètes
series: S1, S2, S3, S4, S5, STIDD
ordre: 14
duree: 60
demo: false
statut: publie
objectifs:
  - Loi de la gravitation
  - Champ de gravitation
  - Satellites et planètes
partie: Physique — Cinématique et dynamique
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Loi de Newton
$$
F = G\,\frac{m_1 m_2}{r^{2}}, \qquad G = 6{,}67 \times 10^{-11} \ \text{N·m}^2\text{·kg}^{-2}
$$
$r$ = distance entre les **centres**. Force attractive, en $1/r^2$.
:::

:::formule Champ gravitationnel
$$
\|\vec{g}\| = G\,\frac{M}{r^{2}}, \qquad
g(h) = g_0\,\frac{R_T^{2}}{(R_T+h)^{2}}
$$

$g_0 = 9{,}81$ m·s$^{-2}$ ; $g$ **diminue** avec l’altitude.
:::

:::formule Satellite en orbite circulaire
$$
G\frac{Mm}{r^{2}} = m\frac{v^{2}}{r}
\Rightarrow v = \sqrt{\frac{GM}{r}},
\qquad
T = 2\pi\sqrt{\frac{r^{3}}{GM}}
$$
$m$ se simplifie : tous les satellites à la même orbite ont la même vitesse. Le mouvement circulaire est **uniforme** (accélération centripète).

Géostationnaire : plan de l’équateur, même sens de rotation que la Terre, période d’un jour sidéral, $h \approx 35\,800$ km.
:::

:::formule Troisième loi de Kepler et libération
$$
T^{2} \propto r^{3}
\qquad\qquad
v_{\text{lib}} = \sqrt{\frac{2GM}{R}} = \sqrt{2gR} \approx 11{,}2 \ \text{km·s}^{-1}
$$
:::

## Méthode express

1. Repérer $M$ (l’astre) et $r$ = distance au **centre** ($R_T + h$).
2. Écrire attraction = force centripète, simplifier $m$.
3. Calculer $v = \sqrt{GM/r}$, puis $T = 2\pi r/v$.
4. Pour l’altitude, utiliser $g(h) = g_0 R_T^2/(R_T+h)^2$.
5. Vérifier l’ordre de grandeur : $v \sim 7{-}8$ km·s$^{-1}$ en orbite basse, $T \sim 24$ h pour un géostationnaire.
6. Interpréter : satellite fixe = géostationnaire ; satellite basse = observation/météo.

:::erreur Les erreurs qui coûtent des points
1. Prendre $r = h$ au lieu de $r = R_T + h$.
2. Oublier le carré de la distance dans la loi de Newton.
3. Croire que l’apesanteur signifie $g = 0$ : l’ISS subit $g \approx 8{,}7$ m·s$^{-2}$.
4. Calculer $T$ sans convertir en secondes.
5. Donner $v$ en km·s$^{-1}$ sans conversion depuis m·s$^{-1}$.
:::

## Vocabulaire

- **Attraction universelle** : force entre deux masses, en $1/r^2$.
- **Constante de Newton $G$** : $6{,}67 \times 10^{-11}$ N·m²·kg$^{-2}$.
- **Champ gravitationnel $\vec{g}$** : force par unité de masse, en N·kg$^{-1}$.
- **Pesanteur $g$** : intensité du champ en un lieu donné.
- **Orbite circulaire** : trajectoire de rayon constant autour d’un astre.
- **Satellite géostationnaire** : période d’un jour sidéral (≈ 24 h), dans le plan de l’équateur, fixe par rapport au sol.
- **Référentiel géocentrique** : centre de la Terre, axes dirigés vers des étoiles lointaines.
- **Vitesse de libération** : vitesse minimale pour s’échapper d’un astre.
- **Périhélie / aphélie** : point le plus proche / le plus éloigné du Soleil.
