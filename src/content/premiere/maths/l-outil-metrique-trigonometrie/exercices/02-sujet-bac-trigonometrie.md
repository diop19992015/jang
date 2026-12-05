---
titre: "Sujet type BAC — Trigonométrie"
description: Sujet d’examen — formules d’addition, duplication, équations et inéquations trigonométriques.
difficulte: 3
type: bac
annee: 2023
indices:
  - Décompose les angles non usuels en somme ou différence d'angles remarquables.
  - Choisis la forme de $\cos 2a$ qui utilise directement la donnée de l'énoncé.
  - Pour une inéquation, résous d'abord l'équation associée : ses solutions sont les bornes.
---

## Énoncé

**Partie A — Formules trigonométriques (5 points)**

1. Calculer $\sin 15°$ à l'aide d'une formule d'addition. (2,5 pts)

2. Soit $a$ un angle tel que $\sin a = \dfrac{3}{5}$ avec $a \in \left]0\,;\,\dfrac{\pi}{2}\right[$.
   - Calculer $\cos 2a$.
   - Calculer $\sin^2\left(\dfrac{a}{2}\right)$. (2,5 pts)

**Partie B — Équations et inéquations (5 points)**

3. Résoudre dans $[0\,;2\pi[$ l'équation $\sin x = \dfrac{\sqrt{3}}{2}$. (2 pts)

4. Résoudre dans $[0\,;2\pi[$ l'inéquation $2\cos x + 1 \leq 0$. (3 pts)

## Solution

**1. Calcul de $\sin 15°$ (2,5 pts).**

On écrit $15° = 45° - 30°$ et on utilise $\sin(a - b) = \sin a \cos b - \cos a \sin b$ :
$$
\sin 15° = \sin 45° \cos 30° - \cos 45° \sin 30° = \frac{\sqrt{2}}{2} \times \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \times \frac{1}{2}.
$$

$$
\sin 15° = \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4} = \boxed{\frac{\sqrt{6} - \sqrt{2}}{4}} \ (1,5 \text{ pt}).
$$

Remarque : on trouve la même valeur que $\cos 75°$, ce qui est normal car $\sin 15° = \cos(90° - 15°) = \cos 75°$ (0,5 pt de justification).

**2. Duplication (2,5 pts).**

- $\cos 2a = 1 - 2\sin^2 a = 1 - 2 \times \dfrac{9}{25} = 1 - \dfrac{18}{25} = \boxed{\dfrac{7}{25}}$ (1,25 pt).
- Puisque $a \in \left]0\,;\,\dfrac{\pi}{2}\right[$, on a $\cos a = \sqrt{1 - \sin^2 a} = \sqrt{1 - \dfrac{9}{25}} = \sqrt{\dfrac{16}{25}} = \dfrac{4}{5}$ (positif car $a$ est aigu). D'après la linéarisation :
$$
\sin^2\left(\frac{a}{2}\right) = \frac{1 - \cos a}{2} = \frac{1 - \frac{4}{5}}{2} = \frac{\frac{1}{5}}{2} = \boxed{\frac{1}{10}} \ (1,25 \text{ pt}).
$$

**3. Équation (2 pts).**

On reconnaît la valeur remarquable $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$. Les deux familles de solutions sont
$$
x = \frac{\pi}{3} + 2k\pi \qquad \text{ou} \qquad x = \pi - \frac{\pi}{3} + 2k\pi = \frac{2\pi}{3} + 2k\pi, \quad k \in \mathbb{Z} \ (1,5 \text{ pt}).
$$

Sur $[0\,;2\pi[$ : $\boxed{x = \dfrac{\pi}{3}}$ ou $\boxed{x = \dfrac{2\pi}{3}}$ (0,5 pt).

**4. Inéquation (3 pts).**

On résout d'abord l'équation associée $2\cos x + 1 = 0$, soit $\cos x = -\dfrac{1}{2}$ :
$$
x = \frac{2\pi}{3} \quad \text{ou} \quad x = \frac{4\pi}{3} \qquad (\text{car } \cos\frac{2\pi}{3} = \cos\frac{4\pi}{3} = -\frac{1}{2}) \ (1,5 \text{ pt}).
$$

On étudie le signe de $2\cos x + 1$ sur $[0\,;2\pi[$ : le cosinus vaut $-\dfrac{1}{2}$ aux bornes, est **supérieur** à $-\dfrac{1}{2}$ entre $0$ et $\dfrac{2\pi}{3}$ (le cosinus décroît de $1$ à $-1$), puis **inférieur** à $-\dfrac{1}{2}$ entre $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$, puis de nouveau supérieur entre $\dfrac{4\pi}{3}$ et $2\pi$ (1 pt).

L'inéquation $2\cos x + 1 \leq 0$ est donc vérifiée pour
$$
x \in \boxed{\left[\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right]} \qquad \text{sur } [0\,;2\pi[.
$$

Vérification : pour $x = \pi$, $2\cos\pi + 1 = -2 + 1 = -1 \leq 0$ ✓ ; pour $x = 0$, $2 + 1 = 3 > 0$ ✓ (bien hors solution).

:::erreur Les erreurs qui coûtent des points
1. Oublier la deuxième famille du sinus dans la question 3 ($\dfrac{2\pi}{3}$).
2. Écrire $\sin^2\left(\dfrac{a}{2}\right) = \dfrac{1 + \cos a}{2}$ : le signe $+$ est réservé au cosinus.
3. Conclure sur l'inéquation sans étudier le signe entre les bornes (le « entre les bornes » n'est pas toujours la solution).
4. Donner des solutions en degrés alors que l'intervalle est en radians.
:::
