---
titre: Loi binomiale, loi d'une variable aléatoire et moments
difficulte: 1
type: entrainement
indices:
  - Vérifie les quatre conditions de la binomiale avant d'appliquer la formule.
  - Pour « au moins un », utilise toujours 1 − P(aucun).
  - Pour la variance, calcule d'abord E(X²) ou utilise la formule np(1−p) si X est binomiale.
---

## Énoncé

**Partie A — Loi binomiale**

On sait que $30\,\%$ des personnes d'une population très nombreuse ont le groupe sanguin O. On tire au hasard $6$ personnes dans cette population. On note $X$ le nombre de personnes de groupe O parmi les $6$.

1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.
2. Calculer $P(X = 0)$ (arrondi à $3$ décimales).
3. Calculer la probabilité qu'**au moins une** personne de groupe O soit tirée.
4. Calculer l'espérance, la variance et l'écart-type de $X$.

**Partie B — Loi non binomiale**

On lance un dé équilibré une fois. On note $Y$ la variable définie par $Y = 0$ si le résultat est $1$ ou $2$, $Y = 1$ si le résultat est $3$ ou $4$, $Y = 2$ si le résultat est $5$ ou $6$.

5. Déterminer la loi de $Y$ et vérifier que la somme des probabilités vaut $1$.
6. Calculer $\mathbb{E}(Y)$, $\operatorname{Var}(Y)$ et $\sigma(Y)$.
7. Déterminer les valeurs $F(0)$, $F(1)$ et $F(2)$ de la fonction de répartition de $Y$.

## Solution

**Partie A**

**1.** L'interrogation de chaque personne tirée constitue une épreuve de Bernoulli :

- deux issues : groupe O (succès) ou autre groupe (échec) ;
- probabilité de succès constante $p = 0{,}3$ ;
- tirage dans une population très nombreuse : les $6$ tirages sont **indépendants** ;
- $X$ **compte** les succès parmi $n = 6$ essais.

Les conditions sont réunies : $X \sim \mathcal{B}(6\,;\,0{,}3)$.

**2.** $P(X = 0) = (1-p)^n = (0{,}7)^6$.

Calcul : $0{,}7^2 = 0{,}49$, $0{,}7^3 = 0{,}343$, donc $0{,}7^6 = (0{,}343)^2 = 0{,}117649$, soit

$$
P(X = 0) \approx 0{,}118.
$$

**3.** « Au moins une » se traite par le complémentaire :

$$
P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}117649 = 0{,}882351 \approx 0{,}882.
$$

Il y a environ $88{,}2\,\%$ de chances d'obtenir au moins une personne de groupe O.

**4.** Avec $n = 6$ et $p = 0{,}3$ :

$$
\mathbb{E}(X) = n\,p = 6 \times 0{,}3 = 1{,}8,
$$

$$
\operatorname{Var}(X) = n\,p\,(1-p) = 6 \times 0{,}3 \times 0{,}7 = 1{,}26,
$$

$$
\sigma(X) = \sqrt{1{,}26} \approx 1{,}12.
$$

Interprétation : en moyenne $1{,}8$ personnes de groupe O par tirage de $6$, avec une fluctuation typique d'environ $1{,}1$.

**Partie B**

**5.** Les issues se répartissent par paires :

- $P(Y = 0) = P(\text{résultat } 1 \text{ ou } 2) = \dfrac{2}{6} = \dfrac{1}{3} \approx 0{,}333$ ;
- $P(Y = 1) = P(\text{résultat } 3 \text{ ou } 4) = \dfrac{2}{6} = \dfrac{1}{3}$ ;
- $P(Y = 2) = P(\text{résultat } 5 \text{ ou } 6) = \dfrac{2}{6} = \dfrac{1}{3}$.

Loi de $Y$ :

| $Y$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- |
| $P$ | $\frac{1}{3}$ | $\frac{1}{3}$ | $\frac{1}{3}$ |

Vérification : $\dfrac{1}{3} + \dfrac{1}{3} + \dfrac{1}{3} = 1$ ✓.

**6.**

$$
\mathbb{E}(Y) = 0 \times \frac{1}{3} + 1 \times \frac{1}{3} + 2 \times \frac{1}{3} = 1,
$$

$$
\mathbb{E}(Y^2) = 0^2 \times \frac{1}{3} + 1^2 \times \frac{1}{3} + 2^2 \times \frac{1}{3} = \frac{5}{3},
$$

$$
\operatorname{Var}(Y) = \frac{5}{3} - 1^2 = \frac{2}{3} \approx 0{,}67, \qquad \sigma(Y) = \sqrt{\frac{2}{3}} \approx 0{,}82.
$$

**7.** $F(y) = P(Y \leq y)$ :

- $F(0) = P(Y = 0) = \dfrac{1}{3} \approx 0{,}333$ ;
- $F(1) = P(Y = 0) + P(Y = 1) = \dfrac{2}{3} \approx 0{,}667$ ;
- $F(2) = P(Y \leq 2) = 1$ (toutes les issues).

La fonction $F$ est un escalier de marches toutes égales à $\dfrac{1}{3}$.

:::remarque Pourquoi $Y$ n'est pas binomiale
$Y$ prend **trois** valeurs et provient d'un **seul** lancer : il n'y a ni répétition $n$, ni comptage de succès dans des essais indépendants. La loi binomiale ne s'applique pas — on doit construire la loi directement.
:::
