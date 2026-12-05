---
titre: Sujet type BAC — Angles orientés, mesures principales et Chasles
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour les mesures principales, ramène chaque angle dans $]-\pi\,;\pi]$ en ajoutant ou retranchant des multiples de $2\pi$.
  - Pour la somme d'angles, utilise Chasles en précisant l'équivalence modulo $2\pi$.
  - Pour l'équation trigonométrique, isole $\cos \theta$ puis donne toutes les solutions dans l'intervalle demandé.
---

## Énoncé

**Partie A — Mesures principales**

Déterminer la mesure principale des angles suivants (dans $]-\pi\,;\pi]$) :
1. $\dfrac{17\pi}{6}$ ;
2. $-\dfrac{9\pi}{4}$ ;
3. $780°$ (en degrés, dans $]-180°\,;180°]$).

**Partie B — Relation de Chasles**

Soient $O$, $A$, $B$, $C$ quatre points du plan tels que
$$
\widehat{(OA\,;OB)} = \frac{5\pi}{6} \qquad \widehat{(OB\,;OC)} = \frac{4\pi}{3}.
$$

4. Calculer $\widehat{(OA\,;OC)}$.
5. Déterminer la mesure principale de $\widehat{(OA\,;OC)}$ dans $]-\pi\,;\pi]$.
6. Calculer $\widehat{(OC\,;OA)}$ puis donner sa mesure principale dans $]-\pi\,;\pi]$.

**Partie C — Équation trigonométrique**

7. Résoudre dans $[0\,;2\pi[$ l'équation
$$
2\cos\theta + \sqrt{3} = 0.
$$
8. Donner la mesure principale de chaque solution (dans $]-\pi\,;\pi]$).

## Solution

**Partie A**

**1.** $\dfrac{17\pi}{6}$ : retranchons $2\pi = \dfrac{12\pi}{6}$ :
$$
\frac{17\pi}{6} - 2\pi = \frac{5\pi}{6} \in\ ]-\pi\,;\pi].
$$
$$
\boxed{\frac{5\pi}{6}}
$$

*(1 point)*

**2.** $-\dfrac{9\pi}{4}$ : ajoutons $2\pi = \dfrac{8\pi}{4}$ :
$$
-\frac{9\pi}{4} + 2\pi = -\frac{\pi}{4} \in\ ]-\pi\,;\pi].
$$
$$
\boxed{-\frac{\pi}{4}}
$$

*(1 point)*

**3.** $780°$ : $780° - 360° = 420°$, encore $> 180°$ ; $420° - 360° = 60°$.
$$
\boxed{60°}
$$

*(1 point)*

**Partie B**

**4.** Sommet commun $O$ : d'après Chasles,
$$
\widehat{(OA\,;OC)} \equiv \widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \frac{5\pi}{6} + \frac{4\pi}{3} \ [2\pi].
$$
$$
\frac{5\pi}{6} + \frac{4\pi}{3} = \frac{5\pi}{6} + \frac{8\pi}{6} = \frac{13\pi}{6}.
$$
$$
\boxed{\widehat{(OA\,;OC)} \equiv \frac{13\pi}{6} \ [2\pi]}
$$

*(1 point)*

**5.** $\dfrac{13\pi}{6} - 2\pi = \dfrac{13\pi}{6} - \dfrac{12\pi}{6} = \dfrac{\pi}{6}$, qui appartient à $]-\pi\,;\pi]$ :
$$
\boxed{\text{Mesure principale : } \frac{\pi}{6}}
$$

*(1 point)*

**6.** Inverser les vecteurs change le signe :
$$
\widehat{(OC\,;OA)} \equiv -\widehat{(OA\,;OC)} \equiv -\frac{13\pi}{6} \ [2\pi].
$$
Mesure principale : $-\dfrac{13\pi}{6} + 2\pi = -\dfrac{13\pi}{6} + \dfrac{12\pi}{6} = -\dfrac{\pi}{6}$.

$$
\boxed{\widehat{(OC\,;OA)} \equiv -\frac{13\pi}{6} \ [2\pi], \ \text{mesure principale } -\frac{\pi}{6}}
$$

*(1 point)*

**Partie C**

**7.** Isolons $\cos\theta$ :
$$
2\cos\theta = -\sqrt{3} \quad \Rightarrow \quad \cos\theta = -\frac{\sqrt{3}}{2}.
$$
On reconnaît $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ : la solution de référence dans $[0\,;\pi]$ est $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ (car $\cos(\pi - u) = -\cos u$).

La deuxième solution dans $[0\,;2\pi[$ est $2\pi - \dfrac{5\pi}{6} = \dfrac{7\pi}{6}$.

$$
\boxed{\theta = \frac{5\pi}{6} \quad \text{ou} \quad \theta = \frac{7\pi}{6}}
$$

*Vérification :* $\cos\dfrac{5\pi}{6} = -\dfrac{\sqrt{3}}{2}$ $ \checkmark$ et $\cos\dfrac{7\pi}{6} = -\dfrac{\sqrt{3}}{2}$ $ \checkmark$

*(2 points — 1 point pour isoler $\cos\theta$, 1 pour les deux solutions)*

**8.** $\dfrac{5\pi}{6}$ est déjà dans $]-\pi\,;\pi]$. Pour $\dfrac{7\pi}{6}$ : $\dfrac{7\pi}{6} - 2\pi = -\dfrac{5\pi}{6} \in\ ]-\pi\,;\pi]$.

$$
\boxed{\text{Mesures principales : } \frac{5\pi}{6} \ \text{et} \ -\frac{5\pi}{6}}
$$

*(1 point)*

:::methode Ce que le correcteur attend
- Chaque mesure principale **ramenée dans l'intervalle** demandé, avec le calcul de $k \cdot 2\pi$ montré.
- Chasles écrite **avec le modulo $2\pi$** (l'égalité stricte est fausse : $\dfrac{13\pi}{6} \neq \dfrac{\pi}{6}$).
- Le **signe** traité attentivement : $\widehat{(OC\,;OA)} = -\widehat{(OA\,;OC)}$.
- L'équation trigonométrique : isolation de $\cos\theta$, **deux** solutions dans $[0\,;2\pi[$, puis conversion en mesures principales.
- Les vérifications par $\cos\dfrac{5\pi}{6} = -\dfrac{\sqrt{3}}{2}$ bienvenues.
:::
