---
titre: Limites, prolongement et théorème des valeurs intermédiaires
difficulte: 1
type: entrainement
indices:
  - Dans la forme $\dfrac{0}{0}$, essaie de factoriser le numérateur et d’annuler le facteur $x - 1$ (licite car $x \to 1$ implique $x \neq 1$).
  - Pour $f(2)$, souviens-toi que $2$ doit appartenir à l’ensemble de définition.
  - Pour le TVI, commence par dire que $f$ est continue sur $[0\,;\,2]$.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par
$$
f(x) = \frac{x^2 - 3x + 2}{x - 1}.
$$

1. Calculer $\lim_{x \to 1} f(x)$ en factorisant le numérateur.
2. Peut-on prolonger $f$ par continuité en $1$ ? Si oui, donner la valeur à définir.
3. Calculer $f(2)$ et $\lim_{x \to 2} f(x)$. Que peut-on dire de la continuité de $f$ en $2$ ?
4. Soit $g$ la fonction définie sur $[0\,;\,2]$ par $g(x) = x^3 - 2$. Montrer que $g$ s’annule dans $]0\,;\,2[$.

## Solution

**1. Limite en $1$.**

Le numérateur se factorise :
$$
x^2 - 3x + 2 = (x - 1)(x - 2).
$$

Pour $x \neq 1$ :
$$
f(x) = \frac{(x - 1)(x - 2)}{x - 1} = x - 2.
$$

Puisque $x \to 1$ implique $x \neq 1$, la simplification est licite :
$$
\lim_{x \to 1} f(x) = \lim_{x \to 1} (x - 2) = 1 - 2 = -1.
$$

Donc $\lim_{x \to 1} f(x) = -1$.

**2. Prolongement par continuité.**

La limite en $1$ existe et est finie ($-1$), mais $f(1)$ n’est pas définie : la fonction n’est pas continue en $1$ telle quelle.

On peut donc la **prolonger par continuité** en posant :
$$
\tilde{f}(1) := -1,
$$
c’est-à-dire définir $\tilde{f}(x) = x - 2$ sur tout $\mathbb{R}$. La fonction étendue est alors un polynôme : continue sur $\mathbb{R}$.

**3. Continuité en $2$.**

$2 \in D_f$ (car $2 \neq 1$), donc $f(2)$ est définie :
$$
f(2) = \frac{2^2 - 3 \times 2 + 2}{2 - 1} = \frac{4 - 6 + 2}{1} = 0.
$$

D’autre part, $2$ est dans le domaine et $f(x) = x - 2$ au voisinage de $2$ :
$$
\lim_{x \to 2} f(x) = 2 - 2 = 0.
$$

On a bien
$$
\lim_{x \to 2} f(x) = 0 = f(2),
$$
donc **$f$ est continue en $2$**.

**4. Existence d’une racine par le TVI.**

On pose $g(x) = x^3 - 2$. La fonction $g$ est un polynôme : elle est continue sur $\mathbb{R}$, donc continue sur $[0\,;\,2]$.

Calculons aux bornes :
$$
g(0) = 0^3 - 2 = -2 < 0,
$$
$$
g(2) = 2^3 - 2 = 8 - 2 = 6 > 0.
$$

Comme $g(0)$ et $g(2)$ ont des signes contraires et que $g$ est continue sur $[0\,;\,2]$, d’après le **théorème des valeurs intermédiaires**, il existe $c \in \,]0\,;\,2[$ tel que
$$
g(c) = 0, \quad \text{c'est-à-dire} \quad c^3 = 2.
$$

La racine est donc comprise entre $0$ et $2$ (on peut préciser : $1 < \sqrt[3]{2} < 2$, car $1^3 = 1 < 2 < 8 = 2^3$).

:::remarque Ce qu’il faut retenir ici
Le prolongement par continuité « comble un trou » : la limite existe, on définit la valeur manquante. Le TVI, lui, prouve l’existence d’une solution sans la calculer : c’est exactement ce qui est demandé dans les sujets de BAC.
:::
