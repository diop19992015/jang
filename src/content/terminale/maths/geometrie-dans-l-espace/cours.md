---
titre: Géométrie dans l’espace
accroche: Produit vectoriel, produit mixte · Transformations élémentaires de l’espace
series: S1, S3, STIDD
ordre: 29
duree: 45
demo: false
statut: publie
objectifs:
  - Produit vectoriel, produit mixte
  - Transformations élémentaires de l’espace
partie: Géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le produit vectoriel est l'outil qui calcule des **aires de parallélogrammes**, construit des **vecteurs normaux** à un plan (équation de plan, distance d'un point), et prouve des **perpendicularités** en espace. Le produit mixte calcule des **volumes** et teste la coplanarité. Les transformations élémentaires (translations, rotations, symétries) complètent la boîte à outils pour manipuler les figures de l'espace.
:::

## Produit vectoriel

:::definition Produit vectoriel
L'espace est orienté. Soient $\vec{u}$ et $\vec{v}$ deux vecteurs et $\theta$ une mesure de l'angle qu'ils forment. Si $\vec{u}$ et $\vec{v}$ sont colinéaires, leur **produit vectoriel** $\vec{u} \wedge \vec{v}$ (noté aussi $\vec{u} \times \vec{v}$) est le vecteur nul. Sinon, c'est l'unique vecteur tel que :

- $\vec{u} \wedge \vec{v}$ est **orthogonal** à $\vec{u}$ et à $\vec{v}$ ;
- $\|\vec{u} \wedge \vec{v}\| = \|\vec{u}\| \, \|\vec{v}\| \, |\sin \theta|$ (aire du parallélogramme) ;
- $(\vec{u}, \vec{v}, \vec{u} \wedge \vec{v})$ est un **triplet direct** (règle de la main droite).
:::

:::formule Calcul dans un repère
Dans un repère **orthonormé direct** $(O\,;\,\vec{i}, \vec{j}, \vec{k})$, si $\vec{u} = (x\,;\,y\,;\,z)$ et $\vec{v} = (x'\,;\,y'\,;\,z')$ :

$$
\vec{u} \wedge \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
x & y & z \\
x' & y' & z'
\end{vmatrix}
= (y z' - z y')\,\vec{i} - (x z' - z x')\,\vec{j} + (x y' - y x')\,\vec{k}.
$$

En particulier : $\vec{i} \wedge \vec{j} = \vec{k}$, $\vec{j} \wedge \vec{k} = \vec{i}$, $\vec{k} \wedge \vec{i} = \vec{j}$.
:::

:::formule Propriétés essentielles
- $\vec{u} \wedge \vec{v} = - \vec{v} \wedge \vec{u}$ (**anti-commutativité**) ;
- $(\lambda \vec{u}) \wedge \vec{v} = \lambda (\vec{u} \wedge \vec{v})$ ;
- $\vec{u} \wedge (\vec{v} + \vec{w}) = \vec{u} \wedge \vec{v} + \vec{u} \wedge \vec{w}$ (**distributivité**) ;
- $\vec{u} \wedge \vec{u} = \vec{0}$ ;
- $\vec{u} \wedge \vec{v} = \vec{0} \iff \vec{u}$ et $\vec{v}$ sont **colinéaires** ;
- $\|\vec{u} \wedge \vec{v}\|^2 = \|\vec{u}\|^2 \|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2$ (relation de Lagrange).
:::

:::exemple Calcul direct
$\vec{u} = (1\,;\,2\,;\,0)$ et $\vec{v} = (0\,;\,1\,;\,3)$ :

$$
\vec{u} \wedge \vec{v} = (2 \times 3 - 0 \times 1)\,\vec{i} - (1 \times 3 - 0 \times 0)\,\vec{j} + (1 \times 1 - 2 \times 0)\,\vec{k} = (6\,;\,-3\,;\,1).
$$

Vérification : $(6\,;\,-3\,;\,1) \cdot (1\,;\,2\,;\,0) = 6 - 6 + 0 = 0$ ✓ et $(6\,;\,-3\,;\,1) \cdot (0\,;\,1\,;\,3) = -3 + 3 = 0$ ✓.
:::

:::methode Construire un vecteur normal à un plan
1. Trouver deux vecteurs directeurs $\vec{u}$ et $\vec{v}$ du plan.
2. Calculer $\vec{n} = \vec{u} \wedge \vec{v}$ : il est orthogonal aux deux, donc normal au plan.
3. Équation du plan passant par $M_0$ de vecteur normal $\vec{n} = (a\,;\,b\,;\,c)$ :

$$
a(x - x_0) + b(y - y_0) + c(z - z_0) = 0.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser l'ordre des vecteurs et oublier le signe : $\vec{v} \wedge \vec{u} = - \vec{u} \wedge \vec{v}$.
2. Prendre le produit scalaire au lieu du produit vectoriel (le produit scalaire donne un réel, pas un vecteur normal).
3. Oublier le signe « moins » devant la composante en $\vec{j}$ dans le développement du déterminant.
4. Confondre aire du parallélogramme ($\|\vec{u} \wedge \vec{v}\|$) et aire du triangle (la moitié).
:::

## Propriétés géométriques du produit vectoriel

:::formule Aires
$$
\text{aire du parallélogramme} = \|\vec{u} \wedge \vec{v}\|, \qquad
\text{aire du triangle} = \frac{1}{2} \|\vec{u} \wedge \vec{v}\|.
$$
:::

:::formule Triple produit vectoriel
$$
\vec{u} \wedge (\vec{v} \wedge \vec{w}) = (\vec{u} \cdot \vec{w})\,\vec{v} - (\vec{u} \cdot \vec{v})\,\vec{w}
$$

Mémo : « le produit vectoriel n'est **pas** associatif » ; développer avec la formule ci-dessus.
:::

:::formule Angle entre deux droites ou deux vecteurs
$$
\cos \theta = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \, \|\vec{v}\|}, \qquad
\sin \theta = \frac{\|\vec{u} \wedge \vec{v}\|}{\|\vec{u}\| \, \|\vec{v}\|}.
$$
:::

