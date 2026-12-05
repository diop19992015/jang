---
titre: Asymptotes, parité et étude simple
difficulte: 1
type: entrainement
indices:
  - Le domaine d’une rationnelle exclut les racines du dénominateur ; simplifie d’abord les facteurs communs pour repérer les trous.
  - Asymptote horizontale : rapport des coefficients dominants quand les degrés sont égaux.
  - Parité : calcule $f(-x)$ et compare à $f(x)$ et $-f(x)$, après avoir vérifié que $D_f$ est symétrique.
  - Pour $\sqrt{x - 4}$, la borne $4$ est incluse et la limite en $4$ est finie : ce n’est pas une asymptote.
---

## Énoncé

1. Soit $f$ définie sur $\mathbb{R} \setminus \{3\}$ par
$$
f(x) = \frac{2x + 1}{x - 3}.
$$
a) Donner $\lim_{x \to 3^-} f(x)$ et $\lim_{x \to 3^+} f(x)$.
b) Donner l’asymptote verticale et l’asymptote horizontale de $\mathcal{C}_f$, avec la justification de cette dernière.

2. Soit $g$ définie sur $\mathbb{R}$ par $g(x) = x^3 - 3x$. Montrer que $g$ est impaire et préciser ce que cela signifie pour la courbe $\mathcal{C}_g$.

3. Soit $h$ définie sur $\mathbb{R} \setminus \{3\}$ par
$$
h(x) = \frac{x^2 - 9}{x - 3}.
$$
Simplifier l’expression de $h$, puis dire si $\mathcal{C}_h$ admet une asymptote verticale en $3$.

4. Soit $k$ définie sur $[4\,;\,+\infty[$ par
$$
k(x) = \sqrt{x - 4} + 2.
$$
Donner le domaine (vérifié), $\lim_{x \to 4^+} k(x)$, et dire si $x = 4$ est une asymptote verticale. Préciser le sens de variation de $k$.

## Solution

**1.**

a) En $x = 3$, le numérateur vaut $2 \times 3 + 1 = 7 \neq 0$ : c’est un pôle. Le facteur $x - 3$ change de signe en $3$, donc
$$
\lim_{x \to 3^-} \frac{2x + 1}{x - 3} = -\infty \qquad \text{et} \qquad
\lim_{x \to 3^+} \frac{2x + 1}{x - 3} = +\infty,
$$
car le numérateur reste positif ($\approx 7$) et le dénominateur passe de valeurs négatives à positives.

b) Ces limites étant infinies, $x = 3$ est une **asymptote verticale**.

Aux infinis, les degrés sont égaux ($1$) : la limite est le rapport des coefficients dominants :
$$
\lim_{x \to \pm\infty} f(x) = \lim_{x \to \pm\infty} \frac{2x + 1}{x - 3} = \lim_{x \to \pm\infty} \frac{2 + \frac{1}{x}}{1 - \frac{3}{x}} = 2.
$$

Donc $y = 2$ est une **asymptote horizontale** (des deux côtés).

**2.** Le domaine $\mathbb{R}$ est symétrique par rapport à $0$, et pour tout $x \in \mathbb{R}$ :
$$
g(-x) = (-x)^3 - 3(-x) = -x^3 + 3x = -(x^3 - 3x) = -g(x).
$$

Donc $g$ est **impaire** : la courbe $\mathcal{C}_g$ est **symétrique par rapport à l’origine** — si le point $(a\,;\,g(a))$ appartient à la courbe, le point $(-a\,;\,-g(a))$ lui appartient aussi. Par exemple $g(2) = 8 - 6 = 2$ et $g(-2) = -8 + 6 = -2$ ✓.

**3.** Pour $x \neq 3$ :
$$
h(x) = \frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3} = x + 3.
$$

Le facteur $x - 3$ s’annule **aussi** au numérateur : le point d’abscisse $3$ est **exclu** du domaine, mais la limite en $3$ est finie :
$$
\lim_{x \to 3} h(x) = 3 + 3 = 6.
$$

Donc $x = 3$ n’est **pas** une asymptote verticale : c’est un **trou**, le point $(3\,;\,6)$ manquant à la droite $y = x + 3$.

**4.** Le domaine est $\{x \mid x - 4 \geq 0\} = [4\,;\,+\infty[$, qui est exactement celui donné (borne $4$ **incluse**).

$$
\lim_{x \to 4^+} k(x) = \sqrt{0} + 2 = 2 = k(4).
$$

Cette limite est **finie** : $x = 4$ n’est donc **pas** une asymptote verticale — la courbe **rencontre** le point $(4\,;\,2)$.

Enfin, $k'(x) = \dfrac{1}{2\sqrt{x - 4}} > 0$ sur $]4\,;\,+\infty[$ : $k$ est **strictement croissante** sur $[4\,;\,+\infty[$, de $2$ vers $+\infty$ (car $\sqrt{x - 4} \to +\infty$).

:::remarque Le réflexe « pôle ou trou »
Avant de déclarer une asymptote verticale, factorise numérateur **et** dénominateur : si le facteur est commun, c’est un trou ; s’il reste seul au dénominateur, c’est un pôle, donc une asymptote. Ce raisonnement est attendu au BAC.
:::
