---
titre: Sujet type BAC — Variations et optimisation d’une surface
difficulte: 3
type: bac
indices:
  - Traduis d’abord la contrainte « 3 côtés de longueur $y$ et 2 côtés de longueur $x$ » en équation littérale.
  - Exprime $y$ en fonction de $x$, puis détermine l’intervalle de validité en imposant $x > 0$ et $y > 0$.
  - Pour le TVI, calcule $f(0)$ et $f(1)$ : le changement de signe te donne l’intervalle.
---

## Énoncé

On souhaite délimiter un grand enclos rectangulaire, lui-même divisé en deux enclos voisins par une cloison parallèle à l’un des côtés (le rectangle total, de côtés $x$ et $y$, est coupé en deux par une cloison parallèle aux côtés de longueur $y$ : il faut donc clôturer **2 côtés de longueur $x$** et **3 segments de longueur $y$**). Le matériel (clôture) disponible pour tout le contour et la cloison mesure exactement **180 m**. On note $S$ l’aire totale de l’enclos.

**Partie A — Mise en équation**

1. Écrire l’équation traduisant la contrainte de longueur de clôture.
2. Exprimer $y$ en fonction de $x$.
3. Déterminer l’intervalle de validité de $x$.
4. Montrer que l’aire totale s’écrit $S(x) = 60x - \dfrac{2}{3}x^2$ sur cet intervalle.

**Partie B — Optimisation**

5. Calculer $S'(x)$ et étudier son signe sur l’intervalle de validité.
6. Dresser le tableau de variations de $S$.
7. En déduire les dimensions qui rendent l’aire totale maximale, et donner cette aire maximale.

**Partie C — Existence de solution**

8. Soit $f(x) = x^3 - 6x + 1$ sur $[0\,;\,3]$.
   - Justifier l’existence d’une solution de l’équation $f(x) = 0$ dans $]0\,;\,1[$.
   - Encadrer cette solution avec une précision de $0{,}5$.

## Solution

**Partie A**

**1.** L’enclos comporte 2 côtés horizontaux de longueur $x$ et 3 côtés verticaux de longueur $y$ (les deux côtés extérieurs et la cloison médiane). La contrainte est donc :
$$
\boxed{2x + 3y = 180}
$$

*(1 point)*

**2.** On isole $y$ :
$$
3y = 180 - 2x \quad \Longleftrightarrow \quad \boxed{y = 60 - \frac{2}{3}x}
$$

*(1 point)*

**3.** Les longueurs doivent être strictement positives pour que l’enclos existe :
$$
x > 0 \qquad \text{et} \qquad y > 0 \iff 60 - \frac{2}{3}x > 0 \iff x < 90.
$$
Donc
$$
\boxed{x \in \,]0\,;\,90[}
$$

*(1 point)*

**4.** L’aire totale est le produit des côtés :
$$
S(x) = x \times y = x\left(60 - \frac{2}{3}x\right),
$$
soit
$$
\boxed{S(x) = 60x - \frac{2}{3}x^2, \qquad x \in \,]0\,;\,90[}
$$

*(1 point)*

**Partie B**

**5.** $S$ est un polynôme : dérivable sur $\mathbb{R}$, donc sur $]0\,;\,90[$ :
$$
S'(x) = 60 - \frac{4}{3}x = \frac{4}{3}(45 - x).
$$
Signe :
- $S'(x) > 0$ pour $x < 45$ ;
- $S'(45) = 0$ ;
- $S'(x) < 0$ pour $x > 45$.

*(1 point)*

**6.** Tableau de variations :

| $x$ | $0$ | | $45$ | | $90$ |
| --- | --- | --- | --- | --- | --- |
| $S'(x)$ | | $+$ | $0$ | $-$ | |
| $S(x)$ | $0$ | $\nearrow$ | $1350$ | $\searrow$ | $0$ |

Calculs : $S(0) = 0$ ; $S(45) = 60 \times 45 - \dfrac{2}{3} \times 45^2 = 2700 - 1350 = 1350$ ; $S(90) = 5400 - \dfrac{2}{3} \times 8100 = 5400 - 5400 = 0$.

$S$ est strictement croissante sur $[0\,;\,45]$ et strictement décroissante sur $[45\,;\,90]$.

*(1 point)*

**7.** $S$ admet son maximum en $x = 45$ (seul point de $]0\,;\,90[$ où $S'$ s’annule en changeant de signe $+ \to -$).

Valeur de l’autre côté :
$$
y = 60 - \frac{2}{3} \times 45 = 60 - 30 = 30.
$$

**Conclusion :** l’aire totale est **maximale pour $x = 45$ m et $y = 30$ m**, et vaut
$$
S_{\max} = S(45) = 1350 \ \text{m}^2.
$$

*(2 points — 1 point pour le maximum en $45$, 1 point pour $y$, l’aire maximale et la conclusion avec unités)*

**Partie C**

**8.** $f(x) = x^3 - 6x + 1$ est un polynôme, donc continue sur $[0\,;\,3]$, en particulier sur $[0\,;\,1]$. Calculs :
$$
f(0) = 1 > 0, \qquad f(1) = 1 - 6 + 1 = -4 < 0.
$$
$f(0)$ et $f(1)$ ont des signes contraires : d’après le **théorème des valeurs intermédiaires**, il existe $c \in \,]0\,;\,1[$ tel que $f(c) = 0$.

*Encadrement (précision $0{,}5$) :* l’intervalle $]0\,;\,1[$ a une largeur $1 > 0{,}5$. On calcule le milieu $0{,}5$ :
$$
f(0{,}5) = 0{,}125 - 3 + 1 = -1{,}875 < 0.
$$
Comme $f(0) > 0$ et $f(0{,}5) < 0$, la solution appartient à $]0\,;\,0{,}5[$, de largeur $0{,}5$ : la précision demandée est atteinte.

$$
\boxed{c \in \,]0\,;\,0{,}5[}
$$

*(2 points — 1 point pour le TVI avec signes contraires, 1 point pour l’encadrement)*

:::methode Ce que le correcteur attend
- La contrainte traduite en équation littérale **avant** toute expression de $S$.
- L’intervalle de validité obtenu par les inégalités physiques ($x > 0$ et $y > 0$).
- Le tableau de variations complet avec signe de $S'$, valeurs aux bornes et flèches.
- Conclusion avec les **deux dimensions**, l’aire et les **unités**.
- Le TVI cité avec la continuité et les **deux valeurs signées** ; l’encadrement par dichotomie avec largeur finale $\leq 0{,}5$.
:::
