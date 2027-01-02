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

:::remarque Objectif du chapitre
La loi de la gravitation universelle explique à la fois la chute des corps et le mouvement des planètes et des satellites. On étudie la loi de Newton, le champ de gravitation et sa variation avec l’altitude, puis le mouvement circulaire des satellites ($G Mm/r^2 = mv^2/r$), la troisième loi de Kepler et le satellite géostationnaire, utilisé pour les télécommunications et la météorologie.
:::

## La loi de la gravitation universelle

:::formule Loi de Newton (attraction gravitationnelle)
Deux points matériels de masses $m_1$ et $m_2$ séparés d’une distance $r$ s’exercent l’un sur l’autre des forces d’attraction opposées, dirigées le long de la droite qui les relie :

$$
\vec{F}_{1 \to 2} = -G\,\frac{m_1\,m_2}{r^{2}}\,\vec{u}_{12} = -\vec{F}_{2 \to 1}, \qquad F = G\,\frac{m_1\,m_2}{r^{2}}
$$

où $\vec{u}_{12}$ est le vecteur unitaire dirigé de 1 vers 2. La loi s’applique aussi aux corps à **répartition sphérique de masse** (planètes, étoiles), en prenant $r$ égale à la distance entre leurs centres.

| Grandeur | Unité SI |
| --- | --- |
| $F$ | newton (N) |
| $m_1, m_2$ | kilogramme (kg) |
| $r$ | mètre (m) |
| $G = 6{,}67 \times 10^{-11}$ | $\text{N} \cdot \text{m}^2 \cdot \text{kg}^{-2}$ |
:::

:::definition Les trois propriétés de l’attraction
1. **Universelle** : elle s’applique à toute masse, partout dans l’univers.
2. **Attractive** : elle est toujours dirigée vers l’autre corps (jamais répulsive).
3. **En $1/r^2$** : si la distance double, la force est divisée par 4 (loi en carré inverse).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le carré de la distance : $F \propto 1/r^{2}$, pas $1/r$.
2. Utiliser $r$ comme distance **entre les surfaces** : c’est la distance entre les **centres** des corps.
3. Donner $G$ sans son unité $\text{N} \cdot \text{m}^2 \cdot \text{kg}^{-2}$.
4. Oublier que $G$ est minuscule ($10^{-11}$) : l’attraction gravitationnelle n’est sensible que pour des masses très grandes (planètes, étoiles).
:::

:::exemple Deux blocs sur une table
Deux blocs de 10 kg séparés de 1 m :
$$
F = 6{,}67 \times 10^{-11} \times \frac{10 \times 10}{1^{2}} = 6{,}67 \times 10^{-9} \ \text{N}.
$$
Force microscopique, négligeable devant le poids ($\approx 98$ N) : c’est pourquoi on l’ignore en mécanique terrestre et on ne la garde qu’en astronomie.
:::

## Champ de gravitation

:::formule Champ gravitationnel
Le champ gravitationnel $\vec{g}$ en un point est la force gravitationnelle subie par une unité de masse placée en ce point. Créé par un astre de masse $M$ à répartition sphérique, il est **dirigé vers le centre de l’astre** (centripète) :

