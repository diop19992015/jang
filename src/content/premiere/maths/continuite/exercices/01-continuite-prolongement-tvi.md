---
titre: Continuité, prolongement et TVI
difficulte: 1
type: entrainement
indices:
  - Pour vérifier la continuité en $a$, compare $\lim\limits_{x \to a} f(x)$ et $f(a)$.
  - Pour factoriser $x^2 - 3x + 2$, cherche deux produits de réels de somme $3$ et de produit $2$.
  - Pour le TVI, calcule $g(1)$ et $g(2)$ et regarde leurs signes.
---

## Énoncé

On considère la fonction $f$ définie sur $\mathbb{R} \setminus \{1\}$ par
$$
f(x) = \frac{x^2 - 3x + 2}{x - 1}.
$$

1. Factoriser $x^2 - 3x + 2$ puis simplifier l'expression de $f$.
2. Calculer $\lim\limits_{x \to 1} f(x)$.
3. $f$ est-elle définie en $1$ ? Est-elle continue en $1$ ? Que faut-il faire pour la rendre continue en $1$ ?

On considère ensuite la fonction $g$ définie par
$$
g(x) = x^3 + x - 2.
$$

4. Justifier que $g$ est continue sur $[1\,;2]$.
5. Calculer $g(1)$ et $g(2)$, puis démontrer, en utilisant le théorème des valeurs intermédiaires, que l'équation $x^3 + x - 2 = 0$ admet au moins une solution dans $[1\,;2]$.

## Solution

**1. Factorisation.** Cherchons deux réels de somme $3$ et de produit $2$ : $2$ et $1$.
$$
x^2 - 3x + 2 = (x - 2)(x - 1).
$$
Donc, pour $x \neq 1$ :
$$
f(x) = \frac{(x - 2)(x - 1)}{x - 1} = x - 2.
$$

**2. Limite.** Puisque $f(x) = x - 2$ pour $x \neq 1$ :
$$
\boxed{\lim_{x \to 1} f(x) = 1 - 2 = -1}
$$

**3. Continuité en $1$.** $f(1)$ n'est **pas définie** (le dénominateur s'annule) : la première condition de continuité échoue, donc $f$ **n'est pas continue en $1$**.

La limite $-1$ existe : c'est un **trou**. Pour rendre $f$ continue en $1$, on **prolonge par continuité** en posant
$$
f(1) = -1.
$$
La fonction prolongée $\tilde f(x) = x - 2$ sur $\mathbb{R}$ est alors continue partout.

**4. Continuité de $g$.** $g(x) = x^3 + x - 2$ est un **polynôme** : les fonctions polynomiales sont continues sur tout $\mathbb{R}$, donc en particulier sur $[1\,;2]$.

**5. Application du TVI.**
$$
g(1) = 1^3 + 1 - 2 = 0, \qquad g(2) = 2^3 + 2 - 2 = 8.
$$

$g$ est continue sur $[1\,;2]$ (question 4) et $0$ est compris entre $g(1) = 0$ et $g(2) = 8$ (ou : $g(1) = 0$ directement). D'après le **théorème des valeurs intermédiaires**, il existe $c \in [1\,;2]$ tel que $g(c) = 0$.

$$
\boxed{c = 1 \in [1\,;2] \text{ est une solution (le TVI en garantit au moins une)}}
$$

*Remarque :* ici la solution est même $c = 1$, puisque $g(1) = 0$. Le TVI aurait été indispensable si les signes avaient été opposés (par exemple sur $[1\,;2]$ avec $g(1) = -1$).

:::remarque Les bons réflexes
- Toujours **simplifier** avant de calculer une limite ;
- distinguer « limite existe » et « fonction définie » : les deux sont nécessaires ;
- pour le TVI : **continuité + intervalle + valeurs aux extrémités**.
:::
