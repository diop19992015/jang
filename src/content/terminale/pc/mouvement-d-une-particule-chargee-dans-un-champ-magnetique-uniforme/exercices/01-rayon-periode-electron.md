---
titre: Électron dans un champ magnétique : rayon et période
difficulte: 1
type: entrainement
indices:
  - Vérifie d’abord que la vitesse est perpendiculaire au champ.
  - Écris l’égalité $qvB = mv^2/r$ avant d’isoler $r$.
  - Convertis le rayon en millimètres et la période en nanosecondes.
---

## Énoncé

On donne : $e = 1{,}60 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg.

Un faisceau d’électrons de vitesse $v = 2{,}0 \times 10^{7}$ m·s$^{-1}$ traverse perpendiculairement un champ magnétique uniforme $B = 5{,}0 \times 10^{-3}$ T.

1. Vérifier que la force magnétique est perpendiculaire à la vitesse et donner le sens de la force.
2. Calculer le rayon de la trajectoire circulaire des électrons.
3. Calculer la période de révolution.
4. Calculer la fréquence de révolution, en MHz.
5. Que devient le rayon si la vitesse est divisée par 2 ?

## Solution

**1. Sens de la force.**

Le champ étant perpendiculaire à la vitesse ($\theta = 90°$), la force $\vec{F} = q\vec{v} \wedge \vec{B}$ est perpendiculaire au plan formé par $\vec{v}$ et $\vec{B}$, donc perpendiculaire à $\vec{v}$ : elle ne fournit aucun travail. Son intensité vaut $F = evB$. Le sens s’obtient par la règle des trois doigts de la main droite appliquée à $q\vec{v}$ : l’électron étant **négatif**, $q\vec{v}$ est de sens opposé à $\vec{v}$, et la force est opposée à celle que subirait un proton de même vitesse. Dans tous les cas, elle est dirigée vers le centre du cercle décrit par le faisceau.

**2. Rayon de la trajectoire.**

La force magnétique assure la force centripète :
$$
e\,v\,B = m_e\,\frac{v^{2}}{r} \Rightarrow r = \frac{m_e v}{e B}
$$
$$
r = \frac{9{,}11 \times 10^{-31} \times 2{,}0 \times 10^{7}}{1{,}60 \times 10^{-19} \times 5{,}0 \times 10^{-3}}
= \frac{1{,}82 \times 10^{-23}}{8{,}0 \times 10^{-22}}
$$
$$
r = 2{,}3 \times 10^{-2} \ \text{m} = 2{,}3 \ \text{cm}.
$$

**3. Période de révolution.**

$$
T = \frac{2\pi r}{v} = \frac{2\pi \times 2{,}3 \times 10^{-2}}{2{,}0 \times 10^{7}} = 7{,}1 \times 10^{-9} \ \text{s} = 7{,}1 \ \text{ns}.
$$

On peut aussi utiliser la formule directe $T = 2\pi m_e/(eB)$, qui donne le même résultat et montre que $T$ est indépendant de $v$.

**4. Fréquence de révolution.**

$$
f = \frac{1}{T} = \frac{1}{7{,}1 \times 10^{-9}} = 1{,}4 \times 10^{8} \ \text{Hz} \approx 140 \ \text{MHz}.
$$

**5. Vitesse divisée par 2.**

$$
r' = \frac{m_e (v/2)}{eB} = \frac{r}{2} = \frac{2{,}3}{2} = 1{,}2 \ \text{cm}.
$$

Le rayon est divisé par 2. En revanche, la période ne change pas ($T = 2\pi m_e/eB$) : c’est la propriété fondamentale du mouvement cyclotron.

:::remarque Contrôle
Un rayon de 2,3 cm et une fréquence de 140 MHz sont des valeurs typiques des petits dispositifs de déflexion : les résultats sont cohérents.
:::
