---
titre: Sujet type BAC — Étude de fonction et intégrale (d'après BAC 2026)
difficulte: 3
type: bac
annee: 2026
indices:
  - Commence toujours par l'ensemble de définition : il conditionne toutes les limites.
  - x² l'emporte sur ln x en +∞ ; ln x diverge en 0+.
  - Vérifie toujours que la primitive dérivée redonne bien g avant de conclure.
---

## Énoncé

**Sujet type BAC — Problème (10 points). Séries L.**

On considère la fonction $g$ définie sur $]0\,;+\infty[$ par

$$
g(x) = x^2 - 4 - 4\ln x.
$$

1. Déterminer $D_g$. *(0,5 pt)*
2. Calculer $\lim\limits_{x \to 0^+} g(x)$ puis $\lim\limits_{x \to +\infty} g(x)$. *(2 pt)*
3. Calculer $g'(x)$, puis dresser le tableau de variations de $g$. *(3 pt)*
4. Déterminer une équation de la tangente à la courbe de $g$ au point d'abscisse 1. *(1 pt)*
5. Soit $G$ la fonction définie sur $]0\,;+\infty[$ par

$$
G(x) = \frac{x^3}{3} - 4x\ln x.
$$

   a. Calculer $G'(x)$ ; que représente $G$ pour $g$ ? *(1,5 pt)*
   b. Calculer $\displaystyle\int_1^e g(x)\,\mathrm{d}x$, puis interpréter le signe du résultat. *(2 pt)*

## Solution

**1.** $\ln x$ impose $x > 0$ ; $x^2 - 4$ est définie partout :

$$
D_g = \,]0\,;+\infty[
$$

**2.** En $0^+$ : $x^2 \to 0$, $-4$ est constant et $\ln x \to -\infty$, donc $-4\ln x \to +\infty$ :

$$
\lim_{x \to 0^+} g(x) = 0 - 4 + (+\infty) = +\infty
$$

**Interprétation : l'axe des ordonnées ($x = 0$) est une asymptote verticale ; la courbe monte vers $+\infty$ en suivant l'axe $y$.**

En $+\infty$, $x^2$ l'emporte sur $\ln x$ :

$$
\lim_{x \to +\infty} g(x) = +\infty
$$

**3.** Pour $x > 0$ :

$$
g'(x) = 2x - \frac{4}{x} = \frac{2x^2 - 4}{x} = \frac{2(x - \sqrt{2})(x + \sqrt{2})}{x}
$$

Sur $D_g$ : $x > 0$ et $x + \sqrt{2} > 0$, donc $g'(x)$ a le **signe de $x - \sqrt{2}$**.

$$
\begin{cases}
g'(x) < 0 & \text{sur } \,]0\,;\sqrt{2}[\,,\\[2pt]
g'(x) = 0 & \text{en } x = \sqrt{2}\,,\\[2pt]
g'(x) > 0 & \text{sur } \,]\sqrt{2}\,;+\infty[\,.
\end{cases}
$$

**Tableau de variations :**

| $x$ | $0$ | $]0\,;\sqrt{2}[$ | $\sqrt{2}$ | $]\sqrt{2}\,;+\infty[$ |
| --- | --- | --- | --- | --- |
| $g'(x)$ |  | $-$ | $0$ | $+$ |
| $g(x)$ | $+\infty$ | $\searrow$ | $-2 - 2\ln 2 \approx -3{,}39$ | $\nearrow$ |

Détail de l'abscisse du minimum :

$$
g(\sqrt{2}) = (\sqrt{2})^2 - 4 - 4\ln\sqrt{2} = 2 - 4 - 4 \times \frac{\ln 2}{2} = -2 - 2\ln 2 \approx -3{,}39
$$

**Minimum global : $g(\sqrt{2}) = -2 - 2\ln 2 \approx -3{,}39$.**

Ce minimum est **négatif** et les deux limites aux bornes valent $+\infty$ : la courbe traverse donc l'axe des abscisses en **deux points** (l'un dans $]0\,;\sqrt{2}[$, l'autre dans $]\sqrt{2}\,;+\infty[$).

**4.** Tangente en $x = 1$ :

$$
g(1) = 1 - 4 - 4\ln 1 = -3
$$

$$
g'(1) = 2 \times 1 - \frac{4}{1} = -2
$$

$$
y = g(1) + g'(1)(x - 1) = -3 - 2(x - 1)
$$

$$
\boxed{y = -2x - 1}
$$

**5.a.** Pour $x > 0$ :

$$
G'(x) = \frac{d}{dx}\left(\frac{x^3}{3}\right) - 4\,\frac{d}{dx}(x\ln x) = x^2 - 4\left(\ln x + x \cdot \frac{1}{x}\right)
$$

$$
G'(x) = x^2 - 4\ln x - 4 = g(x)
$$

**$G'(x) = g(x)$ sur $]0\,;+\infty[$ : $G$ est une primitive de $g$ sur $D_g$.**

> Méthode : la dérivée produit de $x\ln x$ donne $(\ln x + 1)$ ; le $-4$ constant disparaît parce que $-4 \times (-1) = +4$ compense $-4$. C'est exactement là que l'on se trompe le plus souvent — d'où l'obligation de **revérifier $G' = g$**.

**5.b.**

$$
\int_1^e g(x)\,\mathrm{d}x = \Big[G(x)\Big]_1^e = G(e) - G(1)
$$

$$
G(e) = \frac{e^3}{3} - 4e\ln e = \frac{e^3}{3} - 4e
$$

$$
G(1) = \frac{1}{3} - 4 \times 1 \times \ln 1 = \frac{1}{3}
$$

$$
\int_1^e g(x)\,\mathrm{d}x = \frac{e^3}{3} - 4e - \frac{1}{3} = \frac{e^3 - 12e - 1}{3}
$$

$$
\boxed{\int_1^e g(x)\,\mathrm{d}x = \frac{e^3 - 12e - 1}{3} \approx \frac{20{,}0855 - 10{,}8731 - 1}{3} \approx -0{,}59}
$$

**Interprétation du signe :** sur $[1\,;e]$, le tableau de variations montre que $g$ décroît jusqu'à $\sqrt{2} \approx 1{,}41$ puis remonte, avec

$$
g(1) = -3, \qquad g(\sqrt{2}) \approx -3{,}39, \qquad g(e) = e^2 - 4 - 4 \approx -0{,}61
$$

**$g$ est négative sur tout $[1\,;e]$, donc l'intégrale doit être négative** : le résultat $\approx -0{,}59$ est cohérent. ✓

L'intégrale vaut l'**aire signée** : ici c'est l'aire entre la courbe et l'axe des abscisses, comptée **négativement** car la courbe est sous l'axe. Sa valeur absolue ($\approx 0{,}59\ \mathrm{cm}^2$ avec l'unité graphique 1 cm) est cette aire.

**Erreurs classiques** : oublier $-4x$ dans la primitive ; écrire $x\ln x$ comme $(\ln x)$ ; conclure « aire positive » sans vérifier le signe de $g$ sur l'intervalle.
