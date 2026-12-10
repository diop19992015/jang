## Suites arithmétiques

:::formule Définition
$$
u_{n+1} = u_n + r \quad \forall n \qquad (r \in \mathbb{R} \text{ : raison})
$$

Équivalent : $u_{n+1} - u_n = r$ constant.
:::

:::formule Terme général
$$
\boxed{u_n = u_0 + n r}
$$

$$
u_q = u_p + (q - p) r \quad \text{(pour tout } p,\, q \text{ entiers)}
$$
:::

:::formule Somme des $n$ premiers termes
$$
\boxed{S_n = u_0 + u_1 + \dots + u_{n-1} = n \cdot \frac{u_0 + u_{n-1}}{2}}
$$

$$
u_1 + u_2 + \dots + u_n = n \cdot \frac{u_1 + u_n}{2}
$$
:::

:::remarque Nombre de termes
De $u_a$ à $u_b$ **inclus**, il y a $b - a + 1$ termes. Ex. : de $u_0$ à $u_{99}$, il y a $100$ termes.
:::

:::formule Propriétés
- $(u_n)$ arithmétique $\iff$ $u_n = \alpha n + \beta$ (fonction affine en $n$) ;
- la somme de deux suites arithmétiques est arithmétique ;
- $u_n$ croissante $\iff r > 0$ ; décroissante $\iff r < 0$ ; constante $\iff r = 0$.
:::

## Suites géométriques

:::formule Définition
$$
u_{n+1} = q \, u_n \quad \forall n \qquad (q \in \mathbb{R}^* \text{ : raison})
$$

Équivalent : $\dfrac{u_{n+1}}{u_n} = q$ constant.
:::

:::formule Terme général
$$
\boxed{u_n = u_0 \, q^n}
$$

$$
u_q = u_p \, q^{q-p}
$$
:::

:::formule Somme des $n$ premiers termes ($q \neq 1$)
$$
\boxed{u_0 + u_1 + \dots + u_{n-1} = u_0 \, \frac{1 - q^n}{1 - q}}
$$

Formes équivalentes : $u_0 \dfrac{q^n - 1}{q - 1}$ ou $u_1 \dfrac{q^n - 1}{q - 1}$.
:::

:::formule Cas particuliers
| Cas | Somme $u_0 + \dots + u_{n-1}$ |
| --- | --- |
| $q = 1$ | $n \, u_0$ |
| $\vert q\vert < 1$, $n \to +\infty$ | $\dfrac{u_0}{1 - q}$ |
| $q = -1$ | $0$ si $n$ pair, $u_0$ si $n$ impair |
:::

:::remarque Propriétés
- $|q| < 1$ : suite **convergente** vers $0$ ; $q > 1$ : divergente vers $+\infty$ (si $u_0 > 0$) ;
- $(u_n)$ géométrique $\iff$ $\ln|u_n|$ est arithmétique (si $u_n \neq 0$) ;
- produit de deux suites géométriques de raisons $q_1$ et $q_2$ : suite géométrique de raison $q_1 q_2$.
:::

## Problèmes types

:::formule Intérêts composés
$$
C_n = C_0 (1 + i)^n \qquad \text{géométrique de raison } q = 1 + i
$$
:::

:::formule Croissance / décroissance
Arithmétique : $r > 0$ croissante, $r < 0$ décroissante.
Géométrique ($u_0 > 0$) : $q > 1$ croissante, $0 < q < 1$ décroissante vers $0$, $q < 0$ oscillante.
:::

:::remarque Somme d’une suite géométrique infinie
$$
\sum_{k=0}^{+\infty} u_0 q^k = \frac{u_0}{1 - q} \quad \text{si et seulement si } |q| < 1
$$

Ex. : $1 + \dfrac{1}{2} + \dfrac{1}{4} + \dots = \dfrac{1}{1 - \frac{1}{2}} = 2$.
:::
