---
titre: Sujet type BAC — Étude de fonction et aire par primitive (d'après BAC 2024)
difficulte: 3
type: bac
annee: 2024
indices:
  - Le domaine contient toujours ln x : commence par poser x > 0.
  - Le signe de f' vient de (2 − ln x) : le dénominateur x² est toujours positif.
  - Pour l'aire, choisis un intervalle où f ne change pas de signe.
---

## Énoncé

**Sujet type BAC — Problème (10 points).**

Soit la fonction numérique f de la variable réelle x définie par
$$
f(x) = \frac{\ln x - 1}{x}
$$
et $(C_f)$ sa courbe représentative dans un repère orthonormé $(O\,;\,\vec{i}\,;\,\vec{j})$ d'unité graphique 1 cm.

1. Déterminer l'ensemble de définition $D_f$, puis calculer $\displaystyle\lim_{x \to 0^+} f(x)$ et $\displaystyle\lim_{x \to +\infty} f(x)$. **(2 points)**
2. Montrer que pour tout $x > 0$,
$$
f'(x) = \frac{2 - \ln x}{x^2},
$$
puis dresser le tableau de variations de f. **(2 points)**
3. Déterminer les points d'intersection de $(C_f)$ avec l'axe des abscisses. **(1 point)**
4. Donner une équation de la tangente (T) à $(C_f)$ au point d'abscisse $x = e$. **(1 point)**
5. Soit la fonction F définie par
$$
F(x) = \frac{1}{2}(\ln x)^2 - \ln x.
$$
   a. Montrer que F est une primitive de f sur $]0\,;+\infty[$. **(1 point)**
   b. Calculer en $\text{cm}^2$ l'aire $\mathcal{A}$ du domaine délimité par $(C_f)$, l'axe des abscisses et les droites $x = e$ et $x = e^2$. **(1 point)**
6. Tracer soigneusement la courbe $(C_f)$ et la tangente (T). **(2 points)**

## Solution

**1.** $\ln x$ impose $x > 0$ et le dénominateur ne s'annule pas sur $]0\,;+\infty[$ :

$$
D_f = \,]0\,;+\infty[
$$

Comme $\ln x \to -\infty$ quand $x \to 0^+$ : $\ln x - 1 \to -\infty$ et $x \to 0^+$, donc

$$
\lim_{x \to 0^+} f(x) = -\infty
$$

Et, $\ln x$ croissant moins vite que x :

$$
\lim_{x \to +\infty} \frac{\ln x - 1}{x} = 0
$$

La limite vaut $0$ ; de plus, pour $x > e$, $\ln x - 1 > 0$, donc la courbe s'approche de l'axe par le haut : **l'axe des abscisses est une asymptote horizontale à $+\infty$, et $x = 0$ est une asymptote verticale.**

**2.** Quotient de deux dérivables sur $]0\,;+\infty[$ :

$$
f'(x) = \frac{\dfrac{1}{x} \cdot x - (\ln x - 1) \cdot 1}{x^2} = \frac{1 - \ln x + 1}{x^2} = \frac{2 - \ln x}{x^2}
$$

Signe : $x^2 > 0$ sur $D_f$, donc le signe est celui de $2 - \ln x$ :

- $2 - \ln x > 0 \iff \ln x < 2 \iff x < e^2$ ;
- $2 - \ln x = 0 \iff x = e^2$ ;
- $2 - \ln x < 0 \iff x > e^2$.

Tableau de variations :

| $x$ | $0$ | $]0\,;e^2[$ | $e^2$ | $]e^2\,;+\infty[$ |
| --- | --- | --- | --- | --- |
| $f'(x)$ |  | $+$ | $0$ | $-$ |
| $f(x)$ | $-\infty$ | $\nearrow$ | $f(e^2) = \dfrac{1}{e^2} \approx 0{,}135$ | $\searrow$ |

avec $f(e^2) = \dfrac{\ln(e^2) - 1}{e^2} = \dfrac{2-1}{e^2} = \dfrac{1}{e^2}$.

**Maximum en $x = e^2$ : $f(e^2) = \dfrac{1}{e^2}$.**

**3.** $f(x) = 0$ :

$$
\frac{\ln x - 1}{x} = 0 \iff \ln x = 1 \iff x = e
$$

$$
\boxed{\text{Le point d'intersection est } A(e\,;\,0) \approx (2{,}72\,;\,0)}
$$

**4.** Tangente en $x = e$ :

$$
f(e) = 0, \qquad f'(e) = \frac{2 - \ln e}{e^2} = \frac{1}{e^2}
$$

$$
y = f(e) + f'(e)(x - e) \iff \boxed{y = \frac{1}{e^2}(x - e)}
$$

**5.a.** Pour $x > 0$ :

$$
F'(x) = \frac{1}{2} \cdot 2\ln x \cdot \frac{1}{x} - \frac{1}{x} = \frac{\ln x - 1}{x} = f(x)
$$

**F est une primitive de f sur $]0\,;+\infty[$.**

**5.b.** Sur $[e\,;e^2]$, on a $\ln x \geqslant 1$ donc $f(x) \geqslant 0$ : l'aire est donnée directement par l'intégrale.

$$
\mathcal{A} = \int_e^{e^2} f(x)\,\mathrm{d}x = \Big[F(x)\Big]_e^{e^2} = F(e^2) - F(e)
$$

$$
F(e^2) = \frac{1}{2}(\ln e^2)^2 - \ln e^2 = \frac{1}{2} \cdot 4 - 2 = 0, \qquad F(e) = \frac{1}{2} \cdot 1 - 1 = -\frac{1}{2}
$$

$$
\boxed{\mathcal{A} = 0 - \left(-\frac{1}{2}\right) = \frac{1}{2} = 0{,}5\ \text{cm}^2}
$$

**Réponse finale : $\mathcal{A} = 0{,}5\ \text{cm}^2$** (unité graphique 1 cm).

**6. Tracé.** Repères à respecter :

- asymptote verticale $x = 0$ (la courbe part vers $-\infty$) ;
- montée jusqu'au maximum $B(e^2\,;\,1/e^2) \approx (7{,}39\,;\,0{,}14)$ ;
- décroissance vers l'axe des abscisses qu'elle ne franchit plus (asymptote horizontale $y = 0$) ;
- passage par le point $A(e\,;\,0) \approx (2{,}72\,;\,0)$ ;
- tangente (T) d'équation $y = \frac{1}{e^2}(x - e)$, qui touche la courbe en A et la coupe en $x = 0$ (y entre $-1/e \approx -0{,}37$ et A).

> **Point de vigilance** — l'aire entre $x = 1$ et $x = e^2$ serait **nulle en valeur algébrique** (f change de signe en $x = e$) : c'est pourquoi le sujet choisit l'intervalle $[e\,;e^2]$, où $f \geqslant 0$. Si l'on te demande une aire sur un intervalle où la fonction change de signe, il faut découper l'intervalle en deux et sommer les deux aires.
