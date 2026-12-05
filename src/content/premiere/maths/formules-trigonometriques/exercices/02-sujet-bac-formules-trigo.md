---
titre: "Sujet type BAC — Formules trigonométriques et équations"
description: Sujet d’examen — formules d’addition, duplication, linéarisation et équations trigonométriques.
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris la formule avant tout calcul numérique : le correcteur donne des points pour la formule.
  - Pour une identité, transforme le membre le plus compliqué (développer ou linéariser).
  - Pour une équation, écris toujours la généralité avec k ∈ ℤ et les deux familles de solutions.
---

## Énoncé

**Partie A — Valeurs exactes et identités (5 points)**

1. Calculer exactement $\sin 105°$. (2 pts)
2. Montrer que
$$
2\cos^2 x - 1 = \cos 2x.
$$
(1,5 pt)
3. Calculer exactement $\cos^2(15°)$ par une formule de descente d’ordre. (1,5 pt)

**Partie B — Linéarisation (2 points)**

4. Écrire $2\sin 5x\cos 2x$ sous la forme d’une somme de sinus. (2 pts)

**Partie C — Équation trigonométrique (3 points)**

5. Résoudre sur $\mathbb{R}$ l’équation $2\sin x \cos x = \dfrac{\sqrt{3}}{2}$. (3 pts)

## Solution

**1. $\sin 105°$ (2 pts).**

On décompose $105° = 60° + 45°$ et on écrit la formule d’addition **avant** tout calcul :
$$
\sin 105° = \sin 60°\cos 45° + \cos 60°\sin 45°.
$$
Remplaçons : $\sin 60° = \dfrac{\sqrt{3}}{2}$, $\cos 45° = \dfrac{\sqrt{2}}{2}$, $\cos 60° = \dfrac{1}{2}$, $\sin 45° = \dfrac{\sqrt{2}}{2}$ :
$$
\sin 105° = \frac{\sqrt{3}}{2}\cdot\frac{\sqrt{2}}{2} + \frac{1}{2}\cdot\frac{\sqrt{2}}{2} = \boxed{\frac{\sqrt{6} + \sqrt{2}}{4}}.
$$

*(1 pt pour la formule d’addition écrite, 1 pt pour le résultat exact)*

**2. $2\cos^2 x - 1 = \cos 2x$ (1,5 pt).**

La formule de duplication donne $\cos 2x = \cos^2 x - \sin^2 x$. Comme $\sin^2 x = 1 - \cos^2 x$ :
$$
\cos 2x = \cos^2 x - (1 - \cos^2 x) = 2\cos^2 x - 1.
$$
L’égalité est donc démontrée. $\blacksquare$

*(1,5 pt : utilisation de la duplication + substitution de $\sin^2 x$)*

**3. $\cos^2 15°$ (1,5 pt).**

La descente d’ordre s’écrit $\cos^2\alpha = \dfrac{1 + \cos 2\alpha}{2}$. Avec $\alpha = 15°$ :
$$
\cos^2 15° = \frac{1 + \cos 30°}{2} = \frac{1 + \frac{\sqrt{3}}{2}}{2} = \boxed{\frac{2 + \sqrt{3}}{4}}.
$$
*Remarque de contrôle :* $\cos 15° = \dfrac{\sqrt{6}+\sqrt{2}}{4}$, dont le carré vaut $\dfrac{6 + 2 + 2\sqrt{12}}{16} = \dfrac{8 + 4\sqrt{3}}{16} = \dfrac{2+\sqrt{3}}{4}$ ✓.

*(1,5 pt : formule + valeur exacte)*

**4. Linéarisation (2 pts).**

On écrit la formule $2\sin\alpha\cos\beta = \sin(\alpha+\beta) + \sin(\alpha-\beta)$ avec $\alpha = 5x$ et $\beta = 2x$ :
$$
2\sin 5x\cos 2x = \sin(5x + 2x) + \sin(5x - 2x) = \boxed{\sin 7x + \sin 3x}.
$$

*(1 pt pour la formule citée, 1 pt pour le résultat)*

**5. Équation (3 pts).**

On reconnaît la duplication : $2\sin x\cos x = \sin 2x$, donc l’équation devient
$$
\sin 2x = \frac{\sqrt{3}}{2}.
$$
Comme $\left|\dfrac{\sqrt{3}}{2}\right| \leq 1$, il y a solutions. Posons $X = 2x$ : dans $[0\,;2\pi[$, $\sin X = \dfrac{\sqrt{3}}{2}$ donne $X = \dfrac{\pi}{3}$ et $X = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$. La généralité vaut donc
$$
2x = \frac{\pi}{3} + 2k\pi \quad \text{ou} \quad 2x = \frac{2\pi}{3} + 2k\pi, \quad k \in \mathbb{Z},
$$
soit, en divisant par $2$,
$$
\boxed{x = \frac{\pi}{6} + k\pi \quad \text{ou} \quad x = \frac{\pi}{3} + k\pi, \quad k \in \mathbb{Z}}.
$$

*Contrôle :* $x = \pi/6$ donne $\sin x\cos x = \dfrac{1}{2}\cdot\dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{3}}{4}$, d’où $2\sin x\cos x = \dfrac{\sqrt{3}}{2}$ ✓.

*(1 pt pour la réduction en $\sin 2x$, 1 pt pour les solutions dans $[0\,;2\pi[$, 1 pt pour la généralité avec $k\pi$)*

:::erreur Les erreurs qui coûtent des points
1. Calculer $\sin 105°$ « de tête » sans écrire la formule d’addition : la formule rapporte des points.
2. Écrire $2x = \dfrac{\pi}{3} + 2k\pi$ et oublier de **diviser par 2** : la période de la solution est $k\pi$, pas $2k\pi$.
3. Donner une seule famille de solutions pour $\sin$.
4. Oublier $k \in \mathbb{Z}$ dans la réponse finale.
:::
