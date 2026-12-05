## Limites en un point

:::formule Définition des limites latérales
$$
\lim_{x \to a} f(x) = \ell \iff \lim_{x \to a^-} f(x) = \ell \ \text{et} \ \lim_{x \to a^+} f(x) = \ell
$$
:::

:::formule Limites usuelles
| Fonction | Limite |
| --- | --- |
| $c$ (constante) | $c$ |
| $x^n$ | $a^n$ en $a$ |
| $\dfrac{1}{x}$ en $0$ | $-\infty$ à gauche, $+\infty$ à droite |
| $\ln x$ en $0^+$ | $-\infty$ |
| $\sqrt{x}$ en $0^+$ | $0$ |
| $\sin x$ en $0$ | $0$ |
:::

:::remarque Signes des limites infinies
Face à $\dfrac{c}{0}$ : construire un tableau de signes du dénominateur. Ex. : $\dfrac{7}{x - 3} \to +\infty$ si $x \to 3^+$ (dénominateur $0^+$) et $-\infty$ si $x \to 3^-$.
:::

## Limites à l’infini

:::formule Puissances
$$
\lim_{x \to +\infty} x^n = +\infty \ (n \geq 1)
$$

- $x \to -\infty$ et $n$ **pair** : $x^n \to +\infty$ ;
- $x \to -\infty$ et $n$ **impair** : $x^n \to -\infty$.
:::

:::formule Rapport de polynômes
$$
\deg P < \deg Q \Rightarrow 0 \qquad \deg P = \deg Q \Rightarrow \frac{a_n}{b_m} \qquad \deg P > \deg Q \Rightarrow \pm\infty
$$
:::

:::formule Exemples
$$
\lim_{x \to +\infty} \frac{3x^2 + 1}{x^2 - 5} = 3 \qquad \lim_{x \to +\infty} \frac{2x + 1}{x^2 - 3} = 0 \qquad \lim_{x \to +\infty} \frac{x^3 + 1}{x - 2} = +\infty
$$
:::

:::formule Logarithme et exponentielle à l’infini
$$
\lim_{x \to +\infty} \ln x = +\infty \qquad \lim_{x \to +\infty} e^x = +\infty
$$

Croissances comparées ($x \to +\infty$) : $\ln x \ll x \ll e^x$.
:::

## Opérations

:::formule Règles (limites finies)
$$
\lim(f \pm g) = \ell \pm m \qquad \lim(f \cdot g) = \ell \cdot m \qquad \lim \frac{f}{g} = \frac{\ell}{m} \ (m \neq 0)
$$

$$
\lim(f^n) = \ell^n \qquad \lim\sqrt{f} = \sqrt{\ell} \ (\ell \geq 0)
$$
:::

:::remarque Ce qui n’est PAS une règle
- $(+\infty) + (+\infty) = +\infty$ : oui (utile) ;
- $(+\infty) - (+\infty)$ : **indéterminé** ;
- $\dfrac{+\infty}{+\infty}$ et $\dfrac{0}{0}$ : **indéterminé** ;
- $0 \times (+\infty)$ : **indéterminé**.
:::

## Formes indéterminées

:::formule $\dfrac{0}{0}$ : factoriser
$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x-1)(x+1)}{x-1} = \lim_{x \to 1} (x+1) = 2
$$
:::

:::formule $\dfrac{\infty}{\infty}$ : diviser par la plus grande puissance
$$
\lim_{x \to +\infty} \frac{4x^2 + 5}{2x^2 - 1} = \lim_{x \to +\infty} \frac{4 + \frac{5}{x^2}}{2 - \frac{1}{x^2}} = \frac{4}{2} = 2
$$
:::

:::formule $\infty - \infty$ : commun dénominateur
$$
\lim_{x \to 0^+} \left(\frac{1}{x} - \frac{1}{e^x - 1}\right) \text{ : mettre sur commun et factoriser le numérateur.}
$$
:::

:::formule Équivalents ($x \to 0$)
$$
\boxed{\sin x \sim x \qquad \ln(1+x) \sim x \qquad e^x - 1 \sim x \qquad \sqrt{1+x} - 1 \sim \frac{x}{2}}
$$

Ex. : $\lim\limits_{x \to 0} \dfrac{\ln(1+x)}{x} = 1$ et $\lim\limits_{x \to 0} \dfrac{\sin 5x}{x} = 5$.
:::

:::remarque Limite n’existe pas
$\lim\limits_{x \to 0} \sin \dfrac{1}{x}$ et $\lim\limits_{x \to +\infty} \sin x$ **n’existent pas** : oscillation entre $-1$ et $1$.
:::
