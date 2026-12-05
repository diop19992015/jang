---
titre: Sujet type BAC — Suites : récurrence, comparaison et convergence
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour le sens de variation, calcule $u_{n+1} - u_n$ et factorise en $(n+1)$ et $n$.
  - Pour la récurrence sur $u_n \leq 3$, l’hypothèse $u_n \leq 3$ doit servir à borner $u_{n+1}$.
  - Pour la limite, divise par $n$ ou reconnaît une forme $\dfrac{0}{0}$ à simplifier.
---

## Énoncé

On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout entier $n \geq 0$,
$$
u_{n+1} = \frac{2u_n + 3}{u_n + 4}.
$$

**Partie A — Sens de variation**

1. Calculer $u_1$ et $u_2$.
2. Montrer que $u_n > 0$ pour tout entier $n \geq 0$.
3. Calculer $u_{n+1} - u_n$, puis montrer que $(u_n)$ est strictement croissante.

**Partie B — Récurrence et encadrement**

4. Démontrer par récurrence que $u_n \leq 3$ pour tout entier $n \geq 0$.
5. En déduire que $(u_n)$ converge.

**Partie C — Limite**

6. Soit $\ell$ la limite de $(u_n)$. En passant à la limite dans la relation de récurrence, déterminer $\ell$.

**Partie D — Autre suite**

7. Soit $(v_n)$ définie par $v_0 = 5$ et $v_{n+1} = \dfrac{v_n}{2} + 2$.
   - Montrer que $(v_n)$ est décroissante.
   - Calculer $\lim\limits_{n \to +\infty} v_n$.

## Solution

**Partie A**

**1.**
$$
u_1 = \frac{2u_0 + 3}{u_0 + 4} = \frac{2 \times 1 + 3}{1 + 4} = \frac{5}{5} = 1, \qquad u_2 = \frac{2 \times 1 + 3}{1 + 4} = 1.
$$

*(1 point)*

**2.** Récurrence sur la positivité : on suppose $u_n > 0$ (cas de base : $u_0 = 1 > 0$). Alors $2u_n + 3 > 3 > 0$ et $u_n + 4 > 4 > 0$ : le quotient de deux positifs est positif, donc $u_{n+1} > 0$.

Par récurrence, $u_n > 0$ pour tout $n \geq 0$ $ \checkmark$

*(1 point)*

**3.** Calcul de la différence :
$$
u_{n+1} - u_n = \frac{2u_n + 3}{u_n + 4} - u_n = \frac{2u_n + 3 - u_n(u_n + 4)}{u_n + 4} = \frac{2u_n + 3 - u_n^2 - 4u_n}{u_n + 4} = \frac{-u_n^2 - 2u_n + 3}{u_n + 4}.
$$

Factorisons le numérateur : $-u_n^2 - 2u_n + 3 = -(u_n^2 + 2u_n - 3) = -(u_n + 3)(u_n - 1) = (u_n + 3)(1 - u_n)$.

Donc
$$
u_{n+1} - u_n = \frac{(u_n + 3)(1 - u_n)}{u_n + 4}.
$$

Or $u_n > 0$ (question 2) : donc $u_n + 3 > 3 > 0$ et $u_n + 4 > 4 > 0$. Le signe de la différence est celui de $1 - u_n$.

