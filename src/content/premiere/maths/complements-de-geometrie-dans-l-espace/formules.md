## Vecteurs et repérage

| Opération | Coordonnées |
| --- | --- |
| $\overrightarrow{AB}$ | $(x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ |
| $\overrightarrow{AB} + \overrightarrow{CD}$ | $(x_1 + x_2\,;\,y_1 + y_2\,;\,z_1 + z_2)$ |
| $k\,\overrightarrow{AB}$ | $(kx\,;\,ky\,;\,kz)$ |
| $\overrightarrow{AB} = \overrightarrow{CD}$ | $x_B - x_A = x_D - x_C$ et idem pour $y$, $z$ |

:::formule Norme d’un vecteur
$$
\left\|\overrightarrow{AB}\right\| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}
$$
:::

:::formule Alignement de trois points
$A$, $B$, $C$ alignés si et seulement s’il existe $k \in \mathbb{R}$ tel que $\overrightarrow{AC} = k\,\overrightarrow{AB}$ : le **même** $k$ doit convenir aux trois coordonnées.
:::

:::formule Coplanarité de quatre points
$A$, $B$, $C$, $D$ coplanaires si et seulement s’il existe $(\alpha\,;\,\beta) \in \mathbb{R}^2$ tel que
$$
\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}
$$
:::

:::remarque Base et repère
$(\vec{u},\vec{v},\vec{w})$ est une base de l’espace si et seulement si les trois vecteurs **ne sont pas coplanaires**. Dans le repère $(O\,;\,\vec{i},\vec{j},\vec{k})$, on a $\overrightarrow{OM} = x\vec{i} + y\vec{j} + z\vec{k}$ et $(x\,;\,y\,;\,z)$ est unique.
:::

## Droite

:::formule Représentation paramétrique
Point $A(x_A\,;\,y_A\,;\,z_A)$, vecteur directeur $\vec{u}(a\,;\,b\,;\,c)$ :
$$
\left\{
\begin{aligned}
x &= x_A + a\,t \\
y &= y_A + b\,t \\
z &= z_A + c\,t
\end{aligned}
\right.
\qquad t \in \mathbb{R}
$$
:::

:::formule Forme symétrique
Si $abc \neq 0$ :
$$
\frac{x - x_A}{a} = \frac{y - y_A}{b} = \frac{z - z_A}{c}
$$
:::

:::formule Équations cartésiennes
Une droite est l’intersection de **deux** plans :
$$
\left\{\begin{aligned} a_1x + b_1y + c_1z + d_1 &= 0 \\ a_2x + b_2y + c_2z + d_2 &= 0 \end{aligned}\right.
$$
:::

:::remarque Vocabulaire
Le vecteur $(a\,;\,b\,;\,c)$ est un **vecteur directeur** de la droite : tout multiple non nul convient. Sur la forme symétrique, chaque numérateur s’annule en un point de la droite : c’est un contrôle rapide.
:::

## Plan

:::formule Équation cartésienne
$$
ax + by + cz + d = 0 \qquad \vec{n}(a\,;\,b\,;\,c) \text{ normal au plan}
$$

Par le point $A$ avec normale $\vec{n}$ :
$$
a(x - x_A) + b(y - y_A) + c(z - z_A) = 0
$$
:::

:::formule Appartenance et parallélisme
- $M(x_0\,;\,y_0\,;\,z_0) \in \mathcal{P} \iff ax_0 + by_0 + cz_0 + d = 0$.
- Deux plans parallèles $\iff$ $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$.
- Droite $\parallel$ plan de normale $\vec{n}$ et vecteur directeur $\vec{u}$ $\iff$ $\vec{u} \cdot \vec{n} = 0$.
:::

:::remarque Trouver une normale avec trois points
Avec $\overrightarrow{AB}$ et $\overrightarrow{AC}$, chercher $\vec{n}(a\,;\,b\,;\,c)$ tel que
$$
a\Delta x_1 + b\Delta y_1 + c\Delta z_1 = 0 \quad \text{et} \quad a\Delta x_2 + b\Delta y_2 + c\Delta z_2 = 0,
$$
puis **vérifier** les deux relations avant d’écrire l’équation.
:::

## Sphère

:::formule Équation canonique
$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2
$$
centre $S(a\,;\,b\,;\,c)$, rayon $R$.
:::

:::formule Forme développée et identification
$$
x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0
$$

$$
S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t
$$

La sphère existe si et seulement si $u^2 + v^2 + w^2 - t \geq 0$.
:::

:::remarque Sphère de diamètre $[AB]$
$M$ est sur la sphère de diamètre $[AB]$ si et seulement si
$$
\overrightarrow{MA} \cdot \overrightarrow{MB} = 0
$$
(triangle $AMB$ rectangle en $M$). Si le centre obtenu est le milieu de $[AB]$, alors $[AB]$ est un diamètre.
:::

## À mémoriser absolument

- $\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ : toujours « arrivée moins départ ».
- Alignement : **un** rapport $k$ pour les **trois** coordonnées.
- Coplanarité : **deux** inconnues $\alpha$, $\beta$ et **trois** coordonnées à vérifier.
- Droite : **deux** équations (ou paramétrique). Plan : **une** équation.
- Normale au plan = coefficients $(a\,;\,b\,;\,c)$.
- Centre de la sphère : $(-u\,;\,-v\,;\,-w)$ avec le **signe opposé** à celui de $2u$, $2v$, $2w$.
