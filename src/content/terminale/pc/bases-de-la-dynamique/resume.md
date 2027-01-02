---
titre: P2. Bases de la dynamique
accroche: Référentiel galiléen · Lois de Newton · Théorème du centre d’inertie
series: S1, S2, S3, S4, S5, STIDD
ordre: 12
duree: 50
demo: false
statut: publie
objectifs:
  - Référentiel galiléen
  - Lois de Newton
  - Théorème du centre d’inertie
partie: Physique — Cinématique et dynamique
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Loi fondamentale de la dynamique
$$
\sum \vec{F} = m\,\vec{a}
$$
Valable dans un **référentiel galiléen** seulement (terrestre, géocentrique, héliocentrique selon le cas). Unités : N = kg·m·s$^{-2}$.
:::

:::formule Les trois principes de Newton
1. **Inertie** : sans force, le mobile reste au repos ou en MRU.
2. $\sum \vec{F} = m\,\vec{a}$ (deuxième principe).
3. **Actions réciproques** : $\vec{F}_{A \to B} = -\vec{F}_{B \to A}$ (même droite d’action, même intensité, sens opposés), sur deux corps différents.
:::

:::formule Poids et frottements
$$
\vec{P} = m\,\vec{g}, \qquad g = 9{,}81 \ \text{m·s}^{-2}
\qquad\qquad
f = \mu\,N \ (\mu \ \text{sans unité})
$$
:::

:::formule Théorème du centre d’inertie
$$
\sum \vec{F}_{\text{ext}} = M\,\vec{a}_G
$$
Les forces internes du système ne figurent pas dans la somme.
:::

## Méthode express

1. Choisir le **référentiel** (galiléen) et le **système** étudié.
2. Tracer le tableau des forces : $\vec{P}$ toujours, $\vec{T}$ le long de la corde, $\vec{R}$ perpendiculaire au support, $\vec{f}$ opposée au mouvement.
3. Choisir les axes : un axe **le long de la corde** ou **le long du plan incliné**.
4. Projeter : $\sum F_x = m a_x$, $\sum F_y = m a_y$.
5. Résoudre le système, vérifier les unités et interpréter le signe.
6. Si deux blocs sont reliés par une corde : écrire le théorème pour chacun, additionner pour obtenir $a$ (la tension s’élimine), puis revenir à un bloc pour $T$.

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\sum \vec{F} = m\vec{a}$ dans un référentiel en rotation.
2. Faire se compenser deux forces réciproques dans un même bilan (elles s’appliquent à deux corps).
3. Oublier le poids $\vec{P}$ ou la composante $-mg\sin\alpha$ sur un plan incliné.
4. Écrire $f = mg$ : c’est $f = \mu N$, et $N$ n’est égal à $mg$ que sur un plan horizontal sans autre force verticale.
5. Oublier les unités ou utiliser $g = 9{,}81$ alors que le sujet impose $g = 10$.
6. Se tromper de sens pour le frottement : il est toujours opposé au mouvement.
:::

## Vocabulaire

- **Référentiel galiléen** : référentiel où la loi d’inertie est vérifiée.
- **Système** : ensemble de points matériels étudiés ensemble.
- **Force extérieure** : force venue de l’extérieur du système.
- **Force interne** : action mutuelle entre éléments du système (annulée dans la somme).
- **Réaction $\vec{R}$** : force d’un support sur un corps, perpendiculaire au support.
- **Tension $\vec{T}$** : force d’une corde idéale, le long de la corde.
- **Coefficient de frottement $\mu$** : rapport $f/N$, sans unité.
- **Centre d’inertie $G$** : point dont le mouvement est donné par $\sum \vec{F}_{\text{ext}} = M\vec{a}_G$.