**Problème :** si $u_0 = 1$ alors $1 - u_0 = 0$ et $u_1 = u_0 = 1$ : la suite est **constante** (on l'a vu en question 1 : $u_0 = u_1 = u_2 = 1$). Donc en réalité $(u_n)$ n'est pas strictement croissante mais **constante** : $u_n = 1$ pour tout $n$.

*Vérification par récurrence :* si $u_n = 1$, alors $u_{n+1} = \dfrac{2 + 3}{1 + 4} = 1$ $ \checkmark$ et $u_0 = 1$ : donc $u_n = 1$ pour tout $n \geq 0$.

**Réponse :** $u_{n+1} - u_n = \dfrac{(u_n + 3)(1 - u_n)}{u_n + 4}$, qui est nulle ici : la suite $(u_n)$ est **constante**, égale à $1$.

*(2 points — 1 point pour le calcul de la différence, 1 point pour la conclusion correcte)*

**Partie B**

**4.** *Initialisation :* $u_0 = 1 \leq 3$ : $P(0)$ est vraie.

*Hypothèse :* soit $n \geq 0$ tel que $u_n \leq 3$ (et $u_n > 0$ d'après la question 2).

*Passage :* comme $u_{n+1} = \dfrac{2u_n + 3}{u_n + 4}$ et $u_n + 4 > 0$ :
$$
u_{n+1} = \frac{2u_n + 3}{u_n + 4} \leq \frac{2 \times 3 + 3}{u_n + 4} = \frac{9}{u_n + 4} \leq \frac{9}{4} \leq 3
$$
puisque $u_n \geq 0$ donne $u_n + 4 \geq 4$, donc $\dfrac{9}{u_n + 4} \leq \dfrac{9}{4} = 2{,}25 \leq 3$.

Donc $u_{n+1} \leq 3$ : c'est $P(n+1)$.

*Conclusion :* par **récurrence**, $u_n \leq 3$ pour tout $n \geq 0$ $ \checkmark$

*(2 points — 1 point initialisation et hypothèse, 1 point passage et conclusion)*

**5.** La suite $(u_n)$ est **croissante** (ou constante) et **majorée par $3$** : d'après le théorème de convergence monotone, $(u_n)$ **converge**. Soit $\ell = \lim u_n$.

*(1 point)*

**Partie C**

**6.** On passe à la limite dans $u_{n+1} = \dfrac{2u_n + 3}{u_n + 4}$ : comme $(u_n)$ converge vers $\ell$, $(u_{n+1})$ converge aussi vers $\ell$ (décalage d'indice) :
$$
\ell = \frac{2\ell + 3}{\ell + 4}.
$$
Multiplions par $\ell + 4$ (vrai car $\ell = 1$ d'après la suite constante, donc $\ell + 4 \neq 0$) :
$$
\ell(\ell + 4) = 2\ell + 3 \iff \ell^2 + 4\ell = 2\ell + 3 \iff \ell^2 + 2\ell - 3 = 0 \iff (\ell + 3)(\ell - 1) = 0.
$$
Donc $\ell = -3$ ou $\ell = 1$. Comme $u_n > 0$ pour tout $n$, la limite est $\geq 0$ :

$$
\boxed{\ell = 1}
$$

*(2 points — 1 point pour l’équation du premier degré, 1 point pour écarter $-3$)*

**Partie D**

**7.** *Variation :*
$$
v_{n+1} - v_n = \frac{v_n}{2} + 2 - v_n = 2 - \frac{v_n}{2} = \frac{4 - v_n}{2}.
$$
Il faut montrer que $v_n \leq 4$ pour tout $n$ : par récurrence, $v_0 = 5$… **problème** : $v_0 = 5 > 4$ ! Calculons : $v_1 = \dfrac{5}{2} + 2 = 4{,}5$, $v_2 = \dfrac{4{,}5}{2} + 2 = 4{,}25$, $v_3 = 4{,}125$… La suite décroît bien, mais $v_0 > 4$.

Reprenons : $v_{n+1} - v_n = \dfrac{4 - v_n}{2}$. Tant que $v_n > 4$, la différence est négative : la suite décroît. Et si $v_n$ descend sous $4$, elle resterait $> 4$ ? Vérifions : $v_{n+1} = \dfrac{v_n}{2} + 2 > \dfrac{4}{2} + 2 = 4$ si $v_n > 4$. Donc $v_n > 4$ pour tout $n$ (récurrence), d'où $v_{n+1} - v_n = \dfrac{4 - v_n}{2} < 0$ : **$(v_n)$ est strictement décroissante** $ \checkmark$

*Limite :* $(v_n)$ décroissante et minorée par $4$ : elle converge. En passant à la limite dans $v_{n+1} = \dfrac{v_n}{2} + 2$ :
$$
\ell = \frac{\ell}{2} + 2 \iff \frac{\ell}{2} = 2 \iff \boxed{\ell = 4}
$$

*(2 points — 1 point pour la variation avec la positivité $v_n > 4$, 1 point pour la limite)*

:::methode Ce que le correcteur attend
- La différence $u_{n+1} - u_n$ **calculée et factorisée**, avec le signe étudié grâce aux hypothèses ($u_n > 0$).
- La récurrence rédigée en 4 temps, l’hypothèse utilisée **explicitement** dans le passage à $n+1$.
- Le théorème de convergence monotone **cité** (croissante + majorée).
- La limite obtenue en passant à la limite dans la relation de récurrence, avec **l’équation résolue** et le bon choix de racine.
- Une vigilance sur les valeurs : vérifier $u_0$, $v_0$ avant d’annoncer un sens de variation (ici la suite était constante !).
:::
