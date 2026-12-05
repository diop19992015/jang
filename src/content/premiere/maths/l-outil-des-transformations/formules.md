## Translation

:::formule Expression de l'image
$$
\overrightarrow{MM'} = \vec{v} \qquad M(x\,;\,y) \mapsto M'(x+a\,;\,y+b) \quad \text{avec } \vec{v}(a\,;\,b)
$$
:::

:::formule Propriété caractéristique
$T$ est une translation $\iff \overrightarrow{A'B'} = \overrightarrow{AB}$ pour tout couple de points $A$, $B$.
:::

:::remarque Points invariants
Aucun point invariant si $\vec{v} \neq \vec{0}$ ; tous les points sont invariants si $\vec{v} = \vec{0}$.
:::

## Homothétie

:::formule Définition et expression
$$
\overrightarrow{OM'} = k\,\overrightarrow{OM} \qquad M(x\,;\,y) \mapsto \big(a + k(x-a)\,;\,b + k(y-b)\big) \quad \text{avec } O(a\,;\,b)
$$
:::

| Rapport $k$ | Effet |
| --- | --- |
| $k = 1$ | identité (tous les points invariants) |
| $k = -1$ | symétrie centrale de centre $O$ |
| $0 < k < 1$ | réduction |
| $k > 1$ | agrandissement |
| $k < 0$ | $O$ est entre $M$ et $M'$ |

:::formule Propriétés
Longueurs multipliées par $\lvert k\rvert$ ; angles, alignements et parallélismes conservés ; un cercle de rayon $r$ est transformé en cercle de rayon $\lvert k\rvert\,r$.
:::

:::remarque Points invariants
Si $k \neq 1$ : le centre $O$ **seul**. Si $k = 1$ : tous les points du plan.
:::

## Symétries

:::formule Symétrie orthogonale
| Axe | Image de $M(x\,;\,y)$ |
| --- | --- |
| $(Ox)$ | $(x\,;\,-y)$ |
| $(Oy)$ | $(-x\,;\,y)$ |
| $x = a$ | $(2a - x\,;\,y)$ |
| $y = b$ | $(x\,;\,2b - y)$ |
:::

:::formule Symétrie centrale de centre $O(a\,;\,b)$
$$
M(x\,;\,y) \mapsto M'(2a - x\,;\,2b - y)
$$
:::

:::remarque Points invariants
Symétrie orthogonale : les points de l'axe. Symétrie centrale : le centre seul. Les deux conservent longueurs et angles.
:::

## Rotation

:::formule Définition
$$
\overline{OM'} = \overline{OM} \qquad \widehat{(OM\,;\,OM')} = \theta \ [2\pi]
$$
:::

:::formule Rotations usuelles de centre origine
| Angle | Image de $(x\,;\,y)$ |
| --- | --- |
| $90°$ direct | $(-y\,;\,x)$ |
| $-90°$ (ou $270°$ direct) | $(y\,;\,-x)$ |
| $180°$ | $(-x\,;\,-y)$ |
:::

:::remarque Points invariants
Le centre $O$ seul, sauf angle multiple de $2\pi$ (identité). Rotation de $180°$ = symétrie centrale.
:::

## Composées simples

:::formule Tableau des compositions
| Composée | Résultat |
| --- | --- |
| $T_{\vec{v}} \circ T_{\vec{w}}$ | $T_{\vec{v}+\vec{w}}$ |
| $H_{O,k} \circ H_{O,k'}$ (même centre) | $H_{O,kk'}$ |
| $R_{O,\alpha} \circ R_{O,\beta}$ (même centre) | $R_{O,\alpha+\beta}$ |
| $S \circ S$ (même axe) | identité |
| $S_1 \circ S_2$ (axes parallèles, distance $d$) | translation de norme $2d$, direction $\perp$ aux axes |
| $S_1 \circ S_2$ (axes sécants, angle $\alpha$) | rotation d'angle $2\alpha$, centre au point d'intersection |
:::

:::formule Sens des composées
- direct ◦ direct = **direct** ;
- direct ◦ indirect = **indirecte** ;
- indirect ◦ indirect = **direct**.
:::

:::remarque Méthode de composition
On lit $T_2 \circ T_1$ de **droite à gauche** : $T_1$ s'applique d'abord. On teste la formule obtenue sur deux points simples avant de conclure.
:::

## À mémoriser absolument

- $\overrightarrow{MM'} = \vec{v}$ pour la translation, $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ pour l'homothétie.
- Points invariants : **rien** (translation), **le centre** (homothétie si $k \neq 1$, rotation), **l'axe** (symétrie orthogonale).
- Rotation directe de $90°$ : $(x\,;\,y) \mapsto (-y\,;\,x)$.
- Axes parallèles à distance $d$ : translation de norme $2d$. Axes sécants d'angle $\alpha$ : rotation d'angle $2\alpha$.
- L'ordre d'une composition se lit de droite à gauche et ne se change pas au hasard.
