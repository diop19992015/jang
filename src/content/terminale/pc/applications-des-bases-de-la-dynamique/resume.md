---
titre: P3. Applications des bases de la dynamique
accroche: Mouvement dans le champ de pesanteur · Particule dans un champ électrique uniforme · Mouvements sur un plan incliné ou circulaires
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 90
demo: false
statut: publie
objectifs:
  - Mouvement dans le champ de pesanteur
  - Particule dans un champ électrique uniforme
  - Mouvements sur un plan incliné ou circulaires
partie: Physique — Cinématique et dynamique
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Chute libre et tir vertical
$$
v = g\,t, \qquad h = \frac{1}{2}g\,t^2, \qquad
H_{\max} = \frac{v_0^{2}}{2g}, \qquad t_{\text{montée}} = \frac{v_0}{g}
$$
Au sommet : $v = 0$ mais $a = g$.
:::

:::formule Projectile
$$
x = v_0\cos\theta\cdot t, \qquad
y = v_0\sin\theta\cdot t - \frac{1}{2}g t^{2}
$$

$$
y = x\tan\theta - \frac{g x^{2}}{2v_0^{2}\cos^{2}\theta} \ \text{(parabole)}, \qquad
D = \frac{v_0^{2}\sin 2\theta}{g}
$$
:::

:::formule Particule dans un champ électrique
$$
\vec{F} = q\vec{E}, \qquad a = \frac{qE}{m}
$$

$E = U/d$ en V·m$^{-1}$, $q$ en C, $e = 1{,}60\times10^{-19}$ C, $m_e = 9{,}11\times10^{-31}$ kg.

Accélération par une tension $U$ : $\Delta E_c = |q|U$. Déviation entre les plaques : $y = \dfrac{eE}{2m_ev_0^2}x^2$.
:::

:::formule Mouvement circulaire uniforme
$$
\sum F_{\text{radial}} = m\frac{v^{2}}{r} = m\omega^{2}r, \qquad
v = \omega r, \qquad \omega = \frac{2\pi}{T}
$$

Limite d’adhérence dans un virage :
$$
v_{\max} = \sqrt{\mu g r}
$$
:::

## Méthode express

1. Repérer le **type de champ** : pesanteur ($g$) ou électrique ($a = qE/m$).
2. Décomposer le mouvement en deux axes indépendants (horizontal MRU / vertical MRUV).
3. Écrire l’équation horaire de chaque axe, puis éliminer $t$ pour la trajectoire.
4. En virage : identifier la **force centripète** (frottement, réaction, tension), puis $mv^2/r$.
5. Sur plan incliné : $N = mg\cos\alpha$, $f = \mu N$, projection le long du plan.
6. Vérifier les unités et l’ordre de grandeur du résultat.

:::erreur Les erreurs qui coûtent des points
1. Oublier la décomposition de $\vec{v}_0$ en $v_0\cos\theta$ et $v_0\sin\theta$.
2. Considérer que $a = 0$ au sommet du tir.
3. Utiliser $mv^2/r$ sans préciser que la force est dirigée **vers le centre**.
4. Écrire $F = qE$ avec $q$ en milli-coulombs : toujours en coulombs.
5. Confondre la force fictive « centrifuge » avec une vraie force dans le référentiel du sol.
:::

## Vocabulaire

- **Chute libre** : mouvement avec $a = g$, frottements négligés.
- **Projectile** : mobile lancé dans un champ uniforme, trajectoire parabolique.
- **Portée** : distance horizontale parcourue avant de revenir au niveau du lancer.
- **Champ électrique uniforme** : champ de même intensité et de même direction partout.
- **Force de Coulomb** $\vec{F} = q\vec{E}$ : force subie par une charge dans un champ.
- **Mouvement circulaire uniforme** : vitesse constante sur un cercle.
- **Force centripète** : force nette dirigée vers le centre, égale à $mv^2/r$.
- **Pulsation $\omega$** : angle parcouru par unité de temps, en rad·s$^{-1}$.
