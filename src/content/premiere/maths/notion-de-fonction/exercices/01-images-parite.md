---
titre: Images, antécédents et parité
difficulte: 1
type: entrainement
indices:
  - Pour $f(a)$, remplace simplement $x$ par $a$ en respectant le domaine.
  - Pour $f^{-1}(\{b\})$, résous $f(x) = b$ et liste **toutes** les solutions.
  - Avant de tester $f(-x)$, vérifie que le domaine est symétrique par rapport à $0$.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = 2x^2 - 8.
$$

1. Calculer $f(-2)$ et $f(0)$.
2. Déterminer $f^{-1}(\{0\})$, puis $f^{-1}(\{10\})$.
3. Dire si $f$ est paire, impaire ou ni l’un ni l’autre, et justifier.
4. Déterminer l’ensemble $f(\mathbb{R})$.

Soit ensuite $g$ définie sur $D_g = \,]-\infty\,;\,0\,]$ par $g(x) = 2x^2 - 8$.

5. Expliquer pourquoi $g$ n’est ni paire ni impaire.

## Solution

**1. Images de $-2$ et de $0$.**

On remplace $x$ par $-2$ :
$$
f(-2) = 2 \times (-2)^2 - 8 = 2 \times 4 - 8 = 8 - 8 = 0.
$$

On remplace $x$ par $0$ :
$$
f(0) = 2 \times 0^2 - 8 = -8.
$$

Donc $f(-2) = 0$ et $f(0) = -8$.

**2. Antécédents de $0$ et de $10$.**

$f^{-1}(\{0\})$ : on résout $f(x) = 0$ :
$$
2x^2 - 8 = 0 \quad \Longleftrightarrow \quad 2x^2 = 8 \quad \Longleftrightarrow \quad x^2 = 4 \quad \Longleftrightarrow \quad x = -2 \ \text{ou} \ x = 2.
$$
Donc $f^{-1}(\{0\}) = \{-2\,;\,2\}$.

$f^{-1}(\{10\})$ : on résout $f(x) = 10$ :
$$
2x^2 - 8 = 10 \quad \Longleftrightarrow \quad 2x^2 = 18 \quad \Longleftrightarrow \quad x^2 = 9 \quad \Longleftrightarrow \quad x = -3 \ \text{ou} \ x = 3.
$$
Donc $f^{-1}(\{10\}) = \{-3\,;\,3\}$.

Toutes les valeurs trouvées appartiennent bien au domaine $\mathbb{R}$ : elles sont toutes conservées.

**3. Parité de $f$.**

Le domaine $\mathbb{R}$ est symétrique par rapport à $0$ : si $x \in \mathbb{R}$ alors $-x \in \mathbb{R}$. On peut donc tester la parité. Pour tout $x \in \mathbb{R}$ :
$$
f(-x) = 2(-x)^2 - 8 = 2x^2 - 8 = f(x).
$$

Comme $f(-x) = f(x)$ pour tout $x$ du domaine, **$f$ est paire**. Son graphe est symétrique par rapport à l’axe des ordonnées.

**4. Ensemble des images.**

Pour tout réel $x$, $x^2 \geq 0$, donc $2x^2 \geq 0$ et $2x^2 - 8 \geq -8$. Réciproquement, la valeur $-8$ est atteinte en $x = 0$, et si $b > -8$, alors $x = \sqrt{\dfrac{b+8}{2}}$ est un antécédent.

Donc
$$
f(\mathbb{R}) = [-8\,;\,+\infty[.
$$

**5. Parité de $g$.**

$g$ a la même expression que $f$, mais son domaine est $D_g = \,]-\infty\,;\,0\,]$. Ce domaine **n’est pas symétrique** par rapport à $0$ : par exemple $-5 \in D_g$ mais $+5 \notin D_g$.

La condition préalable à la parité n’est donc pas remplie : **$g$ n’est ni paire ni impaire**. (Remarque : pour $x < 0$, le nombre $-x$ n’est pas dans $D_g$, donc $g(-x)$ n’existe même pas : on ne peut pas parler de parité.)

:::remarque Ce qu’il faut retenir de cet exercice
Le test de parité se fait **toujours** après contrôle du domaine : c’est le piège classique des fonctions restreintes à un intervalle non symétrique.
:::
