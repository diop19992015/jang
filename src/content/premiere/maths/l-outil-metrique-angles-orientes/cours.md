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

:::remarque À quoi ça sert au BAC ?
Les angles orientés sont le socle de la géométrie et de la trigonométrie du BAC : mesures principales, conversions degrés/radians et relation de Chasles reviennent presque chaque année, souvent pour 1 à 3 points, en amont d'une résolution d'équation ou d'un calcul d'angle dans une figure. Une erreur de signe ou d'intervalle fait perdre toute la suite de la question : mieux vaut maîtriser ces bases que de perdre des points faciles.
:::

## Angle orienté

:::definition Angle orienté
Soient $O$ un point et $(\vec{u}\,;\,\vec{v})$ deux vecteurs non nuls. L'**angle orienté** $\widehat{(\vec{u}\,;\,\vec{v})}$ mesure la **rotation** qui amène $\vec{u}$ sur $\vec{v}$ :

- $\theta > 0$ : rotation **directe** (sens anti-horaire, sens trigonométrique) ;
- $\theta < 0$ : rotation **indirecte** (sens horaire).

Deux angles orientés qui décrivent la même rotation sont **équivalents** : ils diffèrent d'un multiple de $2\pi$.
:::

:::formule Propriétés de base
Pour tous vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ non nuls et tout réel $k$ :
$$
\widehat{(\vec{v}\,;\,\vec{u})} \equiv -\,\widehat{(\vec{u}\,;\,\vec{v})} \ [2\pi], \qquad \widehat{(-\vec{u}\,;\,-\vec{v})} \equiv \widehat{(\vec{u}\,;\,\vec{v})} \ [2\pi]
$$

- $\vec{u}$ et $\vec{v}$ colinéaires de **même sens** : $\widehat{(\vec{u}\,;\,\vec{v})} \equiv 0 \ [2\pi]$ ;
- $\vec{u}$ et $\vec{v}$ colinéaires de **sens contraire** : $\widehat{(\vec{u}\,;\,\vec{v})} \equiv \pi \ [2\pi]$.
:::

:::remarque Angle orienté et angle géométrique
L'**angle géométrique** $\widehat{ABC}$ n'est pas orienté : il est toujours positif et mesuré dans $[0\,;\pi]$. L'angle orienté $\widehat{(AB\,;\,AC)}$, lui, peut être négatif, et $\widehat{ABC} = \lvert \widehat{(AB\,;\,AC)} \rvert$ lorsqu'on prend la mesure principale dans $[0\,;\pi]$.
:::

## Mesure principale et conversions

:::formule Mesure principale
Pour tout réel $\theta$, il existe un **unique** $\theta_0 \in\ ]-\pi\,;\,\pi]$ tel que
$$
\theta \equiv \theta_0 \ [2\pi].
$$

Cet $\theta_0$ est la **mesure principale** de $\theta$. Autre convention possible au programme : $\theta_0 \in [0\,;\,2\pi[$ (à préciser dans la réponse).
:::

:::methode Trouver la mesure principale
1. Écrire $\theta = \theta_0 + 2k\pi$ avec $k \in \mathbb{Z}$.
2. Ajouter ou retrancher des multiples de $2\pi$ jusqu'à tomber dans l'intervalle demandé.
3. Vérifier la fin : $\theta_0$ appartient-il bien à l'intervalle ?

*Exemple :* $\theta = \dfrac{7\pi}{3}$ : $\dfrac{7\pi}{3} - 2\pi = \dfrac{7\pi}{3} - \dfrac{6\pi}{3} = \dfrac{\pi}{3} \in\ ]-\pi\,;\,\pi]$, donc mesure principale $= \dfrac{\pi}{3}$.

*Exemple :* $\theta = -\dfrac{11\pi}{6}$ : $-\dfrac{11\pi}{6} + 2\pi = \dfrac{\pi}{6} \in\ ]-\pi\,;\,\pi]$, donc mesure principale $= \dfrac{\pi}{6}$.
:::

:::formule Conversions degrés et radians
$$
360° = 2\pi \qquad 180° = \pi \qquad 90° = \frac{\pi}{2} \qquad 1 \text{ rad} = \frac{180°}{\pi} \approx 57{,}3°
$$

- degrés $\to$ radians : multiplier par $\dfrac{\pi}{180}$ ;
- radians $\to$ degrés : multiplier par $\dfrac{180}{\pi}$.
:::

:::formule Valeurs remarquables
| Degrés | $30°$ | $45°$ | $60°$ | $90°$ | $120°$ | $135°$ | $150°$ | $180°$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Radians | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ |
:::

:::erreur Les erreurs qui coûtent des points
1. Donner $\dfrac{7\pi}{3}$ comme mesure principale : elle n'appartient pas à $]-\pi\,;\,\pi]$.
2. Confondre sens direct ($+$, anti-horaire) et sens indirect ($-$, horaire).
3. Écrire un résultat en degrés alors que l'énoncé est en radians (ou l'inverse).
4. Oublier le signe lors d'une conversion : $-45° = -\dfrac{\pi}{4}$.
:::

