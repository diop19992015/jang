---
titre: Angles orientés
accroche: Mesures et mesure principale · Relation de Chasles
series: S1, S3, STIDD
ordre: 23
duree: 45
demo: false
objectifs:
  - Mesures et mesure principale
  - Relation de Chasles
---

## L’essentiel du chapitre

:::formule Angle orienté
Rotation mesurant le passage de $\vec{u}$ à $\vec{v}$ : $> 0$ si **directe** (anti-horaire), $< 0$ si **indirecte**. Deux angles équivalents diffèrent d'un multiple de $2\pi$.
:::

:::formule Mesure principale
$$
\forall \theta \in \mathbb{R}, \ \exists! \ \theta_0 \in\ ]-\pi\,;\pi] : \ \theta = \theta_0 + 2k\pi
$$

Trouver $\theta_0$ : ajouter ou retrancher des multiples de $2\pi$ jusqu'à tomber dans l'intervalle.
:::

:::formule Conversions
$$
360° = 2\pi \qquad 180° = \pi \qquad 90° = \frac{\pi}{2} \qquad 1 \text{ rad} = \frac{180°}{\pi} \approx 57{,}3°
$$
:::

:::formule Relation de Chasles
$$
\boxed{\widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \widehat{(OA\,;OC)} \ [2\pi]}
$$

Et : $\widehat{(AB\,;AC)} = -\,\widehat{(AC\,;AB)}$.
:::

## Méthode express

1. **Convertir** : degrés $\to$ radians (× $\pi/180$) si l'énoncé est en radians.
2. **Mesure principale** : retirer des $2k\pi$ pour atterrir dans $]-\pi\,;\pi]$ (ou $[0\,;2\pi[$ selon la consigne).
3. **Chasles** : écrire la somme des angles consécutifs, **avec le modulo $2\pi$**.
4. **Isoler** l'angle demandé, puis revenir à la mesure principale.
5. **Sens** : vérifier l'ordre des vecteurs (inverser = changer de signe).
6. Toujours **vérifier** : l'angle obtenu est-il dans l'intervalle ? la rotation est-elle cohérente ?

:::erreur Les erreurs qui coûtent des points
1. Donner une mesure hors de l'intervalle comme « mesure principale ».
2. Écrire Chasles **sans** le $[2\pi]$ (les angles ne sont pas égaux, seulement équivalents).
3. Confondre angle orienté (signé) et angle géométrique ($\in [0\,;\pi]$).
4. Oublier la conversion degrés/radians.
5. Inverser les vecteurs sans changer le signe.
:::

## Vocabulaire

- **Angle orienté** : mesure signée d'une rotation.
- **Sens direct** : anti-horaire (positif) ; **indirect** : horaire (négatif).
- **Équivalence modulo $2\pi$** : mêmes rotations, décalage d'un tour.
- **Mesure principale** : représentant dans $]-\pi\,;\pi]$ (ou $[0\,;2\pi[$).
- **Relation de Chasles** : somme des angles consécutifs = angle composé (modulo $2\pi$).
- **Radian** : mesure d'angle fondée sur l'arc de longueur égale au rayon.
- **Angle géométrique** : non orienté, mesuré dans $[0\,;\pi]$.
