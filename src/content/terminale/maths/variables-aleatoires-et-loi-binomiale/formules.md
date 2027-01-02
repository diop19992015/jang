## Loi et moments

:::formule Loi d'une variable discrète
$$
\sum_{i} P(X = x_i) = 1, \qquad p_i \geq 0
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
\mathbb{E}(aX+b) = a\,\mathbb{E}(X) + b, \qquad \operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)
$$
:::

:::remarque Lecture de $\sigma(X)$
L'écart-type $\sigma(X)$ donne l'ordre de grandeur des écarts des valeurs de $X$ à la moyenne $\mathbb{E}(X)$, dans l'unité de $X$.
:::

## Fonction de répartition

:::formule Définition
$$
F(x) = P(X \leq x)
$$
:::

:::formule Propriétés
- $F$ croissante, $\lim\limits_{x\to-\infty} F(x) = 0$, $\lim\limits_{x\to+\infty} F(x) = 1$ ;
- $P(a < X \leq b) = F(b) - F(a)$ ;
- $P(X \leq x_0) = F(x_0)$ ; $P(X < x_0) = F(x_0) - P(X = x_0)$ ;
- $P(X = x_0) = F(x_0) - F(x_0^-)$ (hauteur du saut).
:::

## Épreuve de Bernoulli et loi binomiale

:::formule Conditions
Deux issues (succès de probabilité $p$ / échec $1-p$), $p$ **constant**, $n$ répétitions **indépendantes**.
:::

:::formule Probabilités de $\mathcal{B}(n\,;\,p)$
$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}, \qquad 0 \leq k \leq n
$$
:::

:::formule Moments de la loi binomiale
$$
\mathbb{E}(X) = n\,p, \qquad \operatorname{Var}(X) = n\,p\,(1-p), \qquad \sigma(X) = \sqrt{n\,p\,(1-p)}
$$
:::

:::formule Probabilités cumulées
$$
P(X \leq k) = \sum_{j=0}^{k} P(X = j), \qquad P(X \geq k) = 1 - P(X \leq k - 1)
$$
:::

:::formule Cas « au moins un succès »
$$
P(X \geq 1) = 1 - P(X = 0) = 1 - (1-p)^n
$$
:::

:::remarque Cas $n = 1$ : loi de Bernoulli
Si $X \sim \mathcal{B}(1\,;\,p)$ alors $\mathbb{E}(X) = p$ et $\operatorname{Var}(X) = p(1-p)$. La somme de $n$ variables de Bernoulli indépendantes de même paramètre $p$ suit $\mathcal{B}(n\,;\,p)$.
:::

:::remarque Avec ou sans remise ?
- **Avec remise** (ou population très nombreuse) : indépendance, $\mathcal{B}(n\,;\,p)$ directement.
- **Sans remise, effectif limité** : tirages non indépendants — la binomiale n'est qu'une approximation, acceptable si $n$ est petit devant l'effectif.
:::

## À mémoriser absolument

- Somme des probabilités d'une loi $= 1$ (contrôle systématique).
- $\mathbb{E}(X) = \sum x_i p_i$ ; $\operatorname{Var}(X) = \mathbb{E}(X^2)-\mathbb{E}(X)^2 \geq 0$ ; $\sigma = \sqrt{\operatorname{Var}}$.
- $X \sim \mathcal{B}(n\,;\,p)$ : $\mathbb{E}(X) = np$, $\operatorname{Var}(X) = np(1-p)$, $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$.
- « Probabilité d'au moins un » → toujours $1 - P(\text{aucun})$.
- $F(x) = P(X \leq x)$ : escalier croissant allant de $0$ à $1$.
