---
titre: Limites
accroche: Limite à droite, à gauche, à l’infini · Opérations et formes indéterminées
series: S2, S4, S5
ordre: 36
duree: 45
demo: false
objectifs:
  - Limite à droite, à gauche, à l’infini
  - Opérations et formes indéterminées
---

:::remarque À quoi ça sert au BAC ?
Les limites sont le socle de l'analyse au BAC : elles servent à étudier l'allure d'une courbe aux bornes, à construire un tableau de variations, à justifier une asymptote et à prouver la convergence des suites. Dans les sujets de Première, une question de limite apparaît presque toujours (souvent dans une étude de fonction ou une suite), notée 1 à 3 points. Maîtriser les opérations et reconnaître les formes indéterminées fait gagner ces points rapidement.

:::

## Limite en un point

:::definition Limites à droite et à gauche
Soit $f$ définie au voisinage de $a$ (sans nécessairement être définie en $a$).

- $\lim\limits_{x \to a^-} f(x) = \ell$ : quand $x$ tend vers $a$ **par des valeurs inférieures** à $a$ ;
- $\lim\limits_{x \to a^+} f(x) = \ell$ : quand $x$ tend vers $a$ **par des valeurs supérieures** à $a$.

La limite en $a$ **existe et vaut $\ell$** si et seulement si les deux limites latérales existent et valent $\ell$.
:::

:::exemple Limites latérales de $\dfrac{1}{x}$
$$
\lim_{x \to 0^-} \frac{1}{x} = -\infty \qquad \lim_{x \to 0^+} \frac{1}{x} = +\infty
$$
Les deux limites latérales diffèrent (et sont infinies) : $\lim\limits_{x \to 0} \dfrac{1}{x}$ **n'existe pas**.
:::

:::formule Limites usuelles
$$
\lim_{x \to a} c = c \qquad \lim_{x \to a} x = a \qquad \lim_{x \to +\infty} \frac{1}{x} = 0 \qquad \lim_{x \to a} x^n = a^n
$$

$$
\lim_{x \to 0^+} \ln x = -\infty \qquad \lim_{x \to +\infty} \ln x = +\infty \qquad \lim_{x \to a} \sqrt{x} = \sqrt{a} \ (a \geq 0)
$$
:::

## Limite à l'infini

:::formule Limites de $x^n$ à l'infini
$$
\lim_{x \to +\infty} x^n = +\infty \ (n \geq 1) \qquad \lim_{x \to -\infty} x^n = \pm\infty \text{ selon la parité de } n
$$

- $n$ **impair** : $x^n \to -\infty$ quand $x \to -\infty$ (ex. $x^3$) ;
- $n$ **pair** : $x^n \to +\infty$ dans les deux cas (ex. $x^2$).
:::

:::formule Rapports de polynômes
Pour $P$ et $Q$ des polynômes non nuls :
$$
\deg P < \deg Q \ \Rightarrow \ \lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = 0
$$
$$
\deg P = \deg Q \ \Rightarrow \ \lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = \frac{a_n}{b_m} \ (\text{rapport des coefficients principaux})
$$
$$
\deg P > \deg Q \ \Rightarrow \ \lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = \pm\infty \ (\text{signe selon les degrés})
$$
:::

:::methode Méthode : diviser par la plus grande puissance
Écrire $P(x) = a_n x^n + \dots$ et diviser numérateur et dénominateur par $x^{\max(\deg P\,;\,\deg Q)}$, puis utiliser $\dfrac{1}{x^k} \to 0$.

*Exemple :* $\dfrac{3x^2 + 1}{x^2 - 5} = \dfrac{3 + \frac{1}{x^2}}{1 - \frac{5}{x^2}} \to \dfrac{3}{1} = 3$.
:::

:::exemple $\lim\limits_{x \to +\infty} \dfrac{2x + 1}{x - 3}$
Divisons par $x$ : $\dfrac{2 + \frac{1}{x}}{1 - \frac{3}{x}} \to \dfrac{2 + 0}{1 - 0} = 2$. La droite $y = 2$ est asymptote horizontale.
:::

