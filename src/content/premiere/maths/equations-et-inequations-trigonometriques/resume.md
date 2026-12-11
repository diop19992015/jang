---
titre: Équations et inéquations trigonométriques
accroche: cos x = cos a, sin x = sin a, tan x = tan a · Solutions sur le cercle trigonométrique
series: S1, S3, STIDD
ordre: 25
duree: 45
demo: false
objectifs:
  - cos x = cos a, sin x = sin a, tan x = tan a
  - Solutions sur le cercle trigonométrique
---

## L’essentiel du chapitre

:::formule Les trois équations fondamentales
$$
\cos x = \cos a \iff x = \pm a + 2k\pi
$$
$$
\sin x = \sin a \iff x = a + 2k\pi \ \text{ ou } \ x = \pi - a + 2k\pi
$$
$$
\tan x = \tan a \iff x = a + k\pi
$$

avec $k \in \mathbb{Z}$.
:::

:::formule Périodes et bornes
- Période du cosinus et du sinus : $2\pi$ ; période de la tangente : $\pi$ (non définie en $\dfrac{\pi}{2} + k\pi$).
- $-1 \leq \cos x \leq 1$ et $-1 \leq \sin x \leq 1$ : si $|\alpha| > 1$, les équations $\cos x = \alpha$ et $\sin x = \alpha$ n’ont **aucune solution**.
:::

:::formule Valeurs remarquables essentielles
| $a$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- |
| $\cos a$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin a$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |
| $\tan a$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | non définie | $0$ |
:::

:::formule Formules de réduction utiles
$\cos(-x) = \cos x$, $\sin(-x) = -\sin x$, $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$, $\tan(\pi + x) = \tan x$.
:::

## Méthode express

1. **Simplifier** : isoler $\cos x$, $\sin x$ ou $\tan x$ (réduction, factorisation, substitution $X = 2x - \dfrac{\pi}{3}$…).
2. **Écrire la solution générale** : $\pm a + 2k\pi$, $a + 2k\pi$ et $\pi - a + 2k\pi$, ou $a + k\pi$ — avec $k \in \mathbb{Z}$.
3. **Intervalles imposés** : tester $k = -1, 0, 1, 2\ldots$ et ne garder que les valeurs dans l’intervalle ; l’ensemble final s’écrit dans les **accolades**.
4. **Inéquations** : isoler, lire l’arc sur le cercle trigonométrique, généraliser par la période, intersecter avec l’intervalle.
5. **Contrôle** : remplacer une ou deux solutions dans l’équation de départ.

:::erreur Les erreurs qui coûtent des points
1. Oublier $k \in \mathbb{Z}$, ou donner une seule famille pour $\sin x = \sin a$.
2. Période $\pi$ pour le cosinus, ou $2\pi$ pour la tangente.
3. Conclure « aucune solution » à tort quand la valeur est dans $[-1\,;\,1]$, ou oublier que $\sin x = 2$ est impossible.
4. Bornes exclues/incluses oubliées dans les inéquations : $<$ donne des bornes ouvertes, $\leq$ les ferme.
5. Résoudre sur $[0\,;\,2\pi[$ mais écrire la réponse sans préciser l’intervalle (ou l’inverse).
:::

## Vocabulaire

- **Solution générale** : tous les solutions écrites avec $k \in \mathbb{Z}$.
- **Période** : pas auquel les solutions se répètent ($2\pi$ ou $\pi$).
- **Famille de solutions** : l’ensemble $\{a + 2k\pi\}$ ou $\{\pm a + 2k\pi\}$.
- **Cercle trigonométrique** : cercle de rayon $1$ où $\cos x$ est l’abscisse et $\sin x$ l’ordonnée du point angulaire.
- **Valeurs remarquables** : valeurs de cosinus, sinus et tangente en $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$.
- **Réduction** : technique pour ramener un angle dans un intervalle standard.