$$
\vec{g} = \frac{\vec{F}}{m} = -G\,\frac{M}{r^{2}}\,\vec{u}, \qquad
\|\vec{g}\| = G\,\frac{M}{r^{2}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $\vec{g}$ | N·kg$^{-1}$ = m·s$^{-2}$ |
| $M$ (masse du corps créateur) | kg |
| $r$ (distance au centre) | m |
:::

:::formule Variation de la pesanteur avec l’altitude
À la surface de la Terre ($R_T = 6{,}37 \times 10^{6}$ m, $M_T = 5{,}97 \times 10^{24}$ kg) :
$$
g_0 = \frac{G M_T}{R_T^{2}} = 9{,}81 \ \text{m·s}^{-2}
$$

À l’altitude $h$ :
$$
g(h) = \frac{G M_T}{(R_T+h)^{2}} = g_0\,\frac{R_T^{2}}{(R_T+h)^{2}}
$$

**La pesanteur diminue avec l’altitude.** On assimile souvent le champ de pesanteur au champ de gravitation ; il dépend aussi légèrement de la latitude (rotation et aplatissement de la Terre) et de la nature du sous-sol. La relation $g_0 R_T^2 = GM_T$ permet d’écrire $g(h)$ sans connaître $G$ ni $M_T$.
:::

:::exemple Sur l’ISS
Pour la Station spatiale internationale, $h = 400$ km $= 4 \times 10^{5}$ m :
$$
g = 9{,}81 \times \frac{(6{,}37 \times 10^{6})^{2}}{(6{,}77 \times 10^{6})^{2}} = 9{,}81 \times 0{,}886 = 8{,}7 \ \text{m·s}^{-2}.
$$

La pesanteur n’a chuté que de 11 % : les astronautes sont en **apesanteur apparente** non pas parce que $g$ est nul, mais parce qu’ils tombent en même temps que le vaisseau (chute libre continue).
:::

:::remarque Masse et poids
La **masse** $m$ est une propriété intrinsèque (invariable) ; le **poids** $P = mg$ dépend de l’endroit où l’on se trouve. Sur Mars, $g \approx 3{,}7$ m·s$^{-2}$ : on pèse environ 2,6 fois moins, mais on a la même masse.
:::

## Satellites et planètes

:::formule Condition d’orbite circulaire
On étudie le satellite dans le **référentiel géocentrique** (centre de la Terre, axes dirigés vers trois étoiles lointaines), supposé galiléen. Un satellite de masse $m$ en orbite circulaire de rayon $r$ autour d’un astre de masse $M$ n’est soumis qu’à l’attraction de l’astre. Le théorème du centre d’inertie donne $\vec{a} = \vec{g}$ : l’accélération est **centripète**, sa composante tangentielle $dv/dt$ est nulle, donc le **mouvement est uniforme**, et sa composante normale vaut $v^2/r$ :

$$
G\,\frac{M m}{r^{2}} = m\,\frac{v^{2}}{r}
$$

$$
\boxed{v = \sqrt{\frac{GM}{r}}}
$$

$$
T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^{3}}{GM}}
$$

Remarque importante : la masse du satellite $m$ **se simplifie** : toutes les masses ont la même vitesse à la même altitude.
:::

:::formule Troisième loi de Kepler
$$
T^{2} = \frac{4\pi^{2}}{GM}\,r^{3} \qquad \text{soit} \qquad T^{2} \propto r^{3}
$$

Plus le satellite est éloigné, plus sa période est longue. Pour la Terre ($GM_T = 3{,}98 \times 10^{14}$ m³·s$^{-2}$), avec $r$ exprimé en millions de mètres :
$$
T \approx 315\,\sqrt{r^{3}} \ \text{secondes}
$$
Exemple : $r = 6{,}87$ (orbite à 500 km) donne $T \approx 315 \times 18{,}0 \approx 5\,670$ s, soit environ 95 min.
:::

:::methode Résoudre un problème de satellite
1. Identifier $M$ (l’astre) et $r$ (**distance au centre**, donc $R_T + h$).
2. Écrire l’égalité attraction = centripète : $GMm/r^2 = mv^2/r$.
3. Simplifier $m$, calculer $v = \sqrt{GM/r}$.
4. En déduire $T = 2\pi r/v$ ; vérifier l’ordre de grandeur ($T$ en heures).
5. Si l’on demande l’énergie ou la vitesse de libération, utiliser les formules complémentaires ci-dessous.
:::

