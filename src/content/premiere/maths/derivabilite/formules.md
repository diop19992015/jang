## Définitions

:::formule Taux d’accroissement
$$
\tau(h) = \frac{f(a + h) - f(a)}{h} \qquad (h \neq 0)
$$
:::

:::formule Nombre dérivé
$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$
:::

:::formule Tangente en $a$
$$
y = f'(a)(x - a) + f(a)
$$
:::

:::remarque Propriétés
- $f$ dérivable en $a$ $\Rightarrow$ $f$ continue en $a$.
- $f'(a)$ est la pente de la tangente et la vitesse de variation en $a$.
- $|x|$ : continue partout, pas dérivable en $0$.
:::

## Dérivées usuelles

| $f(x)$ | $f'(x)$ | Ensemble |
| --- | --- | --- |
| $k$ | $0$ | $\mathbb{R}$ |
| $x$ | $1$ | $\mathbb{R}$ |
| $x^n$ ($n \in \mathbb{N}^*$) | $n x^{n-1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $\mathbb{R}^*$ |
| $\dfrac{1}{x^n}$ | $-\dfrac{n}{x^{n+1}}$ | $\mathbb{R}^*$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $]0\,;\,+\infty[$ |

## Opérations sur les dérivées

:::formule Somme et multiple
$$
(u + v)' = u' + v' \qquad (u - v)' = u' - v' \qquad (k\,u)' = k\,u'
$$
:::

:::formule Produit
$$
(uv)' = u'v + uv'
$$
:::

:::formule Quotient
$$
\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \qquad (v \neq 0)
$$
:::

:::formule Exemple type de quotient
$$
\left(\frac{x + 1}{x - 2}\right)' = \frac{(x - 2) - (x + 1)}{(x - 2)^2} = \frac{-3}{(x - 2)^2}
$$
:::

:::remarque Raccourcis
- $(uv)' = u'v + uv'$ : **pas** $u'v'$.
- $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ : numérateur « premier dérivé × second − premier × second dérivé », dénominateur au carré.
- Développer **avant** de dériver quand c’est possible : $\dfrac{x^2 + 3x}{x} = x + 3$ $(x \neq 0)$.
:::

## Méthode de calcul par la définition

:::formule Les 4 étapes
1. Écrire $\dfrac{f(a + h) - f(a)}{h}$ ;
2. développer et **soustraire** ;
3. **factoriser** $h$ puis simplifier ;
4. calculer la limite quand $h \to 0$.
:::

:::formule Exemple : $f(x) = x^2$ en $a$
$$
\frac{(a + h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h \ \xrightarrow[h \to 0]{} \ 2a
$$

Donc $f'(a) = 2a$, et plus généralement $(x^2)' = 2x$.
:::

:::remarque Après le calcul
Toujours conclure en phrase : « $f$ est dérivable en $a$ et $f'(a) = \dots$ » — la limite seule ne suffit pas.
:::
