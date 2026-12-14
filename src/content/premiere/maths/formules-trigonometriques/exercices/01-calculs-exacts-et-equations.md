---
titre: Calculs exacts, linéarisation et équations trigonométriques
difficulte: 1
type: entrainement
indices:
  - Décompose toujours l’angle en somme ou différence d’angles remarquables.
  - Pour un produit, pense à linéariser : produit → somme.
  - Pour une équation, vérifie |a| ≤ 1 puis cherche les solutions dans [0 ; 2π[.
---

## Énoncé

1. Calculer exactement $\cos 15°$.
2. Calculer exactement $\sin 3x \cos x$ sous la forme d’une somme de sinus.
3. Résoudre l’équation $\cos x = \dfrac{\sqrt{2}}{2}$ sur $\mathbb{R}$.
4. Calculer $\sin^2(15°)$ par une formule de descente d’ordre.

## Solution

**1.** On décompose $15° = 45° - 30°$ et on applique la formule de cosinus (dans $\cos(\alpha \pm \beta)$, le signe du milieu est l’opposé de celui entre $\alpha$ et $\beta$) :
$$
\cos 15° = \cos 45°\cos 30° + \sin 45°\sin 30°
= \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2}
= \boxed{\frac{\sqrt{6} + \sqrt{2}}{4}}.
$$

**2.** Avec $\alpha = 3x$ et $\beta = x$, la linéarisation donne $2\sin\alpha\cos\beta = \sin(\alpha+\beta) + \sin(\alpha-\beta)$, d’où
$$
\sin 3x \cos x = \frac{1}{2}\big[\sin(3x + x) + \sin(3x - x)\big]
= \boxed{\frac{1}{2}\big[\sin 4x + \sin 2x\big]}.
$$
On vérifie en développant : la somme $\sin 4x + \sin 2x$ se retransforme bien en $2\sin 3x\cos x$.

**3.** On a $\left|\dfrac{\sqrt{2}}{2}\right| \leq 1$ : l’équation est résoluble. Dans $[0\,;2\pi[$, les angles remarquables donnent $x_0 = \dfrac{\pi}{4}$ (1ᵉʳ quadrant) et $2\pi - \dfrac{\pi}{4} = \dfrac{7\pi}{4}$ (4ᵉ quadrant, où le cosinus est aussi positif). Donc
$$
\boxed{x = \frac{\pi}{4} + 2k\pi \quad \text{ou} \quad x = \frac{7\pi}{4} + 2k\pi, \quad k \in \mathbb{Z}}.
$$
On peut aussi écrire le second ensemble sous la forme $-\dfrac{\pi}{4} + 2k\pi$.

**4.** La formule de descente d’ordre s’écrit $\sin^2\alpha = \dfrac{1 - \cos 2\alpha}{2}$. Avec $\alpha = 15°$, donc $2\alpha = 30°$ :
$$
\sin^2 15° = \frac{1 - \cos 30°}{2} = \frac{1 - \frac{\sqrt{3}}{2}}{2} = \boxed{\frac{2 - \sqrt{3}}{4}}.
$$
Aucun calcul de $\sin 15°$ ni de racine carrée supplémentaire n’a été nécessaire.

:::remarque Vérification
Ta réponse est complète si elle contient $\cos 15° = \dfrac{\sqrt{6}+\sqrt{2}}{4}$, la linéarisation $\dfrac{1}{2}[\sin 4x + \sin 2x]$, les **deux** solutions de $\cos x$ dans $[0\,;2\pi[$ et $\sin^2 15° = \dfrac{2-\sqrt{3}}{4}$.
:::