:::remarque Perpendicularité en espace
$\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$. Deux plans sont perpendiculaires si leurs vecteurs normaux le sont ; une droite de vecteur $\vec{d}$ est perpendiculaire à un plan de normale $\vec{n}$ si $\vec{d}$ et $\vec{n}$ sont colinéaires.
:::

## Produit mixte

:::definition Produit mixte
Le **produit mixte** de trois vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ est le scalaire :

$$
[\vec{u}, \vec{v}, \vec{w}] = (\vec{u} \wedge \vec{v}) \cdot \vec{w} =
\begin{vmatrix}
x & y & z \\
x' & y' & z' \\
x'' & y'' & z''
\end{vmatrix}.
$$
:::

:::formule Signification géométrique
$$
|[\vec{u}, \vec{v}, \vec{w}]| = \text{volume du parallélépipède défini par } \vec{u}, \vec{v}, \vec{w}
$$

- Volume du tétraèdre : $\dfrac{1}{6} \, |[\vec{AB}, \vec{AC}, \vec{AD}]|$.
- $[\vec{u}, \vec{v}, \vec{w}] = 0 \iff$ les trois vecteurs sont **coplanaires** (colinéaires ou non, le parallélépipède est écrasé).
:::

:::formule Propriétés
- Permutation circulaire : $[\vec{u}, \vec{v}, \vec{w}] = [\vec{v}, \vec{w}, \vec{u}] = [\vec{w}, \vec{u}, \vec{v}]$ ;
- Échanger deux vecteurs change le signe : $[\vec{v}, \vec{u}, \vec{w}] = -[\vec{u}, \vec{v}, \vec{w}]$ ;
- $[\vec{u}, \vec{u}, \vec{w}] = 0$.
:::

:::methode Tester la coplanarité de quatre points $A$, $B$, $C$, $D$
1. Construire trois vecteurs de même origine : $\vec{AB}$, $\vec{AC}$, $\vec{AD}$.
2. Calculer le produit mixte $[\vec{AB}, \vec{AC}, \vec{AD}]$.
3. S'il vaut $0$, les vecteurs sont coplanaires, donc $A$, $B$, $C$, $D$ sont coplanaires (alignements inclus).
:::

:::exemple Volume de tétraèdre
$A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(0\,;\,2\,;\,0)$, $D(0\,;\,0\,;\,3)$ :

$$
[\vec{AB}, \vec{AC}, \vec{AD}] =
\begin{vmatrix}
1 & 0 & 0 \\
0 & 2 & 0 \\
0 & 0 & 3
\end{vmatrix}
= 6.
$$

Volume du tétraèdre $= \dfrac{6}{6} = 1$ : c'est bien le sixième du volume du pavé $1 \times 2 \times 3 = 6$ (on retrouve aussi $\dfrac13 \times \text{aire}(ABC) \times AD = \dfrac13 \times \dfrac{1 \times 2}{2} \times 3 = 1$). ✓
:::

## Droites, plans et sphères

:::formule Représentations
- **Droite** passant par $A(x_A\,;\,y_A\,;\,z_A)$ et dirigée par $\vec{u}(a\,;\,b\,;\,c)$ : $\begin{cases} x = x_A + ta \\ y = y_A + tb \\ z = z_A + tc \end{cases}$, $t \in \mathbb{R}$.
- **Plan** de vecteur normal $\vec{n}(a\,;\,b\,;\,c)$ : équation $ax + by + cz + d = 0$.
- **Sphère** de centre $\Omega(\alpha\,;\,\beta\,;\,\gamma)$ et de rayon $R$ : $(x - \alpha)^2 + (y - \beta)^2 + (z - \gamma)^2 = R^2$.
:::

