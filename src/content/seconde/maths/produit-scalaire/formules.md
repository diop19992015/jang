## Définitions

:::formule Formules de base
$$
\vec{u}\cdot\vec{v}=\|\vec{u}\|\,\|\vec{v}\|\cos\theta
$$

$$
\vec{u}=(x_1\,;y_1),\ \vec{v}=(x_2\,;y_2) \implies \vec{u}\cdot\vec{v}=x_1x_2+y_1y_2
$$

$$
\|\vec{u}\|=\sqrt{\vec{u}\cdot\vec{u}}=\sqrt{x_1^2+y_1^2}
$$
:::

:::formule Propriétés
- $\vec{u}\cdot\vec{v}=\vec{v}\cdot\vec{u}$
- $\vec{u}\cdot(\vec{v}+\vec{w})=\vec{u}\cdot\vec{v}+\vec{u}\cdot\vec{w}$
- $\lambda(\vec{u}\cdot\vec{v})=(\lambda\vec{u})\cdot\vec{v}$
- $\vec{u}\cdot\vec{u}=\|\vec{u}\|^2$
:::

## Orthogonalité

:::formule Critères équivalents
Pour $\vec{u}$ et $\vec{v}$ non nuls :

$$
\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v}=0 \iff x_1x_2+y_1y_2=0 \iff \cos\theta=0
$$
:::

:::remarque Exemples de paires orthogonales
- $(1\,;0)$ et $(0\,;1)$ : vecteurs de la base ;
- $(a\,;b)$ et $(-b\,;a)$ : toujours perpendiculaires ;
- $(2\,;3)$ et $(3\,;-2)$ : $6-6=0$.
:::

## Angle entre deux vecteurs

:::formule Formule du cosinus
$$
\cos\theta=\frac{x_1x_2+y_1y_2}{\sqrt{x_1^2+y_1^2}\times\sqrt{x_2^2+y_2^2}}
$$
:::

| Signe du produit scalaire | Nature de l’angle |
| --- | --- |
| $>0$ | aigu ($<90°$) |
| $=0$ | droit ($=90°$) |
| $<0$ | obtus ($>90°$) |

:::remarque Valeurs remarquables
$\cos\theta=1/2 \Rightarrow \theta=60°$ ; $\cos\theta=\sqrt{2}/2 \Rightarrow \theta=45°$ ; $\cos\theta=\sqrt{3}/2 \Rightarrow \theta=30°$ ; $\cos\theta=0 \Rightarrow \theta=90°$ ; $\cos\theta=-1/2 \Rightarrow \theta=120°$.
:::

## Relations métriques

:::formule Pythagore généralisé
$$
\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2+2\vec{u}\cdot\vec{v}
$$

$$
\|\vec{u}-\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2-2\vec{u}\cdot\vec{v}
$$
:::

:::formule Relation d’Al-Khachi
Dans le triangle $ABC$ ($a=BC$, $b=AC$, $c=AB$) :

$$
a^2=b^2+c^2-2bc\cos A
$$

Cas particuliers :
- $\widehat{A}=90°$ : $a^2=b^2+c^2$ (Pythagore) ;
- $\widehat{A}=60°$ : $a^2=b^2+c^2-bc$ ;
- $\widehat{A}=120°$ : $a^2=b^2+c^2+bc$.
:::

:::remarque Comparer deux longueurs
$\|\vec{u}\|^2-\|\vec{v}\|^2=(\vec{u}-\vec{v})\cdot(\vec{u}+\vec{v})$ : pratique pour comparer des carrés de longueurs sans calculer de racines.
:::
