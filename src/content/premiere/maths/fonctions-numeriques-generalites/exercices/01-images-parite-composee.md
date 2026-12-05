---
titre: Images, parité, périodicité et fonctions composées
difficulte: 1
type: entrainement
indices:
  - Pour l’image directe, pense aux variations et aux extremums sur l’intervalle donné.
  - Pour l’image réciproque, résous une inégalité : ne remplace pas x par f(x).
  - Avant de parler de parité, vérifie que le domaine est symétrique.
---

## Énoncé

On considère $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 4$.

1. Déterminer $f([-2\,;\,3])$.
2. Déterminer $f^{-1}(]-\infty\,;\,5])$.
3. Dire si $f$ est paire, impaire ou ni l’un ni l’autre, et préciser la symétrie de sa courbe.
4. On note $g(x) = \sqrt{x}$ sur $[0\,;\,+\infty[$ et $h = g \circ f$. Déterminer le domaine de $h$ et l’expression de $h(x)$, puis calculer $h(3)$.
5. Déterminer une période de la fonction $u(x) = \cos(2x)$.

## Solution

**1.** $f$ est décroissante sur $]-\infty\,;\,0[$ et croissante sur $]0\,;\,+\infty[$, avec un minimum $f(0) = -4$. Sur $A = [-2\,;\,3]$ : $f(-2) = 0$, $f(0) = -4$ (minimum), $f(3) = 5$ (maximum). Donc
$$
f(A) = [-4\,;\,5].
$$

**2.** On résout $f(x) \leq 5$ :
$$
x^2 - 4 \leq 5 \iff x^2 \leq 9 \iff -3 \leq x \leq 3.
$$
Donc $f^{-1}(]-\infty\,;\,5]) = [-3\,;\,3]$. L’image réciproque est bien un **ensemble d’abscisses**, et non une valeur de $f$.

**3.** Le domaine $\mathbb{R}$ est symétrique, et $f(-x) = (-x)^2 - 4 = x^2 - 4 = f(x)$ : $f$ est **paire**. Sa courbe admet donc une **symétrie par rapport à l’axe des ordonnées**.

**4.** $h(x) = g(f(x)) = \sqrt{x^2 - 4}$. Il faut $x \in D_g$ et $f(x) \in [0\,;\,+\infty[$, c’est-à-dire $x^2 - 4 \geq 0$, soit $|x| \geq 2$. Donc
$$
D_h = ]-\infty\,;\,-2] \cup [2\,;\,+\infty[
$$
et $h(3) = \sqrt{9 - 4} = \sqrt{5}$.

**5.** $\cos(2(x + \pi)) = \cos(2x + 2\pi) = \cos(2x)$ pour tout $x$ : une période de $u$ est $T = \pi$. La **période fondamentale** est d’ailleurs $\pi$, car $\cos$ elle-même a pour période fondamentale $2\pi$.

:::remarque Vérification
Ta réponse est complète si elle contient $f([-2\,;\,3]) = [-4\,;\,5]$, $f^{-1}(]-\infty\,;\,5]) = [-3\,;\,3]$, la mention **paire**, le domaine $D_h$ et la période $\pi$.
:::
