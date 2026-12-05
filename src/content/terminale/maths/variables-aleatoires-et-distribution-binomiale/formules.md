## Loi et espérance

:::formule Loi d'une variable discrète
$$
\sum_{i} P(X = x_i) = 1 \qquad (p_i \geq 0)
$$
:::

:::formule Espérance
$$
\mathbb{E}(X) = \sum_{i} x_i\, P(X = x_i)
$$
:::

:::formule Variance et écart-type
$$
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2 \qquad \sigma(X) = \sqrt{\operatorname{Var}(X)}
$$
:::

:::formule Changement d'échelle
$$
\mathbb{E}(aX+b) = a\,\mathbb{E}(X) + b \qquad \operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)
$$
:::

:::remarque Lecture de $\sigma$
$\mathbb{E}(X) \pm \sigma(X)$ donne l'intervalle « naturel » des valeurs de $X$ : un écart-type mesure la dispersion dans l'unité de $X$, la variance dans l'unité carrée.
:::

## Fonction de répartition

:::formule Définition
$$
F(x) = P(X \leq x)
$$
:::

:::formule Propriétés
- $F$ croissante sur $\mathbb{R}$ ;
- $\lim\limits_{x \to -\infty} F(x) = 0$ et $\lim\limits_{x \to +\infty} F(x) = 1$ ;
- $P(a < X \leq b) = F(b) - F(a)$ ;
- $P(X = x_i) = F(x_i) - F(x_i^-)$ (hauteur du saut en $x_i$).
:::

## Épreuve de Bernoulli et loi binomiale

:::formule Loi binomiale
Si $X \sim \mathcal{B}(n\,;\,p)$ :

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}
$$

pour tout entier $k$ tel que $0 \leq k \leq n$.
:::

:::formule Moments de la loi binomiale
$$
\mathbb{E}(X) = n\,p \qquad \operatorname{Var}(X) = n\,p\,(1-p) \qquad \sigma(X) = \sqrt{n\,p\,(1-p)}
$$
:::

:::formule Loi de Bernoulli ($n=1$)
Si $X \sim \mathcal{B}(1\,;\,p)$ alors $\mathbb{E}(X) = p$ et $\operatorname{Var}(X) = p(1-p)$.
:::

:::formule Cas « au moins un succès »
$$
P(X \geq 1) = 1 - P(X = 0) = 1 - (1-p)^n
$$
:::

:::remarque Conditions d'application
La binomiale exige : $n$ répétitions, exactement deux issues, probabilité $p$ **constante**, répétitions **indépendantes** (tirage avec remise ou population très nombreuse). Sinon, modeliser autrement.
:::

## À mémoriser absolument

- $\mathbb{E}(X)$ se calcule toujours en pondérant chaque valeur par sa probabilité.
- $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2 \geq 0$ ; l'écart-type est la racine de la variance.
- $F(x) = P(X \leq x)$ : escalier croissant allant de $0$ à $1$.
- $X \sim \mathcal{B}(n\,;\,p)$ : $\mathbb{E}(X) = np$, $\operatorname{Var}(X) = np(1-p)$.
- « Probabilité d'au moins un succès » → toujours faire $1 - P(\text{aucun succès})$.
