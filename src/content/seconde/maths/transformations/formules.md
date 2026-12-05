## Translation

:::formule Règle
$$
\overrightarrow{MM'}=\vec{v}=(a\,;b) \iff M'(x+a\,;y+b)
$$
:::

| Propriété | Effet |
| --- | --- |
| Longueurs | conservées |
| Angles | conservés |
| Orientation | conservée |
| Composition de deux translations | $\vec{v_1}+\vec{v_2}$ |

:::remarque
Une translation transforme chaque droite en une droite **parallèle**.
:::

## Symétries

:::formule Symétrie centrale de centre $O$
$O$ est le milieu de $[MM']$. Si $O$ est l’origine : $M'(x\,;y)\mapsto M'(-x\,;-y)$.
:::

:::formule Symétrie axiale
| Axe | Image de $M(x\,;y)$ |
| --- | --- |
| $(Ox)$ : $y=0$ | $(x\,;-y)$ |
| $(Oy)$ : $x=0$ | $(-x\,;y)$ |
| $y=x$ | $(y\,;x)$ |
| $y=-x$ | $(-y\,;-x)$ |
:::

| Propriété | Symétrie centrale | Symétrie axiale |
| --- | --- | --- |
| Longueurs | conservées | conservées |
| Angles | conservés | conservés |
| Orientation | conservée | **inversée** |

:::remarque
La symétrie centrale est le cas particulier de l’homothétie de rapport $k=-1$.
:::

## Homothétie

:::formule Définition et coordonnées
$$
\overrightarrow{OM'}=k\,\overrightarrow{OM}, \qquad M'(kx\,;ky) \ (O \text{ origine})
$$
:::

| Rapport $k$ | Effet |
| --- | --- |
| $k>1$ | agrandissement |
| $0<k<1$ | réduction |
| $k=1$ | identité |
| $k=-1$ | symétrie centrale |

:::formule Effets sur les grandeurs
$$
\text{longueurs}\times|k|, \qquad \text{aires}\times k^2, \qquad \text{droites}\rightarrow\text{droites parallèles}
$$
:::

## Rotation

:::formule Coordonnées (centre $O$, angle $\alpha$)
$$
M'(x\cos\alpha-y\sin\alpha\,;\ x\sin\alpha+y\cos\alpha)
$$
:::

| Angle $\alpha$ | $\cos\alpha$ | $\sin\alpha$ | Image de $M(x\,;y)$ |
| --- | --- | --- | --- |
| $0°$ | $1$ | $0$ | $(x\,;y)$ |
| $90°$ | $0$ | $1$ | $(-y\,;x)$ |
| $180°$ | $-1$ | $0$ | $(-x\,;-y)$ |
| $270°$ | $0$ | $-1$ | $(y\,;-x)$ |

:::remarque
La rotation conserve les distances au centre : $OM'=OM$. Elle conserve aussi les angles et les longueurs, mais change l’orientation d’une figure selon l’angle.
:::

## Compositions

:::formule Cas particuliers
| Composition | Résultat |
| --- | --- |
| Translation $\vec{v_1}$ puis $\vec{v_2}$ | translation $\vec{v_1}+\vec{v_2}$ |
| Homothéties $k_1$ puis $k_2$ (même centre) | homothétie rapport $k_1k_2$ |
| Rotations (même centre) | rotation d’angle $\alpha_1+\alpha_2$ |
| Symétries d’axes parallèles | translation |
| Symétries d’axes perpendiculaires | rotation de $180°$ |
| Translation puis symétrie axiale | symétrie axiale d’axe translaté |
:::

:::remarque Ordre
$(t_2\circ t_1)(M)=t_2(t_1(M))$ : on applique $t_1$ **d’abord**. L’ordre compte en général.
:::
