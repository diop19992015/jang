---
titre: "L’outil métrique : angles orientés"
accroche: Mesures et mesure principale · Relation de Chasles
series: S2, S4, S5
ordre: 47
duree: 45
demo: false
statut: publie
objectifs:
  - Mesures et mesure principale
  - Relation de Chasles
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Angle orienté
Rotation amenant $\vec{u}$ sur $\vec{v}$ : $\theta > 0$ si **directe** (anti-horaire), $\theta < 0$ si **indirecte** (horaire). Deux angles décrivant la même rotation sont **équivalents**, c'est-à-dire décalés d'un multiple de $2\pi$.
:::

:::formule Mesure principale
$$
\forall \theta \in \mathbb{R}, \ \exists! \ \theta_0 \in\ ]-\pi\,;\,\pi] : \ \theta \equiv \theta_0 \ [2\pi]
$$

Méthode : ajouter ou retrancher des $2k\pi$ jusqu'à tomber dans l'intervalle.
:::

:::formule Conversions
$$
360° = 2\pi \qquad 180° = \pi \qquad 90° = \frac{\pi}{2} \qquad 1 \text{ rad} = \frac{180°}{\pi} \approx 57{,}3°
$$

Radians $\to$ degrés : $\times \dfrac{180}{\pi}$. Degrés $\to$ radians : $\times \dfrac{\pi}{180}$.
:::

:::formule Relation de Chasles
$$
\widehat{(\vec{u}\,;\,\vec{v})} + \widehat{(\vec{v}\,;\,\vec{w})} \equiv \widehat{(\vec{u}\,;\,\vec{w})} \ [2\pi]
$$

En points : $\widehat{(OA\,;\,OB)} + \widehat{(OB\,;\,OC)} \equiv \widehat{(OA\,;\,OC)} \ [2\pi]$.
:::

:::formule Propriétés du signe
$$
\widehat{(AB\,;\,AC)} = -\,\widehat{(AC\,;\,AB)} \qquad \widehat{(-\vec{u}\,;\,-\vec{v})} = \widehat{(\vec{u}\,;\,\vec{v})}
$$

Colinéaires de même sens : $\equiv 0 \ [2\pi]$ ; de sens contraire : $\equiv \pi \ [2\pi]$.
:::

## Méthode express

1. **Convertir** l'énoncé en radians (ou en degrés, selon la demande).
2. **Mesure principale** : retirer des $2k\pi$ pour atterrir dans $]-\pi\,;\,\pi]$ (ou $[0\,;2\pi[$).
3. **Chasles** : écrire la chaîne des angles consécutifs **avec le $[2\pi]$**.
4. **Isoler** l'angle demandé, puis revenir à la mesure principale.
5. **Sens** : vérifier l'ordre des vecteurs — inverser les vecteurs change le signe.
6. **Vérifier** : l'angle obtenu est-il dans l'intervalle ? la figure est-elle cohérente ?

:::erreur Les erreurs qui coûtent des points
1. Donner une mesure hors de l'intervalle comme « mesure principale ».
2. Écrire Chasles **sans** le $[2\pi]$ : les angles ne sont égaux qu'à un multiple de $2\pi$ près.
3. Confondre angle orienté (signé) et angle géométrique (positif, dans $[0\,;\pi]$).
4. Oublier la conversion degrés/radians.
5. Inverser les vecteurs sans changer le signe de l'angle.
:::

## Vocabulaire

- **Angle orienté** : mesure signée d'une rotation.
- **Sens direct** : anti-horaire (positif) ; **sens indirect** : horaire (négatif).
- **Équivalence modulo $2\pi$** : mêmes rotations, décalage d'un tour complet.
- **Mesure principale** : représentant unique dans $]-\pi\,;\,\pi]$ (ou $[0\,;2\pi[$).
- **Relation de Chasles** : somme des angles consécutifs = angle composé, modulo $2\pi$.
- **Radian** : mesure d'angle fondée sur l'arc de longueur égale au rayon.
- **Angle géométrique** : non orienté, toujours positif, mesuré dans $[0\,;\pi]$.