## Relation de Chasles

:::formule Relation de Chasles
Pour tout triplet de vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ non nuls :
$$
\widehat{(\vec{u}\,;\,\vec{v})} + \widehat{(\vec{v}\,;\,\vec{w})} \equiv \widehat{(\vec{u}\,;\,\vec{w})} \ [2\pi]
$$

En points, avec un sommet commun $O$ :
$$
\widehat{(OA\,;\,OB)} + \widehat{(OB\,;\,OC)} \equiv \widehat{(OA\,;\,OC)} \ [2\pi]
$$

L'égalité n'est vraie qu'**à un multiple de $2\pi$ près** : les angles sont équivalents, pas forcément égaux.
:::

:::methode Exploiter Chasles au BAC
1. **Nommer** les angles orientés de l'énoncé en respectant l'ordre des vecteurs.
2. Écrire la chaîne de Chasles **avec le modulo $2\pi$**.
3. Isoler l'angle demandé en retranchant les angles connus.
4. Si l'énoncé demande une mesure principale, revenir dans $]-\pi\,;\,\pi]$ (ou $[0\,;2\pi[$).
5. Vérifier le **sens** : $\widehat{(AB\,;\,AC)} = -\,\widehat{(AC\,;\,AB)}$.
:::

:::exemple Chaîne d'angles
Soient quatre points $O$, $A$, $B$, $C$ tels que $\widehat{(OA\,;\,OB)} = \dfrac{2\pi}{3}$ et $\widehat{(OB\,;\,OC)} = \dfrac{\pi}{6}$. Alors
$$
\widehat{(OA\,;\,OC)} = \frac{2\pi}{3} + \frac{\pi}{6} = \frac{4\pi + \pi}{6} = \frac{5\pi}{6} \ [2\pi].
$$

L'angle opposé vaut $\widehat{(OC\,;\,OA)} \equiv -\dfrac{5\pi}{6} \ [2\pi]$, dont la mesure principale dans $]-\pi\,;\,\pi]$ est $-\dfrac{5\pi}{6}$.
:::

:::piege Attention aux signes et aux sommets
- $\widehat{(AB\,;\,AC)}$ et $\widehat{(AC\,;\,AB)}$ sont **opposés** : inverser les vecteurs change le signe.
- Dans $\widehat{(AB\,;\,AC)}$, le sommet est $A$ (première lettre des deux vecteurs) : mélanger deux sommets différents dans une même relation de Chasles est une faute.
- Écrire « $=$ » sans préciser le $[2\pi]$ est insuffisant au BAC : les angles ne sont égaux qu'à un multiple de $2\pi$ près.
:::

## Angles de vecteurs dans une figure

:::methode Calculer un angle dans une figure
1. Repérer tous les angles connus de l'énoncé et les noter avec le même sommet.
2. Construire la relation de Chasles qui relie les angles connus à l'angle demandé.
3. Isoler, puis donner la mesure principale dans l'intervalle demandé.
:::

:::exemple Application
Dans une figure, on sait que $\widehat{(AB\,;\,AC)} = \dfrac{\pi}{3}$ et $\widehat{(AC\,;\,AD)} = \dfrac{\pi}{4}$. Calculer $\widehat{(AB\,;\,AD)}$ puis $\widehat{(AD\,;\,AB)}$.

D'après Chasles :
$$
\widehat{(AB\,;\,AD)} \equiv \widehat{(AB\,;\,AC)} + \widehat{(AC\,;\,AD)} \equiv \frac{\pi}{3} + \frac{\pi}{4} = \frac{7\pi}{12} \ [2\pi].
$$

Par antisymétrie, $\widehat{(AD\,;\,AB)} \equiv -\dfrac{7\pi}{12} \ [2\pi]$, qui appartient déjà à $]-\pi\,;\,\pi]$ : c'est sa mesure principale.
:::

## Ce qu'il faut retenir

- Angle orienté : **rotation** ; positif si directe (anti-horaire), négatif si indirecte (horaire).
- Angles équivalents : décalage d'un multiple de $2\pi$ ; la **mesure principale** est l'unique représentant dans $]-\pi\,;\,\pi]$ (ou $[0\,;2\pi[$).
- Conversions : $180° = \pi$ ; multiplier par $\dfrac{\pi}{180}$ pour passer en radians, par $\dfrac{180}{\pi}$ pour revenir en degrés.
- Chasles : $\widehat{(\vec{u}\,;\,\vec{v})} + \widehat{(\vec{v}\,;\,\vec{w})} \equiv \widehat{(\vec{u}\,;\,\vec{w})} \ [2\pi]$ — toujours avec le modulo $2\pi$.
- Sens : $\widehat{(AB\,;\,AC)} = -\,\widehat{(AC\,;\,AB)}$ ; colinéaires de même sens $\equiv 0$, de sens contraire $\equiv \pi$.
- Terminer toujours par une **mesure principale** dans l'intervalle demandé.
