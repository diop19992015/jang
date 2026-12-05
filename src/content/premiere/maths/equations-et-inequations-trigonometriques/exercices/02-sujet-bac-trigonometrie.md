---
titre: Sujet type BAC — Équations et inéquations trigonométriques
difficulte: 3
type: bac
annee: 2023
indices:
  - Repère d’abord l’angle remarquable correspondant à la valeur donnée (tableau des valeurs en $\pi/6$, $\pi/4$, $\pi/3$).
  - Applique strictement les trois formules et précise $k \in \mathbb{Z}$ à chaque famille.
  - Pour l’inéquation en tangente, ne oublie pas que la tangente est non définie en $\dfrac{\pi}{2} + k\pi$ : ces bornes sont toujours exclues.
  - Pour l’équation du second degré, pose $u = \sin x$, factorise, puis résous chaque équation simple.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

**Partie A — Équations simples (4 points)**

1. (2 pts) Résoudre sur $[0\,;\,2\pi[$ l’équation
$$
\cos x = -\frac{1}{2}.
$$
2. (2 pts) Résoudre sur $\mathbb{R}$ l’équation
$$
\sin x = \frac{\sqrt{3}}{2}.
$$

**Partie B — Inéquation (3 points)**

3. (3 pts) Résoudre sur $[0\,;\,2\pi[$ l’inéquation
$$
\tan x \geq 1.
$$

**Partie C — Équation réductible (3 points)**

4. (3 pts) Résoudre sur $[0\,;\,2\pi[$ l’équation
$$
2\sin^2 x - 3\sin x + 1 = 0.
$$

## Solution

**Partie A**

**1.** On cherche les angles de $[0\,;\,2\pi[$ dont le cosinus vaut $-\dfrac{1}{2}$. On sait que $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et que le cosinus est négatif dans le second et le troisième quadrant. Par symétrie par rapport à l’axe des ordonnées ($\cos(\pi - a) = -\cos a$) et par rapport à l’origine ($\cos(\pi + a) = -\cos a$) :
$$
\cos\frac{2\pi}{3} = -\cos\frac{\pi}{3} = -\frac{1}{2}, \qquad
\cos\frac{4\pi}{3} = -\cos\frac{\pi}{3} = -\frac{1}{2}.
$$

Sur $[0\,;\,2\pi[$, ces deux valeurs sont les seules (la solution générale $x = \pm\dfrac{2\pi}{3} + 2k\pi$ ne fournit rien d’autre dans l’intervalle) :
$$
S_1 = \left\{ \frac{2\pi}{3}\,;\,\frac{4\pi}{3} \right\}.
$$

**2.** $\sin x = \dfrac{\sqrt{3}}{2} = \sin\dfrac{\pi}{3}$, donc d’après la formule du sinus, il existe $k \in \mathbb{Z}$ tel que
$$
x = \frac{\pi}{3} + 2k\pi \quad \text{ou} \quad x = \pi - \frac{\pi}{3} + 2k\pi = \frac{2\pi}{3} + 2k\pi.
$$

$$
S_2 = \left\{ \frac{\pi}{3} + 2k\pi\,;\, k \in \mathbb{Z} \right\} \cup \left\{ \frac{2\pi}{3} + 2k\pi\,;\, k \in \mathbb{Z} \right\}
$$

Contrôle : $\sin\dfrac{2\pi}{3} = \sin\!\left(\pi - \dfrac{\pi}{3}\right) = \sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ ✓.

**Partie B**

**3.** L’inégalité est à sens **variable** pour la tangente : on raisonne sur chaque période de longueur $\pi$, en évitant les points de non-définition $\dfrac{\pi}{2}$ et $\dfrac{3\pi}{2}$.

D’abord, les bornes : $\tan x = 1$ pour $x = \dfrac{\pi}{4} + k\pi$, donc dans $[0\,;\,2\pi[$, les bornes utiles sont $\dfrac{\pi}{4}$ et $\pi + \dfrac{\pi}{4} = \dfrac{5\pi}{4}$.

La tangente est **croissante** sur chaque intervalle de définition. Sur $[0\,;\,\dfrac{\pi}{2}[$ : $\tan x \geq 1$ dès $x \geq \dfrac{\pi}{4}$, donc $x \in \left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{2}\right[$.

Sur $\left]\dfrac{\pi}{2}\,;\,\pi\right[$ : la tangente est négative (sinus positif, cosinus négatif), donc elle ne vérifie jamais $\geq 1$.

Sur $\left[\pi\,;\,\dfrac{3\pi}{2}\right[$ : $\tan x \geq 1$ dès $x \geq \dfrac{5\pi}{4}$, donc $x \in \left[\dfrac{5\pi}{4}\,;\,\dfrac{3\pi}{2}\right[$.

Sur $\left]\dfrac{3\pi}{2}\,;\,2\pi\right[$ : la tangente est négative : aucune solution.

Au final :
$$
S_3 = \left[ \frac{\pi}{4}\,;\,\frac{\pi}{2} \right[ \ \cup \ \left[ \frac{5\pi}{4}\,;\,\frac{3\pi}{2} \right[.
$$

Les bornes $\dfrac{\pi}{2}$ et $\dfrac{3\pi}{2}$ sont **exclues** (la tangente y est non définie) ; les bornes $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$ sont **incluses** (l’inégalité est non stricte).

**Partie C**

**4.** Posons $u = \sin x$ : l’équation devient $2u^2 - 3u + 1 = 0$. Le discriminant vaut $\Delta = 9 - 8 = 1$, donc les racines sont
$$
u = \frac{3 \pm 1}{4}, \qquad \text{soit } u = 1 \ \text{ou} \ u = \frac{1}{2}.
$$

Factorisation : $(2u - 1)(u - 1) = 0$, soit
$$
\sin x = 1 \quad \text{ou} \quad \sin x = \frac{1}{2}.
$$

- $\sin x = 1 = \sin\dfrac{\pi}{2}$ : $x = \dfrac{\pi}{2} + 2k\pi$, donc dans $[0\,;\,2\pi[$ : $x = \dfrac{\pi}{2}$.
- $\sin x = \dfrac{1}{2} = \sin\dfrac{\pi}{6}$ : $x = \dfrac{\pi}{6} + 2k\pi$ ou $x = \pi - \dfrac{\pi}{6} + 2k\pi = \dfrac{5\pi}{6} + 2k\pi$ ; dans $[0\,;\,2\pi[$ : $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$.

Les deux valeurs de $u$ appartiennent bien à $[-1\,;\,1]$, donc les deux familles sont légitimes :
$$
S_4 = \left\{ \frac{\pi}{6}\,;\,\frac{\pi}{2}\,;\,\frac{5\pi}{6} \right\}.
$$

Contrôle : $2\sin^2\dfrac{\pi}{6} - 3\sin\dfrac{\pi}{6} + 1 = 2 \times \dfrac{1}{4} - \dfrac{3}{2} + 1 = \dfrac{1}{2} - \dfrac{3}{2} + 1 = 0$ ✓.

:::methode Ce que le correcteur attend
- L’angle remarquable cité avant la solution générale (« car $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ »).
- Les familles complètes avec $k \in \mathbb{Z}$, et le passage à l’intervalle par le **choix de $k$** (ou le balayage des quadrants).
- Pour l’inéquation : bornes ouvertes/fermées justifiées, et $\dfrac{\pi}{2}$, $\dfrac{3\pi}{2}$ toujours exclues.
- Pour l’équation réductible : substitution $u = \sin x$, factorisation, puis **les deux** équations simples résolues.
:::

:::erreur Erreurs qui coûtent des points
1. Écrire seulement $x = \dfrac{2\pi}{3} + 2k\pi$ pour la question 1 : il manque la seconde famille $x = -\dfrac{2\pi}{3} + 2k\pi$.
2. Donner les solutions de l’inéquation en tangente sans exclure les points de non-définition.
3. Oublier un $k \in \mathbb{Z}$, ou conclure sur $\mathbb{R}$ alors que l’intervalle est $[0\,;\,2\pi[$.
4. Résoudre $2u^2 - 3u + 1 = 0$ puis « jeter » une racine sans justifier qu’elle appartient à $[-1\,;\,1]$ (ici les deux y appartiennent).
:::
