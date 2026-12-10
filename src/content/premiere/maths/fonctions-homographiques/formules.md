## Les fonctions de base

:::formule Définitions
$$
f(x) = \frac{1}{x} \qquad g(x) = \frac{k}{x} \ (k \neq 0) \qquad D = \mathbb{R}^*
$$
:::

:::formule Parité
$$
g(-x) = \frac{k}{-x} = -g(x)
$$

$\dfrac{k}{x}$ est **impaire** : symétrie par rapport à l’origine.
:::

:::formule Signe
$$
\text{signe}\!\left(\frac{k}{x}\right) = \text{signe}(k) \times \text{signe}(x)
$$

Pour $k > 0$ : positif sur $]0\,;\,+\infty[$, négatif sur $]-\infty\,;\,0[$.
:::

## Limites et asymptotes

:::formule Limites en $0$ ($k > 0$)
$$
\lim_{x \to 0^+} \frac{k}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{k}{x} = -\infty
$$

Pour $k < 0$ : $-\infty$ à droite, $+\infty$ à gauche.
:::

:::formule Limites à l’infini
$$
\lim_{x \to +\infty} \frac{k}{x} = 0 \qquad \lim_{x \to -\infty} \frac{k}{x} = 0
$$
:::

:::formule Asymptotes de $\dfrac{k}{x}$
| Type | Équation | Justification |
| --- | --- | --- |
| Verticale | $x = 0$ | $\lim_{x \to 0^\pm} = \pm\infty$ |
| Horizontale | $y = 0$ | $\lim_{x \to \pm\infty} = 0$ |
:::

:::remarque Forme générale $\dfrac{k}{x - a} + b$
Asymptotes $x = a$ (verticale) et $y = b$ (horizontale). Elle suffit à étudier toutes les fonctions $\dfrac{ax + b}{cx + d}$ après division euclidienne.
:::

## Dérivée et variations

:::formule Dérivée
$$
\left(\frac{k}{x}\right)' = -\frac{k}{x^2}
$$

Le signe de la dérivée est l’opposé de celui de $k$ : constant sur chaque branche.
:::

:::formule Tableau de variations ($k > 0$)
| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ |  | $-$ | $\Vert$ | $-$ |  |
| $f(x)$ | $0$ | $\searrow$ | $-\infty \Vert +\infty$ | $\searrow$ | $0$ |
:::

:::remarque Interdiction de la formulation globale
On ne peut **pas** dire « $f$ est décroissante sur $\mathbb{R}^*$ » : $f(-1) < f(1)$ le contredirait. Toujours écrire « sur $]-\infty\,;\,0[$ **et** sur $]0\,;\,+\infty[$ ».
:::

## Équations et inéquations

:::formule Équations
$$
\frac{k}{x} = c \iff x = \frac{k}{c} \ (c \neq 0) \qquad \frac{k}{x} = 0 : \text{ aucune solution}
$$
:::

:::methode Inéquation avec quotient
1. Tout ramener à $\dfrac{N(x)}{D(x)}$ devant $0$ (jamais multiplier par $x$ sans connaître son signe).
2. Tableau de signes de $N$ et $D$.
3. Lire les intervalles : bornes **exclues** si le signe est strict, et toujours $D(x) \neq 0$.
:::

:::formule Exemple
$$
\frac{2}{x} \geq 1 \iff \frac{2 - x}{x} \geq 0 \iff x \in \,]0\,;\,2]
$$

Le quotient est positif quand numérateur et dénominateur ont le même signe : $x > 0$ et $2 - x \geq 0$.
:::

:::remarque Repère à l’œil
Pour $k > 0$, la courbe de $\dfrac{k}{x}$ passe par les points $(1\,;\,k)$ et $(k\,;\,1)$ : ce sont des repères utiles pour un tracé rapide au BAC.
:::