:::formule Distances
- Distance de $M$ au plan $\mathcal{P} : ax + by + cz + d = 0$ :
$$
d(M, \mathcal{P}) = \frac{|a x_M + b y_M + c z_M + d|}{\sqrt{a^2 + b^2 + c^2}} .
$$
- Distance de $M$ à la droite $\mathcal{D}$ passant par $A$ et dirigée par $\vec{u}$ :
$$
d(M, \mathcal{D}) = \frac{\|\overrightarrow{AM} \wedge \vec{u}\|}{\|\vec{u}\|} .
$$
:::

:::remarque Sphère et plan
Soit $d$ la distance du centre $\Omega$ au plan $\mathcal{P}$. Si $d > R$, ils n'ont aucun point commun ; si $d = R$, le plan est **tangent** à la sphère ; si $d < R$, leur intersection est un **cercle** de rayon $\sqrt{R^2 - d^2}$, centré au projeté orthogonal de $\Omega$ sur $\mathcal{P}$.
:::

:::erreur Le produit mixte n'est pas une aire
Le produit mixte est un **réel** (un volume signé). C'est le produit vectoriel qui est un vecteur. Confondre $(\vec{u} \wedge \vec{v}) \cdot \vec{w}$ et $\vec{u} \wedge (\vec{v} \cdot \vec{w})$ (qui n'a aucun sens) est une faute à proscrire.
:::

## Transformations élémentaires de l'espace

:::formule Tableau des transformations
| Transformation | Définition | Propriétés |
| --- | --- | --- |
| Translation de vecteur $\vec{v}$ | $\vec{OM'} = \vec{OM} + \vec{v}$ | isométrie directe, conserve orientations et parallélisme |
| Symétrie orthogonale d'un plan $\Pi$ | $M'$ tel que $\Pi$ est médiatrice de $[MM']$ | isométrie indirecte, conserve distances et angles |
| Symétrie centrale de centre $O$ | $\vec{OM'} = -\vec{OM}$ | isométrie **indirecte** dans l'espace (ce n'est pas une rotation) |
| Rotation d'axe $(\Delta)$ et d'angle $\alpha$ | rotation d'angle $\alpha$ dans chaque plan perpendiculaire à $(\Delta)$ | isométrie directe ; pour $\alpha = \pi$, c'est la symétrie orthogonale d'axe $(\Delta)$ (demi-tour) |
| Homothétie de centre $O$ et rapport $k$ | $\vec{OM'} = k \vec{OM}$ | similitude, multiplie les longueurs par $\vert k\vert$ |
:::

:::formule Composition
- Deux symétries orthogonales de plans **parallèles** = translation, de vecteur orthogonal aux plans et de norme le double de leur distance ;
- Deux symétries orthogonales de plans **sécants** = rotation d'axe leur droite d'intersection, d'angle le double de l'angle des plans ;
- Toute isométrie de l'espace est la composée d'au plus **quatre** symétries orthogonales par rapport à des plans.
:::

:::remarque Repères et transformations
Dans un repère, la translation s'écrit $\vec{OM'} = \vec{OM} + \vec{v}$ ; l'homothétie $\vec{OM'} = k\vec{OM}$. Une rotation se décrit par son axe et son angle, la règle de la main droite donnant le sens positif.
:::

:::piege Attention au sens de la rotation
On oriente l'axe par un vecteur directeur : avec le **pouce de la main droite** dans le sens de ce vecteur, les autres doigts indiquent le sens positif de rotation. Changer l'orientation de l'axe change le signe de l'angle.
:::

## Ce qu'il faut retenir

- **Produit vectoriel** $\vec{u} \wedge \vec{v}$ : orthogonal aux deux vecteurs, norme $= \|\vec{u}\|\|\vec{v}\||\sin\theta|$ (aire du parallélogramme), anti-commutatif ; $\vec{u} \wedge \vec{v} = \vec{0} \iff$ colinéaires.
- **Calcul** : déterminant $3 \times 3$ avec $\vec{i}, \vec{j}, \vec{k}$ en première ligne.
- **Normal à un plan** : $\vec{n} = \vec{u} \wedge \vec{v}$ avec $\vec{u}, \vec{v}$ directeurs ; équation $a(x-x_0) + b(y-y_0) + c(z-z_0) = 0$.
- **Produit mixte** $[\vec{u}, \vec{v}, \vec{w}] = (\vec{u} \wedge \vec{v}) \cdot \vec{w}$ : valeur absolue = volume du parallélépipède ; nul $\iff$ vecteurs coplanaires ; tétraèdre $= \frac{1}{6}$ du pavé.
- **Droites, plans, sphères** : représentation paramétrique, équation cartésienne, $d(M, \mathcal{P}) = \dfrac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2+b^2+c^2}}$, $d(M, \mathcal{D}) = \dfrac{\|\overrightarrow{AM} \wedge \vec{u}\|}{\|\vec{u}\|}$.
- **Transformations** : translations et rotations conservent l'orientation ; symétries par rapport à un plan et symétries centrales la changent ; deux symétries de plans = translation ou rotation.
