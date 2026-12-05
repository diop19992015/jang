## Représentation paramétrique d’une droite

:::formule Point et vecteur directeur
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

$(a\,;\,b\,;\,c)$ est un vecteur directeur de la droite (tout multiple non nul convient).
:::

:::formule Forme symétrique
Si $abc \neq 0$ :
$$
\frac{x - x_A}{a} = \frac{y - y_A}{b} = \frac{z - z_A}{c}
$$
:::

:::formule Deux équations cartésiennes
La droite est l’intersection de deux plans :
$$
\left\{\begin{aligned} a_1x + b_1y + c_1z + d_1 &= 0 \\ a_2x + b_2y + c_2z + d_2 &= 0 \end{aligned}\right.
$$

On les obtient en éliminant le paramètre par paires entre les trois équations paramétriques.
:::

:::remarque Droite donnée par deux équations
Choisis l’une des inconnues comme paramètre : si $\left\{\begin{aligned} x + y &= 4 \\ y + z &= 1 \end{aligned}\right.$, pose $y = t$, donc $x = 4 - t$ et $z = 1 - t$.
:::

## Équation cartésienne d’un plan

:::formule Forme générale
$$
ax + by + cz + d = 0, \qquad \vec{n}(a\,;\,b\,;\,c) \text{ normale au plan}
$$
:::

:::formule Point et normale
Par $A(x_A\,;\,y_A\,;\,z_A)$ avec normale $\vec{n}(a\,;\,b\,;\,c)$ :
$$
a(x - x_A) + b(y - y_A) + c(z - z_A) = 0
$$
:::

:::formule Trois points
Avec deux vecteurs du plan $\overrightarrow{AB}$ et $\overrightarrow{AC}$, trouver $\vec{n}$ tel que
$$
\vec{n} \cdot \overrightarrow{AB} = 0 \qquad \text{et} \qquad \vec{n} \cdot \overrightarrow{AC} = 0,
$$
puis utiliser le point $A$.
:::

:::formule Appartenance et position relative
- $M \in \mathcal{P} \iff ax_0 + by_0 + cz_0 + d = 0$.
- Plans parallèles $\iff$ $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$.
- Plans perpendiculaires $\iff$ $\vec{n}_1 \cdot \vec{n}_2 = 0$.
- Droite $\parallel$ plan $\iff$ $\vec{u} \cdot \vec{n} = 0$ (et le point directeur hors du plan).
:::

:::remarque Coefficients et normale
Les nombres $a$, $b$, $c$ sont **les coordonnées d’un vecteur normal** : multiplier toute l’équation par un réel non nul ne change pas le plan ($2x + 2y - 4z = 0$ et $x + y - 2z = 0$ décrivent le même plan).
:::

## Équation d’une sphère

:::formule Canonique
$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2
$$
centre $S(a\,;\,b\,;\,c)$, rayon $R$.
:::

:::formule Développée et identification
$$
x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0
$$

$$
S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t
$$

Condition d’existence : $u^2 + v^2 + w^2 - t \geq 0$.
:::

:::formule Sphère de diamètre $[AB]$
$$
\overrightarrow{MA} \cdot \overrightarrow{MB} = 0 \iff M \text{ sur la sphère}
$$

Centre = milieu de $[AB]$, rayon $= \dfrac{AB}{2} = \dfrac{\left\|\overrightarrow{AB}\right\|}{2}$.
:::

:::remarque Section d’une sphère par un plan
Si $d$ est la distance du centre au plan et $R$ le rayon : $d < R$ → cercle de rayon $\sqrt{R^2 - d^2}$ ; $d = R$ → plan tangent ; $d > R$ → intersection vide.
:::

## À mémoriser absolument

- Paramétrique : un point, un vecteur directeur, et $t \in \mathbb{R}$ ; contrôle avec le second point.
- Droite = **deux** équations ; plan = **une** équation.
- Normale au plan = $(a\,;\,b\,;\,c)$ ; plan parallèle → normales proportionnelles, plan perpendiculaire → produit scalaire nul.
- Sphère développée : centre $(-u\,;\,-v\,;\,-w)$ avec signes **opposés**, $R^2 = u^2 + v^2 + w^2 - t$.
- Sphère de diamètre $[AB]$ : $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.
