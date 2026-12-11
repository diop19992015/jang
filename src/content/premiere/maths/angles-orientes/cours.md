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

:::remarque À quoi ça sert au BAC ?
Les angles orientés sont le socle de la trigonométrie du BAC : ils permettent de définir les fonctions trigonométriques de tout angle, de résoudre les équations trigonométriques et d'exploiter la relation de Chasles dans les questions de géométrie (angles inscrits, rotations). Une question de mesure d'angle ou de mesure principale apparaît régulièrement pour 1 à 3 points, souvent en amont d'une résolution d'équation.

:::

## Angle orienté

:::definition Angle orienté dans le plan
Soient $O$ un point du plan et $(\vec{u}, \vec{v})$ deux vecteurs non nuls. Un **angle orienté** $\theta$ de référence $\overrightarrow{Ox}$ mesure la **rotation** qui amène $\vec{u}$ sur $\vec{v}$ :

- $\theta > 0$ : rotation **directe** (sens trigonométrique, anti-horaire) ;
- $\theta < 0$ : rotation **indirecte** (horaire).

Deux angles orientés qui définissent la même rotation sont **équivalents** : ils diffèrent d'un multiple de $2\pi$.
:::

:::formule Mesure principale
Pour tout réel $\theta$, il existe un **unique** $\theta_0 \in \ ]-\pi\,;\pi]$ tel que
$$
\theta \equiv \theta_0 \ [2\pi] \qquad (\text{c'est la mesure principale de } \theta).
$$

Autres conventions possibles au programme : $\theta_0 \in [0\,;2\pi[$ (à préciser dans la réponse).
:::

:::methode Trouver la mesure principale
1. Écrire $\theta = \theta_0 + 2k\pi$ avec $\theta_0$ l'angle « de référence » entre $-\pi$ et $\pi$ ;
2. retrancher (ou ajouter) des multiples de $2\pi$ jusqu'à tomber dans l'intervalle demandé ;
3. vérifier la fin : $\theta_0 \in\ ]-\pi\,;\pi]$ ?

*Exemple :* $\theta = \dfrac{7\pi}{3}$ : $\dfrac{7\pi}{3} - 2\pi = \dfrac{7\pi}{3} - \dfrac{6\pi}{3} = \dfrac{\pi}{3}$, qui appartient à $]-\pi\,;\pi]$ : mesure principale $= \dfrac{\pi}{3}$.

*Exemple 2 :* $\theta = -\dfrac{5\pi}{4}$ : $-\dfrac{5\pi}{4} + 2\pi = \dfrac{3\pi}{4} \in\ ]-\pi\,;\pi]$ : mesure principale $= \dfrac{3\pi}{4}$.
:::

:::remarque Conversions utiles
- $360° = 2\pi$ rad ; $180° = \pi$ rad ; $90° = \dfrac{\pi}{2}$ rad ;
- $1 \text{ rad} = \dfrac{180°}{\pi} \approx 57{,}3°$ ;
- degrés $\to$ radians : multiplier par $\dfrac{\pi}{180}$.
:::

:::erreur Erreurs classiques
1. Oublier de revenir dans l'intervalle $]-\pi\,;\pi]$ (donner $\dfrac{7\pi}{3}$ comme mesure principale).
2. Confondre sens direct ($+$) et sens indirect ($-$) : en géométrie, vérifier le sens de rotation.
3. Écrire un angle en degrés là où le sujet demande des radians (ou inversement).
:::

## Relation de Chasles

:::formule Relation de Chasles
Pour trois points $O$, $A$, $B$ (angle orienté $\widehat{(OA\,;OB)}$) et tout réel $k$ :
$$
\widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \widehat{(OA\,;OC)} \ [2\pi]
$$

Autrement dit : la somme des mesures **modulo $2\pi$** est égale à la mesure de l'angle composé.
:::

:::methode Utiliser Chasles au BAC
1. **Nommer** les angles orientés de l'énoncé (sens donné !) ;
2. écrire Chasles en **précisant le modulo $2\pi$** (les angles ne sont égaux qu'à un multiple de $2\pi$ près) ;
3. isoler l'inconnue et revenir à la **mesure principale** si demandé ;
4. vérifier le **sens** : $\widehat{(AB\,;AC)}$ et $\widehat{(AC\,;AB)}$ sont opposés.
:::

:::exemple Exemple type
Soient $O$, $A$, $B$, $C$ quatre points tels que $\widehat{(OA\,;OB)} = \dfrac{\pi}{3}$ et $\widehat{(OB\,;OC)} = \dfrac{\pi}{4}$. Alors
$$
\widehat{(OA\,;OC)} = \frac{\pi}{3} + \frac{\pi}{4} = \frac{7\pi}{12} \ [2\pi].
$$
:::

:::piege Attention aux signes
$\widehat{(AB\,;AC)} = -\,\widehat{(AC\,;AB)}$ : inverser les vecteurs change le signe de l'angle. Toujours vérifier l'ordre des points dans la question.

Un angle géométrique non orienté est **positif** et mesuré dans $[0\,;\pi]$ : un angle orienté peut être négatif.
:::

## Ce qu'il faut retenir

- Angle orienté : rotation ; positif si directe, négatif si indirecte ; équivalence modulo $2\pi$.
- Mesure principale : l'unique angle de $]-\pi\,;\pi]$ (ou $[0\,;2\pi[$) équivalent — toujours revenir dedans.
- Conversions : $180° = \pi$ rad ; multiplier par $\dfrac{\pi}{180}$ pour passer en radians.
- Chasles : $\widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \widehat{(OA\,;OC)} \ [2\pi]$.
- Sens : $\widehat{(AB\,;AC)} = -\widehat{(AC\,;AB)}$.
- En résolvant, terminer par une mesure principale dans l'intervalle demandé.
