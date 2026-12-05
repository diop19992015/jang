## La translation

:::formule Définition et propriété caractéristique
$M'$ est l’image de $M$ par la translation de vecteur $\vec{u}$ si et seulement si
$$
\overrightarrow{MM'} = \vec{u}
$$
:::

:::formule Expression analytique
Si $\vec{u}(a\,;\,b)$ :
$$
M(x\,;\,y) \mapsto M'(x+a\,;\,y+b)
$$
:::

:::formule Vecteur image
Pour deux points $A$, $B$ et leurs images $A'$, $B'$ :
$$
\overrightarrow{A'B'} = \overrightarrow{AB}
$$
Un segment et son image ont même longueur et sont parallèles (ou confondus).
:::

:::remarque Propriétés conservées
Distances, angles, alignements, milieux, parallélisme. Si $\vec{u} \neq \vec{0}$, la translation **n’a aucun point fixe**.
:::

## L’homothétie

:::formule Définition et propriété caractéristique
$M'$ est l’image de $M$ par l’homothétie de centre $O$ et de rapport $k$ si et seulement si
$$
\overrightarrow{OM'} = k\,\overrightarrow{OM}
$$
:::

:::formule Expression analytique
$$
x' = x_O + k(x - x_O), \qquad y' = y_O + k(y - y_O)
$$

Si $O$ est l’origine : $M'(kx\,;\,ky)$.
:::

:::formule Vecteur image
Si $M_1'$, $M_2'$ sont les images de $M_1$, $M_2$ :
$$
\overrightarrow{M_1'M_2'} = k\,\overrightarrow{M_1M_2}
$$
:::

:::formule Rapports particuliers
| $k$ | Transformation |
| --- | --- |
| $1$ | identité |
| $0$ | tous les points en $O$ |
| $-1$ | symétrie centrale de centre $O$ |
| $2$ | distances à $O$ doublées |
| $\dfrac{1}{2}$ | distances à $O$ divisées par 2 |
:::

:::remarque Conservation et aires
Alignements, parallélisme, milieux, rapports de longueurs (en valeur absolue) et angles sont conservés. Les longueurs sont multipliées par $|k|$ et les **aires par $k^2$**.
:::

:::remarque Point fixe
Si $k \neq 1$, le **seul** point fixe est le centre $O$. Si $k = 1$, tous les points sont fixes.
:::

## Compositions

:::formule Compose
$$
T_{\vec{v}} \circ T_{\vec{u}} = T_{\vec{u}+\vec{v}} \qquad H(O\,;\,k') \circ H(O\,;\,k) = H(O\,;\,kk')
$$
:::

:::remarque Deux symétries centrales
La composée de la symétrie centrale de centre $O$ puis de celle de centre $O'$ est la translation de vecteur $2\overrightarrow{OO'}$.
:::

## À mémoriser absolument

- $\overrightarrow{MM'} = \vec{u}$ pour une translation ; $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ pour une homothétie.
- $M' = M + \vec{u}$ et $M' = O + k(M-O)$.
- $k = -1 \Rightarrow M' = 2O - M$ (symétrie centrale).
- Image d’un vecteur par $H(O\,;\,k)$ : multiplication par $k$ (signe compris).
- Aire multipliée par $k^2$, longueur par $|k|$.