:::erreur Erreurs classiques
1. Écrire « $+\infty$ sur $-\infty = 0$ » : c'est une **forme indéterminée**, pas un résultat.
2. Oublier le signe de $x^n$ quand $x \to -\infty$ (pair/impair).
3. Donner la limite à l'infini d'un rapport sans comparer les **degrés**.
:::

## Opérations sur les limites

:::formule Règles
Si $\lim f = \ell$ et $\lim g = m$ (limites finies) :
$$
\lim (f + g) = \ell + m \qquad \lim (f \times g) = \ell \times m \qquad \lim \frac{f}{g} = \frac{\ell}{m} \ (m \neq 0)
$$
$$
\lim (f^n) = \ell^n \qquad \lim \sqrt{f} = \sqrt{\ell} \ (\ell \geq 0)
$$
:::

:::remarque Attention aux formes non utilisables
- $\ell + (+\infty)$ : utile si $\ell$ finie (cela donne $+\infty$) ;
- $\dfrac{\ell}{0}$ : n'est pas une division, regarder le signe du dénominateur ($\dfrac{2}{0^+} = +\infty$) ;
- $(+\infty) - (+\infty)$, $\dfrac{+\infty}{+\infty}$, $0 \times \infty$, $0^0$, $1^{+\infty}$ : **formes indéterminées**, nécessitent un calcul préalable.
:::

## Formes indéterminées

:::methode Traiter $\dfrac{0}{0}$ : factoriser ou simplifier
Quand numérateur et dénominateur s'annulent en $a$ : **factoriser** et simplifier par le facteur nul.

*Exemple :* $\lim\limits_{x \to 1} \dfrac{x^2 - 1}{x - 1} = \lim\limits_{x \to 1} \dfrac{(x-1)(x+1)}{x-1} = \lim\limits_{x \to 1} (x + 1) = 2$.
:::

:::methode Traiter $+\infty - +\infty$ : mettre sur le même dénominateur
*Exemple :*
$$
\lim_{x \to 1^+} \left(\frac{1}{x - 1} - \frac{1}{\ln x}\right)
$$
on met sur commun et on factorise le numérateur, ou on utilise un équivalent.

:::

:::formule Équivalents utiles (privilégiés)
Quand $x \to 0$ :
$$
\sin x \sim x \qquad \ln(1 + x) \sim x \qquad e^x - 1 \sim x \qquad \sqrt{1 + x} - 1 \sim \frac{x}{2}
$$

Quand $x \to +\infty$ : $\ln x \ll x \ll e^x$ (croissances comparées : le logarithme est très lent, l'exponentielle très rapide).
:::

:::exemple Limite avec équivalent
$$
\lim_{x \to 0} \frac{\sin 3x}{x} = \lim_{x \to 0} \frac{3x}{x} = 3 \qquad (\text{car } \sin 3x \sim 3x \text{ quand } x \to 0)
$$
:::

:::piege $\lim \sin \dfrac{1}{x}$ n'existe pas
Quand $x \to 0$, $\dfrac{1}{x}$ oscille à l'infini : $\sin \dfrac{1}{x}$ prend toutes les valeurs de $[-1\,;1]$ sans se fixer. Attention aussi : $\lim\limits_{x \to +\infty} \sin x$ n'existe pas non plus (oscillation).
:::

## Ce qu'il faut retenir

- $\lim\limits_{x \to a} f = \ell \iff$ les deux limites latérales existent et valent $\ell$.
- À l'infini : comparer les **degrés** pour un rapport de polynômes ; $\dfrac{1}{x^k} \to 0$.
- Opérations possibles seulement si les limites sont **finies** (et le dénominateur non nul).
- Formes indéterminées : $\dfrac{0}{0}$ → factoriser ; $\dfrac{\infty}{\infty}$ et $\infty - \infty$ → simplifier ; produits $0 \times \infty$ → ramener à un quotient.
- Équivalents : $\sin x \sim x$, $\ln(1+x) \sim x$, $e^x - 1 \sim x$ en $0$.
- Signe des limites infinies : $+\infty$ ou $-\infty$ selon le signe du numérateur et du dénominateur ($\dfrac{c}{0^+}$).
