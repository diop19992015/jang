---
titre: Sujet type BAC — Étude de fonction à asymptote oblique (d'après BAC 2025)
difficulte: 3
type: bac
annee: 2025
indices:
  - Pour la limite en −∞, écris f(x) − (−x − 1) et retrouve eˣ.
  - eˣ − 1 change de signe en x = 0 : c'est toute la clé des variations.
  - La tangente en 0 est l'axe des abscisses : vérifie-la par le calcul.
---

## Énoncé

**Sujet type BAC — Problème (10 points).**

Soit la fonction numérique f définie par
$$
f(x) = e^x - x - 1
$$
et $(C_f)$ sa courbe représentative dans un repère orthonormé $(O\,;\,\vec{i}\,;\,\vec{j})$ d'unité graphique 1 cm.

1. Donner l'ensemble de définition $D_f$ et calculer $\displaystyle\lim_{x \to -\infty} f(x)$. **(0,5 point)**
2. Montrer que la droite $(D) : y = -x - 1$ est une asymptote oblique de $(C_f)$ à $-\infty$, puis étudier la position de $(C_f)$ par rapport à $(D)$. **(2 points)**
3. Calculer $\displaystyle\lim_{x \to +\infty} f(x)$ et $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x}$. **(1 point)**
4. Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de f. **(2 points)**
5. Donner une équation de la tangente (T) à $(C_f)$ au point d'abscisse $x = 0$. **(1 point)**
6. Soit F la primitive de f telle que $F(0) = 0$.
   a. Déterminer F. **(1 point)**
   b. Calculer en $\text{cm}^2$ l'aire $\mathcal{A}$ du domaine délimité par $(C_f)$, l'axe des abscisses et les droites $x = 0$ et $x = 1$. **(1,5 point)**
7. Tracer soigneusement $(D)$, (T) et $(C_f)$. **(1 point)**

## Solution

**1.** Aucune restriction : $D_f = \mathbb{R}$.

$$
\lim_{x \to -\infty} (e^x - x - 1) = 0 - (-\infty) - 1 = +\infty
$$

**Réponse : $D_f = \mathbb{R}$ et $\displaystyle\lim_{x \to -\infty} f(x) = +\infty$.**

**2.** Asymptote oblique : on calcule $f(x) - (-x - 1)$ :

$$
f(x) - (-x - 1) = e^x - x - 1 + x + 1 = e^x \xrightarrow[x \to -\infty]{} 0
$$

Donc

$$
\lim_{x \to -\infty} \big[f(x) - (-x-1)\big] = 0,
$$

ce qui prouve que **$(D) : y = -x - 1$ est une asymptote oblique de $(C_f)$ en $-\infty$.**

Position : pour tout réel x, $e^x > 0$, donc

$$
f(x) - (-x - 1) = e^x > 0 \iff f(x) > -x - 1.
$$

**La courbe $(C_f)$ est strictement au-dessus de la droite $(D)$ partout** (elle ne la touche jamais, elle s'en approche seulement à $-\infty$).

**3.**

$$
\lim_{x \to +\infty} (e^x - x - 1) = +\infty
$$

(car $e^x$ l'emporte sur x). Et

$$
\lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \left(\frac{e^x}{x} - 1 - \frac{1}{x}\right) = +\infty - 1 - 0 = +\infty
$$

(car $\lim_{x \to +\infty} e^x/x = +\infty$). **$(C_f)$ n'a donc pas d'asymptote oblique à $+\infty$** : elle s'écarte de toute droite passant par l'origine.

**4.**

$$
f'(x) = e^x - 1
$$

- $f'(x) > 0 \iff e^x > 1 \iff x > 0$ ;
- $f'(x) = 0 \iff x = 0$ ;
- $f'(x) < 0 \iff x < 0$.

Tableau de variations :

| $x$ | $-\infty$ | $]-\infty\,;0[$ | $0$ | $]0\,;+\infty[$ | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ |  | $-$ | $0$ | $+$ |  |
| $f(x)$ | $+\infty$ | $\searrow$ | $f(0) = 0$ | $\nearrow$ | $+\infty$ |

**Minimum global : $f(0) = 0$** — la courbe ne descend jamais sous l'axe des abscisses.

**5.** Tangente en $x = 0$ :

$$
f(0) = 1 - 0 - 1 = 0, \qquad f'(0) = e^0 - 1 = 0
$$

$$
y = 0 + 0 \cdot (x - 0) \iff \boxed{y = 0}
$$

**La tangente (T) est l'axe des abscisses** : $(C_f)$ le touche en l'origine et reste au-dessus.

**6.a.** $F'(x) = e^x - x - 1$ et $F(0) = 0$ :

$$
F(x) = e^x - \frac{x^2}{2} - x + K, \qquad F(0) = 1 + K = 0 \Rightarrow K = -1
$$

$$
\boxed{F(x) = e^x - \frac{x^2}{2} - x - 1}
$$

**6.b.** Sur $[0\,;1]$, $f(x) \geqslant 0$ (minimum en 0) : l'aire est l'intégrale.

$$
\mathcal{A} = \int_0^1 f(x)\,\mathrm{d}x = \Big[F(x)\Big]_0^1 = F(1) - F(0)
$$

$$
F(1) = e - \frac{1}{2} - 1 - 1 = e - \frac{5}{2}, \qquad F(0) = 0
$$

$$
\mathcal{A} = e - \frac{5}{2} \approx 2{,}718 - 2{,}5 = 0{,}218
$$

$$
\boxed{\mathcal{A} = e - \frac{5}{2} \approx 0{,}22\ \text{cm}^2}
$$

(Le nombre $e - \tfrac52 \approx 0{,}218$ est positif, ce qui confirme que la courbe est bien au-dessus de l'axe sur cet intervalle.)

**7. Tracé** (unité 1 cm) :

- asymptote oblique $y = -x - 1$ en pointillés, traversant l'axe des ordonnées en $-1$ et l'axe des abscisses en $-1$ ;
- courbe au-dessus de cette droite, décroissante à $-\infty$ puis croissante ;
- point de contact $O(0\,;\,0)$ avec l'axe des abscisses (tangente horizontale) ;
- montée rapide vers $+\infty$ à droite, sans asymptote oblique.

> **Point de vigilance** — le couple « tangente horizontale en 0 » + « asymptote oblique $y = -x - 1$ à $-\infty$ » est facile à confondre : la tangente touche la courbe en un point, l'asymptote ne fait que l'accompagner à l'infini. Exige-toi de **justifier** l'asymptote par un calcul de limite de $f(x) - (-x-1)$ : une affirmation seule ne vaut pas le point.