:::exemple Satellite géostationnaire
Pour que le satellite reste fixe au-dessus d’un même point de la Terre, il doit tourner dans le **plan de l’équateur**, dans le **même sens** que la Terre, avec une période égale à la période de rotation de la Terre (un jour sidéral, 23 h 56 min ≈ 86 164 s ; on prend souvent 24 h $= 86\,400$ s, ce qui change très peu le résultat). D’après la troisième loi :
$$
r^{3} = \frac{GM\,T^{2}}{4\pi^{2}} = \frac{3{,}98 \times 10^{14} \times (8{,}64 \times 10^{4})^{2}}{39{,}5} = 7{,}5 \times 10^{22} \ \text{m}^{3}
$$
$$
r = 4{,}2 \times 10^{7} \ \text{m} = 42\,200 \ \text{km}, \qquad h = r - R_T \approx 35\,800 \ \text{km}.
$$

À cette altitude, la vitesse n’est que $v = \dfrac{2\pi r}{T} = 3{,}07$ km·s$^{-1}$ : c’est l’orbite des satellites de **télécommunication** et de **diffusion**, très utilisés pour relier des régions éloignées.
:::

:::formule Vitesse de libération (échappement)
Pour quitter définitivement l’attraction d’un astre :
$$
v_{\text{lib}} = \sqrt{\frac{2GM}{R}} = \sqrt{2 g R}
$$

Pour la Terre : $v_{\text{lib}} \approx 11{,}2$ km·s$^{-1}$.
:::

:::piege « Les astronautes ne sont pas soumis à la gravité »
Faux : sur l’ISS, $g$ vaut encore $8{,}7$ m·s$^{-2}$. Les astronautes sont en **chute libre** avec le vaisseau : c’est l’absence de réaction d’appui (apesanteur apparente) qui donne l’impression de flotter, pas la disparition du champ.
:::

## Les lois de Kepler (rappel)

:::formule Les trois lois
1. **Trajectoires** : les planètes décrivent des **ellipses** dont le Soleil occupe un foyer.
2. **Aires** : le segment Soleil-planète balaie des **aires égales en des durées égales** (la planète va plus vite au périhélie qu’à l’aphélie).
3. **Périodes** : $T^{2} \propto a^{3}$, où $a$ est le demi-grand axe de l’ellipse (cas particulier de l’orbite circulaire : $a = r$).
:::

:::remarque Satellite d’observation de la Terre
Un satellite en orbite basse ($h \approx 500$ km) a une période d’environ 95 minutes et une vitesse d’environ 7,6 km·s$^{-1}$ : il fait environ 15 tours de la Terre par jour. Comme la Terre tourne sous son orbite, il ne survole pas à chaque tour la même région : il balaie peu à peu tout le globe, ce qui est utile pour l’imagerie agricole, la météorologie et le suivi des inondations.
:::

## Ce qu’il faut retenir

- Loi universelle : $F = G\dfrac{m_1 m_2}{r^{2}}$, avec $G = 6{,}67 \times 10^{-11}$ N·m²·kg$^{-2}$ ; attractive et en carré inverse de la distance.
- Champ : $g = \dfrac{GM}{r^{2}}$ ; à la surface de la Terre, $g_0 = 9{,}81$ m·s$^{-2}$ ; $g$ diminue avec l’altitude.
- Satellite (référentiel géocentrique) : mouvement circulaire **uniforme** ; $G\dfrac{Mm}{r^{2}} = m\dfrac{v^{2}}{r} \Rightarrow v = \sqrt{\dfrac{GM}{r}}$, $T = 2\pi\sqrt{\dfrac{r^{3}}{GM}}$.
- Troisième loi de Kepler : $T^{2} \propto r^{3}$ ; masse du satellite simplifiée.
- Géostationnaire : plan équatorial, même sens que la Terre, $T$ = un jour sidéral (≈ 24 h), $r \approx 42\,200$ km, $h \approx 35\,800$ km.
- Vitesse de libération terrestre : $v_{\text{lib}} = \sqrt{2gR_T} \approx 11{,}2$ km·s$^{-1}$.
