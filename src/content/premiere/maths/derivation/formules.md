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
- $f$ dérivable en $a$ $\Rightarrow$ $f$ continue en $a$ (la réciproque est fausse).
- $f'(a)$ est aussi la pente de la tangente et la vitesse de variation en $a$.
:::

## Dérivées usuelles

| $f(x)$ | $f'(x)$ | Dérivabilité |
| --- | --- | --- |
| $k$ | $0$ | $\mathbb{R}$ |
| $x$ | $1$ | $\mathbb{R}$ |
| $x^n$ ($n \in \mathbb{N}^*$) | $n x^{n-1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $\mathbb{R}^*$ |
| $\dfrac{1}{x^n}$ | $-\dfrac{n}{x^{n+1}}$ | $\mathbb{R}^*$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $]0\,;\,+\infty[$ |
| $\ln x$ | $\dfrac{1}{x}$ | $]0\,;\,+\infty[$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $\sin x$ | $\cos x$ | $\mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $\mathbb{R}$ |

## Règles d’opération

:::formule Somme et multiple
$$
(u + v)' = u' + v' \qquad (k\,u)' = k\,u'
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

:::formule Composée
$$
(v \circ u)'(x) = u'(x)\,v'(u(x))
$$
:::

:::formule Puissance
$$
(u^n)' = n\,u^{n-1}\,u'
$$
:::

:::formule Racine et inverse composées
$$
\left(\sqrt{u}\right)' = \frac{u'}{2\sqrt{u}} \qquad \left(\frac{1}{u}\right)' = -\frac{u'}{u^2} \quad (u > 0)
$$
:::

:::formule Exponentielle et logarithme composés
$$
(e^{u})' = u'\,e^{u} \qquad (\ln u)' = \frac{u'}{u} \quad (u > 0)
$$
:::

:::remarque Développer avant de dériver
Il est souvent plus simple de développer $(x + 1)(x - 2)$ ou de réécrire $\dfrac{x^2 + 1}{x} = x + \dfrac{1}{x}$ avant de dériver : moins d’erreurs de formule.
:::

## Variations et extremums

:::formule Sens de variation
- $f' \geq 0$ sur $I$ $\Rightarrow$ $f$ croissante ;
- $f' \leq 0$ sur $I$ $\Rightarrow$ $f$ décroissante ;
- $f' = 0$ sur $I$ $\Rightarrow$ $f$ constante.
:::

:::formule Extremum local
$f$ dérivable sur un intervalle ouvert de $a$, extremum local en $a$ $\Rightarrow$ $f'(a) = 0$.

Changement de signe de $f'$ : $+ \to -$ (maximum), $- \to +$ (minimum).
:::

:::formule Tableau type de variations
| $x$ | $a$ | | $b$ | | $c$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $\ell_1$ | $\nearrow$ | $f(b)$ | $\searrow$ | $\ell_2$ |

avec les limites $\ell_1$, $\ell_2$ aux bornes.
:::

:::remarque À mémoriser absolument
- $(x^n)' = n x^{n-1}$ : l’exposant descend et diminue de $1$.
- $(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$, jamais $\dfrac{1}{\sqrt{x}}$.
- $(uv)' \neq u'v'$ et $\left(\dfrac{u}{v}\right)' \neq \dfrac{u'}{v'}$.
- Toujours donner le domaine **avant** de dériver.
:::
