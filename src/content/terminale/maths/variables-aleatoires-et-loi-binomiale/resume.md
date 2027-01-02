---
titre: Variables aléatoires et loi binomiale
accroche: Loi, espérance, variance, écart-type · Fonction de répartition · Loi binomiale
series: S2, S4, S5
ordre: 42
duree: 45
demo: false
statut: publie
objectifs:
  - Loi, espérance, variance, écart-type
  - Fonction de répartition
  - Loi binomiale
partie: Organisation de données
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Loi d'une variable discrète
Tableau $(x_i\,;\,p_i)$ avec $p_i = P(X = x_i) \geq 0$ et

$$
\sum_i p_i = 1
$$
:::

:::formule Espérance, variance, écart-type
$$
\mathbb{E}(X) = \sum_i x_i p_i, \qquad
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2, \qquad
\sigma(X) = \sqrt{\operatorname{Var}(X)}
$$

$$
\mathbb{E}(aX+b) = a\mathbb{E}(X)+b, \qquad \operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)
$$
:::

:::formule Fonction de répartition
$$
F(x) = P(X \leq x)
$$

Croissante, de limites $0$ et $1$ ; $P(a < X \leq b) = F(b) - F(a)$ ; lecture **au bord droit** : $P(X \leq x_0) = F(x_0)$.
:::

:::formule Loi binomiale
$X \sim \mathcal{B}(n\,;\,p)$ : nombre de succès en $n$ épreuves de Bernoulli indépendantes (deux issues, $p$ constant).

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad \mathbb{E}(X) = np, \qquad \operatorname{Var}(X) = np(1-p)
$$

$$
P(X \geq 1) = 1 - P(X = 0) = 1 - (1-p)^n
$$
:::

## Méthode express

1. **Écrire la loi** : lister valeurs et probabilités, vérifier que la somme vaut $1$.
2. **Calculer $\mathbb{E}$ et $\operatorname{Var}$** : tableau $(x_i\,;\,p_i\,;\,x_ip_i\,;\,x_i^2p_i)$ puis sommes de colonnes ; $\sigma = \sqrt{\operatorname{Var}}$.
3. **Diagnostic binomiale** : $n$ essais ? deux issues ? $p$ constant ? indépendance ? → sinon, ne pas utiliser la formule.
4. **$P(X=k)$** : $\binom{n}{k}p^k(1-p)^{n-k}$ ; contrôler l'ordre de grandeur (somme des $P = 1$).
5. **« Au moins un »** : $1 - (1-p)^n$ — jamais une somme terme à terme.
6. **$F$** : dessiner l'escalier, lire $F(x_0) = P(X \leq x_0)$ et faire attention aux inégalités strictes.

:::erreur Les erreurs qui coûtent des points
- Oublier $\binom{n}{k}$ ou mal calculer $n!/(k!(n-k)!)$.
- Appliquer la binomiale à un tirage sans remise dans un effectif limité (indépendance absente).
- Confondre variance et écart-type : $\sigma = \sqrt{\operatorname{Var}}$, toujours.
- $P(X \geq 1) = 1 - P(X = 0)$, **pas** $P(X = 1)$.
- Écrire $P(X < x_0) = F(x_0)$ : il faut $F(x_0) - P(X = x_0)$.
:::

## Vocabulaire

- **Variable aléatoire** : fonction à valeurs réelles définie sur les issues.
- **Loi** : tableau des valeurs de $X$ et de leurs probabilités.
- **Espérance $\mathbb{E}(X)$** : moyenne pondérée, valeur moyenne à long terme.
- **Variance / écart-type** : dispersion de $X$ (unité carrée / unité de $X$).
- **Fonction de répartition $F(x)$** : $P(X \leq x)$.
- **Épreuve de Bernoulli** : expérience à deux issues ; **schéma de Bernoulli** : $n$ épreuves identiques et indépendantes.
- **Jeu équitable** : espérance du gain nulle.
- **Loi binomiale $\mathcal{B}(n\,;\,p)$** : nombre de succès parmi $n$ essais.
- **Complémentaire** : $P(\text{au moins un}) = 1 - P(\text{aucun})$.
