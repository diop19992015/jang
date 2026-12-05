---
titre: Parité, périodicité et sens de variation d’une composée
difficulte: 1
type: entrainement
indices:
  - Pour la parité, vérifie d'abord que le domaine est symétrique puis calcule $f(-x)$.
  - Pour la périodicité, cherche $T$ tel que $f(x + T) = f(x)$ pour tout $x$ (regarde la période de $\cos(3x)$).
  - Pour la composée, identifie $g$ puis $f$ et utilise le tableau des signes.
---

## Énoncé

On considère les fonctions suivantes :
$$
f(x) = x^2 - 4, \qquad g(x) = \frac{1}{x}, \qquad h(x) = \cos(3x).
$$

1. Déterminer si $f$ est paire ou impaire, en justifiant.
2. Déterminer si $g$ est paire ou impaire, en justifiant (préciser le domaine).
3. Déterminer la plus petite période positive de $h$.

On considère ensuite la fonction $u$ définie par
$$
u(x) = \sqrt{x + 2} \quad \text{sur} \quad [-2\,;+\infty[.
$$

4. Identifier une fonction $g$ croissante et une fonction $f$ telles que $u = f \circ g$.
5. Déterminer le sens de variation de $u$ en utilisant la règle de la composée.

## Solution

**1.** Le domaine de $f$ est $\mathbb{R}$, **symétrique** par rapport à $0$ : la parité est définie.
$$
f(-x) = (-x)^2 - 4 = x^2 - 4 = f(x).
$$
Donc
$$
\boxed{f \text{ est paire}}
$$

*(Symétrie par rapport à l'axe des ordonnées.)*

**2.** Le domaine de $g$ est $\mathbb{R} \setminus \{0\} = \mathbb{R}^*$, **symétrique** ($x \in \mathbb{R}^* \Rightarrow -x \in \mathbb{R}^*$).
$$
g(-x) = \frac{1}{-x} = -\frac{1}{x} = -g(x).
$$
Donc
$$
\boxed{g \text{ est impaire}}
$$

*(Symétrie par rapport à l'origine.)*

**3.** Cherchons $T$ tel que $h(x + T) = h(x)$ pour tout $x$ :
$$
h(x + T) = \cos(3(x + T)) = \cos(3x + 3T).
$$
Il faut $3T = 2\pi$ (plus petite valeur positive), donc
$$
\boxed{T = \frac{2\pi}{3}}
$$

*Vérification :* $\cos\left(3x + 2\pi\right) = \cos 3x$ $ \checkmark$

**4.** On prend $g(x) = x + 2$ (**croissante** sur $\mathbb{R}$, linéaire de pente $1 > 0$) et $f(u) = \sqrt{u}$ (**croissante** sur $[0\,;+\infty[$, qui est bien $g([-2\,;+\infty[) = [0\,;+\infty[$).
$$
u = f \circ g, \qquad (f \circ g)(x) = \sqrt{x + 2} \ \checkmark
$$

**5.** Sur $[-2\,;+\infty[$ :
- $g$ est **croissante** ;
- $f$ est **croissante** sur $g(I) = [0\,;+\infty[$ ;
- d'après le tableau : $+ \times + = +$.

$$
\boxed{u \text{ est croissante sur } [-2\,;+\infty[}
$$

*Contrôle :* $u(-2) = 0$, $u(2) = 2$, $u(14) = 4$ : bien croissante $ \checkmark$

:::remarque Pourquoi séparer $f$ et $g$ ?
La règle du tableau de variation ne s'applique qu'à une **vraie composée** : ici $x \mapsto x + 2$ puis $u \mapsto \sqrt{u}$. Écrire « $\sqrt{x+2}$ est croissante car $\sqrt{\ }$ est croissante » saute l'étape : le correcteur attend l'identification de $g$, le sens de $g$, le sens de $f$ **sur l'image de $g$**, puis la conclusion.
:::
