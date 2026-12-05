---
titre: Formules trigonométriques et équations
difficulte: 1
type: entrainement
indices:
  - Décompose toujours l'angle donné en une somme d'angles remarquables ($75° = 45° + 30°$).
  - Pour un carré, pense à la linéarisation : $\sin^2 a = \dfrac{1 - \cos 2a}{2}$.
  - Pour une équation, écris **toutes** les familles de solutions avec $k \in \mathbb{Z}$.
---

## Énoncé

1. Calculer $\cos 75°$ à l'aide d'une formule d'addition.
2. Soit $a$ un angle tel que $\sin a = \dfrac{3}{5}$ avec $a \in \left]0\,;\,\dfrac{\pi}{2}\right[$. Calculer $\cos 2a$.
3. Linéariser l'expression $2\sin^2 x$ (l'exprimer en fonction de $\cos 2x$).
4. Résoudre l'équation $\sin x = \dfrac{\sqrt{2}}{2}$ dans l'intervalle $[0\,;2\pi[$.
5. Résoudre l'inéquation $\cos x \geq \dfrac{1}{2}$ dans l'intervalle $[0\,;2\pi[$.

## Solution

**1. Calcul de $\cos 75°$.**

On écrit $75° = 45° + 30°$ et on applique $\cos(a+b) = \cos a \cos b - \sin a \sin b$ :
$$
\cos 75° = \cos 45° \cos 30° - \sin 45° \sin 30° = \frac{\sqrt{2}}{2} \times \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \times \frac{1}{2}.
$$

$$
\cos 75° = \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4} = \boxed{\frac{\sqrt{6} - \sqrt{2}}{4}} \approx 0{,}2588.
$$

Le résultat est bien positif et inférieur à $1$, ce qui est cohérent pour un angle aigu de $75°$.

**2. Calcul de $\cos 2a$.**

Puisque $\sin a$ est connu, on utilise la forme $1 - 2\sin^2 a$ de la duplication :
$$
\cos 2a = 1 - 2\sin^2 a = 1 - 2 \times \left(\frac{3}{5}\right)^2 = 1 - 2 \times \frac{9}{25} = 1 - \frac{18}{25} = \boxed{\frac{7}{25}}.
$$

**3. Linéarisation de $2\sin^2 x$.**

D'après $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ :
$$
2\sin^2 x = 2 \times \frac{1 - \cos 2x}{2} = \boxed{1 - \cos 2x}.
$$

Vérification : si $x = \dfrac{\pi}{2}$, alors $2\sin^2\dfrac{\pi}{2} = 2$ et $1 - \cos\pi = 1 - (-1) = 2$ ✓.

**4. Résolution de $\sin x = \dfrac{\sqrt{2}}{2}$ sur $[0\,;2\pi[$.**

On reconnaît la valeur remarquable $\sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$. Deux familles de solutions :
$$
x = \frac{\pi}{4} + 2k\pi \qquad \text{ou} \qquad x = \pi - \frac{\pi}{4} + 2k\pi = \frac{3\pi}{4} + 2k\pi.
$$

Sur $[0\,;2\pi[$, cela donne $\boxed{x = \dfrac{\pi}{4}}$ ou $\boxed{x = \dfrac{3\pi}{4}}$.

**5. Résolution de $\cos x \geq \dfrac{1}{2}$ sur $[0\,;2\pi[$.**

Équation associée : $\cos x = \dfrac{1}{2}$, donc $x = \dfrac{\pi}{3}$ ou $x = \dfrac{5\pi}{3}$.

Le cosinus est décroissant sur $[0\,;\,\pi]$ : $\cos x \geq \dfrac{1}{2}$ équivaut à $x \leq \dfrac{\pi}{3}$ dans cet intervalle, soit $x \in \left[0\,;\,\dfrac{\pi}{3}\right]$. Il est croissant sur $[\pi\,;\,2\pi]$ : $\cos x \geq \dfrac{1}{2}$ dès que $x \geq \dfrac{5\pi}{3}$, soit $x \in \left[\dfrac{5\pi}{3}\,;\,2\pi\right[$.

Donc sur $[0\,;2\pi[$ :
$$
x \in \boxed{\left[0\,;\,\frac{\pi}{3}\right] \cup \left[\frac{5\pi}{3}\,;\,2\pi\right[}.
$$

Les bornes sont incluses car l'inéquation est large ($\geq$) : $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ vérifie bien l'inéquation.

:::remarque Vérification
Test des bornes : $\cos 0 = 1 \geq \dfrac{1}{2}$ ✓, $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ ✓ (borne), $\cos\dfrac{\pi}{2} = 0 < \dfrac{1}{2}$ ✗ (bien hors solution), $\cos 2\pi = 1 \geq \dfrac{1}{2}$ ✓.
:::
