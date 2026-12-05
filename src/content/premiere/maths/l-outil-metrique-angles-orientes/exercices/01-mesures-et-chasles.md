---
titre: Mesures principales, conversions et Chasles
difficulte: 1
type: entrainement
indices:
  - Pour la mesure principale, ajoute ou retranche des $2\pi$ jusqu'à tomber dans $]-\pi\,;\,\pi]$.
  - Degrés $\to$ radians : multiplie par $\dfrac{\pi}{180}$ ; radians $\to$ degrés : multiplie par $\dfrac{180}{\pi}$.
  - Pour Chasles, écris la chaîne des angles consécutifs avec le $[2\pi]$ puis isole l'angle demandé.
---

## Énoncé

1. Donner la mesure principale, dans l'intervalle $]-\pi\,;\,\pi]$, des angles suivants :
   - $\dfrac{11\pi}{4}$ ;
   - $-\dfrac{7\pi}{3}$ ;
   - $500°$ (dans $]-180°\,;\,180°]$).

2. Convertir $135°$ en radians, puis $\dfrac{5\pi}{6}$ en degrés.

3. Soient $O$, $A$, $B$, $C$ quatre points tels que $\widehat{(OA\,;\,OB)} = \dfrac{\pi}{6}$ et $\widehat{(OB\,;\,OC)} = \dfrac{\pi}{3}$.
   - Calculer $\widehat{(OA\,;\,OC)}$.
   - Donner la mesure principale de $\widehat{(OC\,;\,OA)}$ dans $]-\pi\,;\,\pi]$.

4. Deux vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires de sens contraire. Que vaut $\widehat{(\vec{u}\,;\,\vec{v})}$ modulo $2\pi$ ? Justifier.

## Solution

**1. Mesures principales.**

- $\dfrac{11\pi}{4}$ : on retire un tour, $\dfrac{11\pi}{4} - 2\pi = \dfrac{11\pi}{4} - \dfrac{8\pi}{4} = \dfrac{3\pi}{4}$. Comme $\dfrac{3\pi}{4} \in\ ]-\pi\,;\,\pi]$, la mesure principale est $\boxed{\dfrac{3\pi}{4}}$.
- $-\dfrac{7\pi}{3}$ : on ajoute un tour, $-\dfrac{7\pi}{3} + 2\pi = -\dfrac{7\pi}{3} + \dfrac{6\pi}{3} = -\dfrac{\pi}{3}$. Comme $-\dfrac{\pi}{3} \in\ ]-\pi\,;\,\pi]$, la mesure principale est $\boxed{-\dfrac{\pi}{3}}$.
- $500°$ : $500° - 360° = 140°$, et $140° \in\ ]-180°\,;\,180°]$, donc mesure principale $= \boxed{140°}$.

**2. Conversions.**

- $135° \times \dfrac{\pi}{180} = \dfrac{135\pi}{180} = \boxed{\dfrac{3\pi}{4}}$ (on simplifie par $45$ : $\dfrac{135}{180} = \dfrac{3}{4}$).
- $\dfrac{5\pi}{6} \times \dfrac{180}{\pi} = \dfrac{5 \times 180}{6} = \boxed{150°}$.

**3. Relation de Chasles.**

D'après la relation de Chasles, avec le sommet commun $O$ :
$$
\widehat{(OA\,;\,OC)} \equiv \widehat{(OA\,;\,OB)} + \widehat{(OB\,;\,OC)} \equiv \frac{\pi}{6} + \frac{\pi}{3} = \frac{\pi}{6} + \frac{2\pi}{6} = \boxed{\frac{\pi}{2}} \ [2\pi].
$$

L'angle opposé s'obtient par antisymétrie : $\widehat{(OC\,;\,OA)} \equiv -\dfrac{\pi}{2} \ [2\pi]$. Comme $-\dfrac{\pi}{2} \in\ ]-\pi\,;\,\pi]$, sa mesure principale est $\boxed{-\dfrac{\pi}{2}}$.

**4. Vecteurs colinéaires de sens contraire.**

Deux vecteurs colinéaires de sens contraire forment un angle $\equiv \pi \ [2\pi]$ (une rotation de $\pi$ amène l'un sur l'autre en les rendant parallèles et de même sens). Donc
$$
\widehat{(\vec{u}\,;\,\vec{v})} \equiv \boxed{\pi} \ [2\pi],
$$
soit $\pi$ (ou $180°$) : c'est exactement l'angle de deux demi-droites opposées.

:::remarque Vérification
Les mesures principales trouvées appartiennent toutes à l'intervalle demandé, et la somme de Chasles $\dfrac{\pi}{6} + \dfrac{\pi}{3} = \dfrac{\pi}{2}$ est déjà dans $]-\pi\,;\,\pi]$ : aucune correction n'était nécessaire à la fin.
:::
