---
titre: Variation, récurrence et convergence de suites
difficulte: 1
type: entrainement
indices:
  - Pour la variation, calcule $u_{n+1} - u_n$ et factorise.
  - Pour la récurrence, commence par vérifier le cas $n = 1$.
  - Pour la limite, divise numérateur et dénominateur par $n$.
---

## Énoncé

On considère la suite $(u_n)$ définie par
$$
u_n = \frac{2n + 3}{n + 1}, \qquad n \geq 0.
$$

1. Calculer $u_0$, $u_1$ et $u_2$.
2. Étudier le sens de variation de $(u_n)$.
3. Calculer $\lim\limits_{n \to +\infty} u_n$ et conclure sur la convergence de $(u_n)$.

On considère ensuite la suite $(v_n)$ définie par $v_1 = 6$ et, pour tout $n \geq 1$,
$$
v_{n+1} = 3\,v_n - 4.
$$

4. Calculer $v_2$ et $v_3$.
5. On pose $P(n)$ : « $v_n = 4 \times 3^{n-1} + 2$ ».
   - Vérifier que $P(1)$ est vraie.
   - Démontrer par récurrence que $P(n)$ est vraie pour tout entier $n \geq 1$.

## Solution

**1. Premiers termes.**
$$
u_0 = \frac{0 + 3}{0 + 1} = 3, \qquad u_1 = \frac{2 + 3}{1 + 1} = \frac{5}{2} = 2{,}5, \qquad u_2 = \frac{4 + 3}{2 + 1} = \frac{7}{3} \approx 2{,}33.
$$

**2. Sens de variation.**
On calcule $u_{n+1} - u_n$ :
$$
u_{n+1} - u_n = \frac{2(n+1) + 3}{(n+1) + 1} - \frac{2n + 3}{n + 1} = \frac{2n + 5}{n + 2} - \frac{2n + 3}{n + 1}.
$$

On met sur le même dénominateur $(n+1)(n+2)$ :
$$
u_{n+1} - u_n = \frac{(2n + 5)(n + 1) - (2n + 3)(n + 2)}{(n+1)(n+2)}.
$$

Développons le numérateur :
$$
(2n + 5)(n + 1) = 2n^2 + 7n + 5, \qquad (2n + 3)(n + 2) = 2n^2 + 7n + 6.
$$
Donc
$$
u_{n+1} - u_n = \frac{(2n^2 + 7n + 5) - (2n^2 + 7n + 6)}{(n+1)(n+2)} = \frac{-1}{(n+1)(n+2)}.
$$

Pour tout $n \geq 0$ : $(n+1)(n+2) > 0$, donc $u_{n+1} - u_n = \dfrac{-1}{(n+1)(n+2)} < 0$.

**Conclusion :** $(u_n)$ est **strictement décroissante** sur $\mathbb{N}$.

**3. Limite.**
On divise numérateur et dénominateur par $n$ (pour $n \neq 0$) :
$$
u_n = \frac{2 + \frac{3}{n}}{1 + \frac{1}{n}}.
$$
Comme $\dfrac{3}{n} \to 0$ et $\dfrac{1}{n} \to 0$ quand $n \to +\infty$ :
$$
\boxed{\lim_{n \to +\infty} u_n = \frac{2 + 0}{1 + 0} = 2}
$$

La suite $(u_n)$ **converge vers $2$**. (Cohérence : $(u_n)$ décroît à partir de $u_0 = 3$ et se rapproche de $2$ sans jamais l'atteindre.)

**4. Premiers termes de $(v_n)$.**
$$
v_2 = 3 \, v_1 - 4 = 3 \times 6 - 4 = 14, \qquad v_3 = 3\,v_2 - 4 = 3 \times 14 - 4 = 38.
$$

**5. Démonstration par récurrence.**

*Initialisation ($n = 1$) :* $4 \times 3^{0} + 2 = 4 + 2 = 6 = v_1$ : $P(1)$ est vraie. (On peut aussi contrôler : $4 \times 3 + 2 = 14 = v_2$ et $4 \times 9 + 2 = 38 = v_3$ ✔.)

*Hérédité :* soit $n \geq 1$ tel que $P(n)$ soit vraie, c'est-à-dire $v_n = 4 \times 3^{n-1} + 2$. Alors
$$
v_{n+1} = 3\,v_n - 4 = 3\left(4 \times 3^{n-1} + 2\right) - 4 = 4 \times 3^{n} + 6 - 4 = 4 \times 3^{n} + 2.
$$
C'est exactement $P(n+1)$, puisque $4 \times 3^{(n+1)-1} + 2 = 4 \times 3^{n} + 2$.

*Conclusion :* $P(1)$ est vraie et $P(n) \Rightarrow P(n+1)$ pour tout $n \geq 1$ : d'après le **principe de récurrence**, $v_n = 4 \times 3^{n-1} + 2$ pour tout entier $n \geq 1$.

:::remarque Leçon de cet exercice
Avant de démontrer une formule, **teste-la sur les premiers termes** : si elle échoue dès $n = 1$, elle est fausse et il est inutile de rédiger la récurrence. Ici, le nombre $2$ est le point fixe de la relation ($2 = 3 \times 2 - 4$) : la suite $w_n = v_n - 2$ vérifie $w_{n+1} = 3\,w_n$, elle est géométrique de raison $3$, ce qui explique la forme $4 \times 3^{n-1} + 2$.
:::
