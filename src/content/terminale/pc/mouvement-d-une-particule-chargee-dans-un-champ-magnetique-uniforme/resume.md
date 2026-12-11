---
titre: P6. Mouvement d’une particule chargée dans un champ magnétique uniforme
accroche: Force de Lorentz · Rayon et période de la trajectoire · Déflexion magnétique
series: S1, S2, S3, S4, S5, STIDD
ordre: 16
duree: 60
demo: false
statut: publie
objectifs:
  - Force de Lorentz
  - Rayon et période de la trajectoire
  - Déflexion magnétique
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Force de Lorentz
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad F = qvB\sin\theta
$$
$\vec{F} \perp \vec{v}$ : **aucun travail**, intensité de $\vec{v}$ constante. Nulle si $\vec{v} \parallel \vec{B}$ ou $v = 0$.
:::

:::formule Trajectoire circulaire ($\vec{v} \perp \vec{B}$)
$$
qvB = m\frac{v^{2}}{r}
\;\Rightarrow\;
\boxed{r = \frac{mv}{qB}}
$$

$$
\boxed{T = \frac{2\pi m}{qB}}, \qquad \omega = \frac{qB}{m}
$$

$T$ **ne dépend ni de $v$ ni de $r$** → principe du cyclotron.
:::

:::formule Trajectoire hélicoïdale ($\vec{v}$ quelconque)
$$
v_{\parallel} = v\cos\theta \ (\text{constante}), \qquad
v_{\perp} = v\sin\theta, \qquad
r = \frac{m v_{\perp}}{qB}
$$

Pas de l’hélice : $p = v_{\parallel} \times T$.
:::

## Méthode express

1. Vérifier que $\vec{v} \not\parallel \vec{B}$ (sinon $F = 0$).
2. Déterminer le **sens** de $\vec{F}$ : main gauche, puis inverse si $q < 0$.
3. Écrire force magnétique = force centripète : $qvB = mv^2/r$.
4. Calculer $r = mv/qB$ et $T = 2\pi m/qB$ avec les unités (kg, m·s$^{-1}$, C, T).
5. Interpréter : $r$ petit → déflexion forte ; $T$ constant → tous les tours ont la même durée.
6. Si $\vec{v}$ incliné : décomposer en $v_{\parallel}$ et $v_{\perp}$, décrire l’hélice.

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de la charge pour le sens de la déviation.
2. Écrire $r = mv/qB$ avec $v$ composante totale alors qu’il faut $v_{\perp}$.
3. Croire que la force magnétique ralentit la particule.
4. Confondre période $T$ (s) et temps de parcours d’une zone de champ.
5. Donner $r$ en cm sans conversion.
:::

## Vocabulaire

- **Force de Lorentz** : force $\vec{F} = q\vec{v} \wedge \vec{B}$ sur une charge en mouvement.
- **Trajectoire circulaire** : cercle dans un plan perpendiculaire à $\vec{B}$.
- **Rayon cyclotron** $r = mv/qB$.
- **Période cyclotron** $T = 2\pi m/qB$ : indépendante de l’énergie.
- **Hélice** : superposition d’un MRU le long de $\vec{B}$ et d’un mouvement circulaire.
- **Pas de l’hélice** : avance par tour, $p = v_{\parallel}T$.
- **Déflexion** : déviation d’un faisceau de charges par un champ.
- **Spectromètre de masse** : appareil séparant les isotopes par leurs rayons.
