---
titre: Variables aléatoires et distribution binomiale
accroche: Loi, espérance, variance, écart-type · Fonction de répartition · Épreuve de Bernoulli et loi binomiale
series: S1, S3, STIDD
ordre: 15
duree: 45
demo: false
statut: publie
objectifs:
  - Loi, espérance, variance, écart-type
  - Fonction de répartition
  - Épreuve de Bernoulli et loi binomiale
partie: Probabilités
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Loi d'une variable discrète
Le tableau $(x_i\,;\,p_i)$ des valeurs de $X$ avec $p_i = P(X = x_i) \geq 0$ et

$$
\sum_{i} p_i = 1.
$$
:::

:::formule Espérance, variance, écart-type
$$
\mathbb{E}(X) = \sum_{i} x_i\,p_i, \qquad
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2, \qquad
\sigma(X) = \sqrt{\operatorname{Var}(X)}.
$$

Propriétés : $\mathbb{E}(aX+b) = a\mathbb{E}(X)+b$ et $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$.
:::

:::formule Fonction de répartition
$$
F(x) = P(X \leq x)
$$

$F$ est croissante, $\lim_{x\to-\infty}F(x)=0$, $\lim_{x\to+\infty}F(x)=1$, et $P(a < X \leq b) = F(b) - F(a)$.
:::

:::formule Loi binomiale
Si $X \sim \mathcal{B}(n\,;\,p)$ (nombre de succès en $n$ épreuves de Bernoulli indépendantes) :

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k} \quad (0 \leq k \leq n),
$$

$$
\mathbb{E}(X) = n\,p, \qquad \operatorname{Var}(X) = n\,p\,(1-p), \qquad \sigma(X) = \sqrt{n\,p\,(1-p)}.
$$
:::

## Méthode express

1. **Construire la loi** : lister les issues, associer les valeurs de $X$, calculer chaque probabilité, vérifier que la somme vaut $1$.
2. **Calculer $\mathbb{E}(X)$ et $\operatorname{Var}(X)$** : faire un tableau $(x_i\,;\,p_i\,;\,x_ip_i\,;\,x_i^2p_i)$ puis sommer les colonnes.
3. **Identifier la binomiale** : $n$ répétitions, deux issues, $p$ constant, indépendance → $X \sim \mathcal{B}(n\,;\,p)$.
4. **Calculer $P(X=k)$** : appliquer $\binom{n}{k}p^k(1-p)^{n-k}$ et vérifier l'ordre de grandeur (la somme des $P$ vaut $1$).
5. **Traiter « au moins un »** : $P(X \geq 1) = 1 - P(X = 0)$, toujours par le complémentaire.
6. **Lire $F$** : escalier croissant ; $P(X \leq k) = F(k)$, $P(X < k) = F(k) - P(X=k)$.

:::erreur Les erreurs qui coûtent des points
- Oublier $\binom{n}{k}$ dans $P(X=k)$ ou mal calculer $n!/(k!(n-k)!)$.
- Appliquer la binomiale à un tirage sans remise dans un petit effectif (les tirages ne sont pas indépendants).
- Confondre variance et écart-type : $\sigma = \sqrt{\operatorname{Var}}$, garder l'unité de $X$ pour l'écart-type.
- Écrire $P(X \geq 1) = P(X=1)$ : « au moins » demande la somme de tous les cas $k \geq 1$, donc le complémentaire.
:::

## Vocabulaire

- **Variable aléatoire** : fonction associant un nombre réel à chaque issue.
- **Loi** : tableau des valeurs de $X$ avec leurs probabilités.
- **Espérance $\mathbb{E}(X)$** : moyenne pondérée des valeurs par leurs probabilités.
- **Variance** : $\mathbb{E}(X^2)-\mathbb{E}(X)^2$, mesure de la dispersion.
- **Écart-type** : racine carrée de la variance.
- **Fonction de répartition $F(x)$** : $P(X \leq x)$.
- **Épreuve de Bernoulli** : expérience à deux issues (succès de probabilité $p$, échec).
- **Schéma de Bernoulli** : $n$ épreuves de Bernoulli identiques et indépendantes.
- **Jeu équitable** : jeu dont l'espérance du gain est nulle.
- **Loi binomiale $\mathcal{B}(n\,;\,p)$** : nombre de succès en $n$ épreuves de Bernoulli.
