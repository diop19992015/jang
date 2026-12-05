---
titre: Résoudre équations et inéquations trigonométriques
difficulte: 1
type: entrainement
indices:
  - Repère d’abord l’angle remarquable dont le cosinus, le sinus ou la tangente vaut la valeur donnée.
  - Applique les trois formules : $\pm a + 2k\pi$ pour le cosinus, $a + 2k\pi$ et $\pi - a + 2k\pi$ pour le sinus, $a + k\pi$ pour la tangente.
  - Sur un intervalle, teste les valeurs de $k$ une par une jusqu’à sortir de l’intervalle.
  - Pour l’équation du second degré, factorise d’abord en $(2\sin x + 1)(\sin x + 1)$.
---

## Énoncé

1. Résoudre sur $[0\,;\,2\pi[$ l’équation
$$
\cos x = -\frac{\sqrt{2}}{2}.
$$
2. Résoudre sur $\mathbb{R}$ l’équation
$$
\sin x = \frac{1}{2}.
$$
3. Résoudre sur $[0\,;\,2\pi[$ l’équation
$$
\tan x = -1.
$$
4. Résoudre sur $[0\,;\,2\pi[$ l’équation
$$
2\sin^2 x + 3\sin x + 1 = 0.
$$
5. Résoudre sur $[0\,;\,2\pi[$ l’inéquation
$$
\sin x \geq \frac{\sqrt{2}}{2}.
$$

## Solution

**1.** On cherche l’angle remarquable dont le cosinus vaut $-\dfrac{\sqrt{2}}{2}$. Or $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$ et le cosinus est négatif dans le second et le troisième quadrant :
$$
\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}, \qquad \cos\frac{5\pi}{4} = -\frac{\sqrt{2}}{2}.
$$

La solution générale est $x = \pm\dfrac{3\pi}{4} + 2k\pi$. Sur $[0\,;\,2\pi[$ :
- $k = 0$ : $x = \dfrac{3\pi}{4}$ ✓ et $x = -\dfrac{3\pi}{4}$ ✗ ;
- $k = 1$ : $x = -\dfrac{3\pi}{4} + 2\pi = \dfrac{5\pi}{4}$ ✓ (l’autre valeur dépasse $2\pi$).

$$
S = \left\{ \frac{3\pi}{4}\,;\,\frac{5\pi}{4} \right\}
$$

**2.** $\sin x = \dfrac{1}{2} = \sin\dfrac{\pi}{6}$, donc d’après la formule du sinus, il existe $k \in \mathbb{Z}$ tel que
$$
x = \frac{\pi}{6} + 2k\pi \quad \text{ou} \quad x = \pi - \frac{\pi}{6} + 2k\pi = \frac{5\pi}{6} + 2k\pi.
$$

$$
S = \left\{ \frac{\pi}{6} + 2k\pi\,;\, k \in \mathbb{Z} \right\} \cup \left\{ \frac{5\pi}{6} + 2k\pi\,;\, k \in \mathbb{Z} \right\}
$$

Contrôle : $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ ✓ et $\sin\dfrac{5\pi}{6} = \sin\!\left(\pi - \dfrac{\pi}{6}\right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$ ✓.

**3.** $\tan x = -1 = \tan\!\left(-\dfrac{\pi}{4}\right)$, donc
$$
x = -\frac{\pi}{4} + k\pi, \quad k \in \mathbb{Z}.
$$

Sur $[0\,;\,2\pi[$ :
- $k = 1$ : $x = -\dfrac{\pi}{4} + \pi = \dfrac{3\pi}{4}$ ✓ ;
- $k = 2$ : $x = -\dfrac{\pi}{4} + 2\pi = \dfrac{7\pi}{4}$ ✓ ;
- $k = 0$ ou $k = 3$ : hors de l’intervalle.

$$
S = \left\{ \frac{3\pi}{4}\,;\,\frac{7\pi}{4} \right\}
$$

(Vérification : $\tan\dfrac{3\pi}{4} = -1$ et $\tan\dfrac{7\pi}{4} = -1$ ✓.)

**4.** On factorise le trinôme en $2u^2 + 3u + 1$ avec $u = \sin x$ : discriminant $\Delta = 9 - 8 = 1$, racines $u = \dfrac{-3 \pm 1}{4}$, soit $u = -1$ et $u = -\dfrac{1}{2}$. Donc
$$
(2\sin x + 1)(\sin x + 1) = 0 \iff \sin x = -\frac{1}{2} \ \text{ou} \ \sin x = -1.
$$

- $\sin x = -1 = \sin\!\left(-\dfrac{\pi}{2}\right)$ : $x = -\dfrac{\pi}{2} + 2k\pi$ ou $x = \pi + \dfrac{\pi}{2} + 2k\pi$ ; sur $[0\,;\,2\pi[$, seule $x = \dfrac{3\pi}{2}$ convient.
- $\sin x = -\dfrac{1}{2}$ : $x = -\dfrac{\pi}{6} + 2k\pi$ (donne $\dfrac{11\pi}{6}$ pour $k = 1$) ou $x = \dfrac{7\pi}{6} + 2k\pi$ (donne $\dfrac{7\pi}{6}$ pour $k = 0$).

$$
S = \left\{ \frac{7\pi}{6}\,;\,\frac{3\pi}{2}\,;\,\frac{11\pi}{6} \right\}
$$

**5.** Les bornes de l’inégalité sont atteintes pour $\sin x = \dfrac{\sqrt{2}}{2}$, c’est-à-dire $x = \dfrac{\pi}{4}$ et $x = \pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$. Sur le cercle, le sinus (l’ordonnée du point angulaire) est **supérieur ou égal** à $\dfrac{\sqrt{2}}{2}$ entre ces deux angles :
$$
S = \left[ \frac{\pi}{4}\,;\,\frac{3\pi}{4} \right].
$$

Bornes fermées car l’inégalité est $\geq$.

:::remarque Contrôle rapide
Remplace toujours une solution dans l’équation de départ : $\cos\dfrac{5\pi}{4} = -\dfrac{\sqrt{2}}{2}$ ✓, $\sin\dfrac{11\pi}{6} = -\dfrac{1}{2}$ ✓. Un contrôle en trente secondes évite les erreurs de signe ou de famille.
:::
