---
titre: "Sujet type BAC — Angles orientés"
description: Sujet d’examen — mesures principales, conversions et relation de Chasles.
difficulte: 3
type: bac
annee: 2023
indices:
  - Ramène d'abord tous les angles dans le même unité (radians si possible).
  - Pour la mesure principale, retire des multiples de $2\pi$ jusqu'à tomber dans l'intervalle demandé.
  - Dans Chasles, garde le $[2\pi]$ tant que tu n'as pas isolé l'angle demandé.
---

## Énoncé

**Partie A — Mesures et conversions (5 points)**

1. Donner la mesure principale, dans l'intervalle $]-\pi\,;\,\pi]$, des angles $\dfrac{13\pi}{6}$ et $-\dfrac{17\pi}{6}$. (2 pts)
2. Convertir $150°$ en radians, puis $\dfrac{7\pi}{12}$ en degrés. (3 pts)

**Partie B — Relation de Chasles (5 points)**

3. Soient $O$, $A$, $B$, $C$ quatre points tels que $\widehat{(OA\,;\,OB)} = \dfrac{2\pi}{3}$ et $\widehat{(OB\,;\,OC)} = -\dfrac{\pi}{4}$.
   - Calculer $\widehat{(OA\,;\,OC)}$.
   - Donner la mesure principale de cet angle dans $[0\,;2\pi[$. (2,5 pts)

4. Dans une figure, on sait que $\widehat{(AB\,;\,AC)} = \dfrac{\pi}{4}$ et $\widehat{(AD\,;\,AB)} = \dfrac{\pi}{6}$.
   - Calculer $\widehat{(AD\,;\,AC)}$.
   - Donner sa mesure principale dans $]-\pi\,;\,\pi]$. (2,5 pts)

## Solution

**1. Mesures principales (2 pts).**

- Pour $\dfrac{13\pi}{6}$ : on retranche un tour, $\dfrac{13\pi}{6} - 2\pi = \dfrac{13\pi}{6} - \dfrac{12\pi}{6} = \boxed{\dfrac{\pi}{6}}$, qui appartient à $]-\pi\,;\,\pi]$ (1 pt).
- Pour $-\dfrac{17\pi}{6}$ : on ajoute un tour, $-\dfrac{17\pi}{6} + 2\pi = -\dfrac{17\pi}{6} + \dfrac{12\pi}{6} = -\dfrac{5\pi}{6}$, et $-\dfrac{5\pi}{6} \in\ ]-\pi\,;\,\pi]$, donc mesure principale $= \boxed{-\dfrac{5\pi}{6}}$ (1 pt).

**2. Conversions (3 pts).**

- $150°$ en radians : $150 \times \dfrac{\pi}{180} = \dfrac{150\pi}{180} = \boxed{\dfrac{5\pi}{6}}$ (après simplification par $30$ : $\dfrac{150}{180} = \dfrac{5}{6}$) (1,5 pt).
- $\dfrac{7\pi}{12}$ en degrés : $\dfrac{7\pi}{12} \times \dfrac{180}{\pi} = \dfrac{7 \times 180}{12} = \boxed{105°}$ (1,5 pt).

**3. Relation de Chasles (2,5 pts).**

Le sommet commun est $O$, donc d'après Chasles :
$$
\widehat{(OA\,;\,OC)} \equiv \widehat{(OA\,;\,OB)} + \widehat{(OB\,;\,OC)} \equiv \frac{2\pi}{3} + \left(-\frac{\pi}{4}\right) \ [2\pi].
$$

On met au même dénominateur : $\dfrac{2\pi}{3} - \dfrac{\pi}{4} = \dfrac{8\pi}{12} - \dfrac{3\pi}{12} = \boxed{\dfrac{5\pi}{12}} \ [2\pi]$ (1,5 pt).

La mesure principale dans $[0\,;2\pi[$ de $\dfrac{5\pi}{12}$ est $\boxed{\dfrac{5\pi}{12}}$, car $0 < \dfrac{5\pi}{12} < 2\pi$ (1 pt).

**4. Chaîne d'angles (2,5 pts).**

On utilise la forme transitive de Chasles : $\widehat{(AD\,;\,AC)} \equiv \widehat{(AD\,;\,AB)} + \widehat{(AB\,;\,AC)} \ [2\pi]$, donc
$$
\widehat{(AD\,;\,AC)} = \frac{\pi}{6} + \frac{\pi}{4} = \frac{2\pi}{12} + \frac{3\pi}{12} = \boxed{\frac{5\pi}{12}} \ [2\pi] \ (1,5 \text{ pt}).
$$

Sa mesure principale dans $]-\pi\,;\,\pi]$ est $\boxed{\dfrac{5\pi}{12}}$, car cet angle est déjà compris entre $-\pi$ et $\pi$ (1 pt).

:::erreur Les erreurs qui coûtent des points
1. Écrire $\widehat{(OA\,;\,OC)} = \dfrac{5\pi}{12}$ **sans** le $[2\pi]$ : l'égalité n'est vraie qu'à un multiple de $2\pi$ près.
2. Soustraire les angles dans le mauvais ordre : dans Chasles, on **ajoute** les angles consécutifs dans le sens de la chaîne.
3. Donner $-\dfrac{17\pi}{6} + 4\pi = \dfrac{7\pi}{6}$ comme mesure principale : $\dfrac{7\pi}{6} \notin\ ]-\pi\,;\,\pi]$.
4. Confondre conversion degrés $\to$ radians (multiplier par $\dfrac{\pi}{180}$) et radians $\to$ degrés (multiplier par $\dfrac{180}{\pi}$).
:::
