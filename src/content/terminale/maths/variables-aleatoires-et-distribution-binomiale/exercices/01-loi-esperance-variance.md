---
titre: Loi, espérance, variance et loi binomiale
difficulte: 1
type: entrainement
indices:
  - Construis d'abord le tableau de la loi en calculant chaque probabilité.
  - Pour l'espérance, pondère chaque valeur par sa probabilité ; pour la variance, calcule d'abord E(X²).
  - Pour « au moins un », pense au complémentaire 1 − P(X = 0).
---

## Énoncé

**Partie A — Loi et moments**

Une urne contient 3 billes rouges, 2 billes bleues et 1 bille verte. On tire une bille au hasard. On note $X$ la variable aléatoire définie par : $X = 1$ si la bille est rouge, $X = 2$ si elle est bleue, $X = 3$ si elle est verte.

1. Déterminer la loi de la variable aléatoire $X$ et vérifier que la somme des probabilités vaut $1$.
2. Calculer l'espérance $\mathbb{E}(X)$.
3. Calculer la variance $\operatorname{Var}(X)$ puis l'écart-type $\sigma(X)$.
4. Calculer $\mathbb{E}(2X - 5)$ et $\operatorname{Var}(2X - 5)$.
5. Déterminer les valeurs $F(1)$, $F(2)$ et $F(3)$ de la fonction de répartition de $X$.

**Partie B — Loi binomiale**

On répète indépendamment 4 fois une expérience dont la probabilité de succès est $p = 0{,}3$ à chaque essai (par exemple, la probabilité qu'une pièce truquée tombe sur « pile »). On note $Y$ le nombre de succès obtenus en 4 essais.

6. Justifier que $Y$ suit une loi binomiale et préciser ses paramètres.
7. Calculer $P(Y = 2)$.
8. Calculer $\mathbb{E}(Y)$ et $\operatorname{Var}(Y)$.

## Solution

**Partie A**

**1.** L'urne contient $3 + 2 + 1 = 6$ billes. Le tirage étant uniforme :

- $P(X = 1) = \dfrac{3}{6} = \dfrac{1}{2}$ (rouge) ;
- $P(X = 2) = \dfrac{2}{6} = \dfrac{1}{3}$ (bleue) ;
- $P(X = 3) = \dfrac{1}{6}$ (verte).

La loi de $X$ est donc :

| $X$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- |
| $P$ | $\frac{1}{2}$ | $\frac{1}{3}$ | $\frac{1}{6}$ |

Vérification : $\dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{6} = \dfrac{3+2+1}{6} = 1$.

**2.** Par définition de l'espérance :

$$
\mathbb{E}(X) = 1 \times \frac{1}{2} + 2 \times \frac{1}{3} + 3 \times \frac{1}{6} = \frac{1}{2} + \frac{2}{3} + \frac{1}{2} = \frac{3+4+3}{6} = \frac{10}{6} = \frac{5}{3} \approx 1{,}67.
$$

**3.** On calcule d'abord $\mathbb{E}(X^2)$ :

$$
\mathbb{E}(X^2) = 1^2 \times \frac{1}{2} + 2^2 \times \frac{1}{3} + 3^2 \times \frac{1}{6} = \frac{1}{2} + \frac{4}{3} + \frac{9}{6} = \frac{3+8+9}{6} = \frac{20}{6} = \frac{10}{3}.
$$

D'où la variance :

$$
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2 = \frac{10}{3} - \left(\frac{5}{3}\right)^2 = \frac{30}{9} - \frac{25}{9} = \frac{5}{9} \approx 0{,}56.
$$

L'écart-type est $\sigma(X) = \sqrt{\dfrac{5}{9}} = \dfrac{\sqrt{5}}{3} \approx 0{,}75$.

**4.** On utilise les formules de changement d'échelle :

$$
\mathbb{E}(2X-5) = 2\,\mathbb{E}(X) - 5 = 2 \times \frac{5}{3} - 5 = \frac{10}{3} - \frac{15}{3} = -\frac{5}{3} \approx -1{,}67,
$$

$$
\operatorname{Var}(2X-5) = 2^2 \times \operatorname{Var}(X) = 4 \times \frac{5}{9} = \frac{20}{9} \approx 2{,}22.
$$

On remarque que la translation $-5$ ne change pas la variance, tandis que le facteur $2$ la multiplie par $4$.

**5.** La fonction de répartition est $F(x) = P(X \leq x)$, somme des probabilités des valeurs $\leq x$ :

- $F(1) = P(X = 1) = \dfrac{1}{2}$ ;
- $F(2) = P(X = 1) + P(X = 2) = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$ ;
- $F(3) = P(X \leq 3) = 1$ (toutes les issues).

**Partie B**

**6.** L'expérience comporte $n = 4$ essais **indépendants** ; chaque essai a exactement deux issues (succès ou échec) et la probabilité $p = 0{,}3$ du succès est **la même** à chaque essai. C'est un schéma de Bernoulli et $Y$ compte les succès : $Y \sim \mathcal{B}(4\,;\,0{,}3)$.

**7.** On applique la formule de la loi binomiale avec $k = 2$ :

$$
P(Y = 2) = \binom{4}{2} (0{,}3)^2 (0{,}7)^2 = 6 \times 0{,}09 \times 0{,}49 = 0{,}2646 \approx 0{,}265.
$$

**8.** Espérance et variance de la loi binomiale :

$$
\mathbb{E}(Y) = n\,p = 4 \times 0{,}3 = 1{,}2, \qquad \operatorname{Var}(Y) = n\,p\,(1-p) = 4 \times 0{,}3 \times 0{,}7 = 0{,}84.
$$

L'écart-type vaut $\sigma(Y) = \sqrt{0{,}84} \approx 0{,}92$ : en moyenne, on attend $1{,}2$ succès en 4 essais, avec une dispersion d'environ $0{,}92$.

:::remarque Vérification rapide
La somme des probabilités de $Y$ vaut $(0{,}3 + 0{,}7)^4 = 1$ par le binôme de Newton, ce qui confirme le calcul.
:::
