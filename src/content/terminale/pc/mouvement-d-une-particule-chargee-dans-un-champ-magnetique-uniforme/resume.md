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
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad F = |q|vB\sin\theta
$$
Sens : trois doigts de la main droite (pouce = $q\vec{v}$, index = $\vec{B}$, majeur = $\vec{F}$).
$\vec{F} \perp \vec{v}$ : **aucun travail**, intensité de $\vec{v}$ constante. Nulle si $\vec{v} \parallel \vec{B}$ ou $v = 0$.
:::

:::formule Trajectoire circulaire ($\vec{v} \perp \vec{B}$)
$$
|q|vB = m\frac{v^{2}}{r}
\;\Rightarrow\;
\boxed{r = \frac{mv}{|q|B}}
$$

$$
\boxed{T = \frac{2\pi m}{|q|B}}, \qquad \omega = \frac{|q|B}{m}
$$

Mouvement **plan** (perpendiculaire à $\vec{B}$), **uniforme** ($a_t = 0$) et **circulaire** ($a_n$ constante).

$T$ **ne dépend ni de $v$ ni de $r$** → principe du cyclotron.
:::

:::formule Trajectoire hélicoïdale ($\vec{v}$ quelconque)
$$
v_{\parallel} = v\cos\theta \ (\text{constante}), \qquad
v_{\perp} = v\sin\theta, \qquad
r = \frac{m v_{\perp}}{|q|B}
$$

Pas de l’hélice : $p = v_{\parallel} \times T$.
:::

:::formule Applications
- Spectrographe : ions accélérés sous la tension $U$, $R = \dfrac{1}{B}\sqrt{\dfrac{2mU}{|q|}}$, donc $R_1/R_2 = \sqrt{m_1/m_2}$.
- Filtre de vitesse : $v = E/B$.
- Cyclotron : période indépendante de la vitesse.
:::

## Méthode express

1. Vérifier que $\vec{v} \not\parallel \vec{B}$ (sinon $F = 0$).
2. Déterminer le **sens** de $\vec{F}$ : trois doigts de la main droite avec $q\vec{v}$ (sens inverse de $\vec{v}$ si $q < 0$).
3. Écrire le théorème du centre d’inertie en base de Frenet : $|q|vB = mv^2/r$.
4. Calculer $r = mv/(|q|B)$ et $T = 2\pi m/(|q|B)$ avec les unités (kg, m·s$^{-1}$, C, T).
5. Interpréter : $r$ petit → déflexion forte ; $T$ constant → tous les tours ont la même durée.
6. Si $\vec{v}$ incliné : décomposer en $v_{\parallel}$ et $v_{\perp}$, décrire l’hélice.

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de la charge pour le sens de la déviation.
2. Écrire $r = mv/(|q|B)$ avec $v$ composante totale alors qu’il faut $v_{\perp}$.
3. Croire que la force magnétique ralentit la particule.
4. Confondre période $T$ (s) et temps de parcours d’une zone de champ.
5. Donner $r$ en cm sans conversion.
:::

## Vocabulaire

- **Force de Lorentz** : force $\vec{F} = q\vec{v} \wedge \vec{B}$ sur une charge en mouvement.
- **Trajectoire circulaire** : cercle dans un plan perpendiculaire à $\vec{B}$.
- **Rayon cyclotron** $r = mv/(|q|B)$.
- **Période cyclotron** $T = 2\pi m/(|q|B)$ : indépendante de l’énergie.
- **Hélice** : superposition d’un MRU le long de $\vec{B}$ et d’un mouvement circulaire.
- **Pas de l’hélice** : avance par tour, $p = v_{\parallel}T$.
- **Déflexion** : déviation d’un faisceau de charges par un champ.
- **Spectrographe de masse** : appareil séparant les isotopes par leurs rayons.
- **Filtre de vitesse** : champs $\vec{E}$ et $\vec{B}$ croisés ne laissant passer que $v = E/B$.
