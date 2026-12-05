---
titre: Sujet type BAC — Jeu de pièce truquée et loi binomiale
difficulte: 3
type: bac
annee: 2023
indices:
  - Modélise d'abord : n essais indépendantes, deux issues, p constant → loi binomiale.
  - P(X ≤ 1) demande la somme de P(X = 0) et P(X = 1), pas le complémentaire.
  - Compare toujours ta probabilité à 0,5 ou à une autre valeur pour dire « probable » ou « peu probable ».
---

## Énoncé

Une pièce est truquée : la probabilité d'obtenir « pile » est $p = 0{,}6$ à chaque lancer, et les lancers sont indépendants. On lance cette pièce $5$ fois. On note $X$ le nombre de fois où « pile » apparaît.

**Partie A — Modélisation**

1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.

**Partie B — Calculs de probabilités**

2. Calculer $P(X = 3)$.
3. Calculer la probabilité d'obtenir **au plus un** pile, soit $P(X \leq 1)$.
4. Calculer la probabilité d'obtenir **au moins quatre** piles.

**Partie C — Moments et interprétation**

5. Calculer l'espérance $\mathbb{E}(X)$, la variance $\operatorname{Var}(X)$ et l'écart-type $\sigma(X)$, puis interpréter $\mathbb{E}(X)$ dans le contexte du jeu.

## Solution

**Partie A**

**1.** Chaque lancer est une épreuve de Bernoulli :

- exactement deux issues : « pile » (succès) ou « face » (échec) ;
- probabilité de succès constante $p = 0{,}6$ ;
- $5$ lancers **indépendants** (le résultat d'un lancer n'influe pas sur les autres) ;
- $X$ compte le nombre de succès.

Donc $X \sim \mathcal{B}(5\,;\,0{,}6)$.

**Partie B**

**2.** Formule de la loi binomiale avec $n = 5$, $p = 0{,}6$, $k = 3$ :

$$
P(X = 3) = \binom{5}{3} (0{,}6)^3 (0{,}4)^2 = 10 \times 0{,}216 \times 0{,}16 = 0{,}3456.
$$

La probabilité d'obtenir exactement trois piles est donc $0{,}3456$, soit environ $34{,}6\,\%$.

**3.** « Au plus un » signifie zéro ou un pile : c'est une somme **finie** (pas le complémentaire ici) :

$$
P(X \leq 1) = P(X = 0) + P(X = 1).
$$

$$
P(X = 0) = (0{,}4)^5 = 0{,}01024, \qquad
P(X = 1) = \binom{5}{1}(0{,}6)^1(0{,}4)^4 = 5 \times 0{,}6 \times 0{,}0256 = 0{,}0768.
$$

Donc

$$
P(X \leq 1) = 0{,}01024 + 0{,}0768 = 0{,}08704 \approx 0{,}087.
$$

**4.** « Au moins quatre » : ici aussi deux termes seulement :

$$
P(X \geq 4) = P(X = 4) + P(X = 5).
$$

$$
P(X = 4) = \binom{5}{4}(0{,}6)^4 (0{,}4)^1 = 5 \times 0{,}1296 \times 0{,}4 = 0{,}2592,
$$

$$
P(X = 5) = (0{,}6)^5 = 0{,}07776.
$$

Donc

$$
P(X \geq 4) = 0{,}2592 + 0{,}07776 = 0{,}33696 \approx 0{,}337.
$$

(Contrôle : la somme des six probabilités $0{,}01024 + 0{,}0768 + 0{,}2304 + 0{,}3456 + 0{,}2592 + 0{,}07776$ vaut bien $1$.)

**Partie C**

**5.** Avec la loi binomiale $\mathcal{B}(5\,;\,0{,}6)$ :

$$
\mathbb{E}(X) = n\,p = 5 \times 0{,}6 = 3,
$$

$$
\operatorname{Var}(X) = n\,p\,(1-p) = 5 \times 0{,}6 \times 0{,}4 = 1{,}2,
$$

$$
\sigma(X) = \sqrt{1{,}2} \approx 1{,}10.
$$

Interprétation : si l'on rejoue ce scénario un très grand nombre de fois, le nombre moyen de piles par suite de $5$ lancers est de $3$ — ce qui est cohérent avec la probabilité $0{,}6$ par lancer. L'écart-type $1{,}10$ mesure l'écart typique autour de cette moyenne : obtenir $4$ ou $5$ piles ($P \approx 0{,}337$) est fréquent, tandis qu'obtenir $0$ ou $1$ pile ($P \approx 0{,}087$) est assez rare.

:::remarque Barème indicatif (10 points)
Partie A : 2 points. Partie B : 6 points ($2 + 2 + 2$). Partie C : 2 points. L'absence du mot « indépendants » dans la justification coûte la moitié des points de la question 1 ; calculer $P(X \leq 1)$ par le complémentaire (qui donnerait $1 - P(X \geq 2)$) sans sommer les bons termes annule la question 3 ; $\mathbb{E}$, $\operatorname{Var}$ et $\sigma$ sans interprétation gardent leurs points de calcul mais perdent celui de rédaction.
:::
