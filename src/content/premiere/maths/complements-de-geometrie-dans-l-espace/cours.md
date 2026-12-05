---
titre: Compléments de géométrie dans l’espace
accroche: Vecteurs et repérage · Plans, droites et sphère
series: S2, S4, S5
ordre: 50
duree: 45
demo: false
objectifs:
  - Vecteurs et repérage
  - Plans, droites et sphère
---

:::remarque À quoi ça sert au BAC ?
Les sujets de géométrie dans l’espace du BAC (S2, S4, S5) commencent presque toujours par le même triptyque : écrire les coordonnées d’un vecteur, reconnaître l’alignement ou la coplanarité de points, puis déterminer l’équation d’une droite ou d’un plan et vérifier l’appartenance d’un point. L’équation d’une sphère (centre et rayon) revient elle aussi régulièrement. Ce sont des points « procéduraux » : une méthode bien appliquée les décroche tous.
:::

## Rappels : vecteurs et repérage dans l’espace

Un vecteur de l’espace se décrit par ses **coordonnées** dans une base. Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j},\vec{k})$,
$$
\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A).
$$

:::formule Opérations sur les coordonnées
- Somme : $\overrightarrow{AB} + \overrightarrow{CD} = (x_1 + x_2\,;\,y_1 + y_2\,;\,z_1 + z_2)$.
- Multiple : $k\,\overrightarrow{AB} = (kx\,;\,ky\,;\,kz)$.
- Égalité : $\overrightarrow{AB} = \overrightarrow{CD} \iff x_B - x_A = x_D - x_C$ (et de même pour $y$ et $z$).
- Norme : $\left\|\overrightarrow{AB}\right\| = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$.
:::

:::definition Base et repère
Trois vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ forment une **base** de l’espace si et seulement s’ils ne sont **pas coplanaires** : il n’existe pas de réels $\alpha$, $\beta$ tels que $\vec{w} = \alpha\vec{u} + \beta\vec{v}$.

Un **repère** est un triplet $(O\,;\,\vec{u},\vec{v},\vec{w})$ où $O$ est un point (l’origine) et $(\vec{u},\vec{v},\vec{w})$ une base. Dans un repère, tout vecteur possède des coordonnées **uniques**.
:::

## Colinéarité et coplanarité

:::formule Critères à connaître
- $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AC} = k\,\overrightarrow{AB}$, c’est-à-dire
$$
x_C - x_A = k(x_B - x_A), \quad y_C - y_A = k(y_B - y_A), \quad z_C - z_A = k(z_B - z_A)
$$
avec le **même** réel $k$ pour les trois coordonnées.
- $A$, $B$, $C$, $D$ sont **coplanaires** si et seulement s’il existe $\alpha$, $\beta \in \mathbb{R}$ tels que
$$
\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}.
$$
:::

:::exemple Vérifier l’alignement
$A(1\,;\,2\,;\,3)$, $B(3\,;\,6\,;\,9)$, $C(-1\,;\,0\,;\,1)$.

$\overrightarrow{AB} = (2\,;\,4\,;\,6)$ et $\overrightarrow{AC} = (-2\,;\,-2\,;\,-2)$. Or il faudrait $k$ tel que $2k = -2$ (donc $k = -1$) et $4k = -2$ (donc $k = -\dfrac{1}{2}$) : le $k$ n’est pas unique, les vecteurs ne sont pas proportionnels. Les trois points **ne sont pas alignés**.
:::

:::exemple Vérifier la coplanarité
$A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$, $C(0\,;\,0\,;\,1)$, $D(1\,;\,1\,;\,-1)$.

$\overrightarrow{AB} = (-1\,;\,1\,;\,0)$, $\overrightarrow{AC} = (-1\,;\,0\,;\,1)$, $\overrightarrow{AD} = (0\,;\,1\,;\,-1)$.

On cherche $\alpha$, $\beta$ avec $\alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC} = \overrightarrow{AD}$ :
- deuxième coordonnée : $\alpha = 1$ ;
- première coordonnée : $-\alpha - \beta = 0$, donc $\beta = -1$ ;
- troisième coordonnée : $\beta = -1$ ✓ (cohérent).

Donc $\overrightarrow{AD} = \overrightarrow{AB} - \overrightarrow{AC}$ : les quatre points sont **coplanaires**.
:::

:::erreur Attention au troisième coefficient
Dans le test de coplanarité, il faut vérifier **les trois** coordonnées avec deux inconnues. Si les deux premières déterminent $\alpha$ et $\beta$ mais que la troisième échoue, les points ne sont pas coplanaires — c’est exactement le piège classique du BAC.
:::

## La droite dans l’espace

:::definition Équations paramétriques
Soit $A(x_A\,;\,y_A\,;\,z_A)$ un point de la droite $(d)$ et $\vec{u}(a\,;\,b\,;\,c)$ un vecteur directeur non nul. Le point $M(x\,;\,y\,;\,z)$ appartient à $(d)$ si et seulement s’il existe un réel $t$ tel que $\overrightarrow{AM} = t\,\vec{u}$, c’est-à-dire
$$
\left\{
\begin{aligned}
x &= x_A + a\,t \\
y &= y_A + b\,t \\
z &= z_A + c\,t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$
:::

:::formule Forme symétrique
Lorsque $a$, $b$, $c$ sont tous non nuls, on élimine le paramètre $t$ :
$$
\frac{x - x_A}{a} = \frac{y - y_A}{b} = \frac{z - z_A}{c}.
$$
:::

:::formule Équations cartésiennes (deux équations)
Toute droite de l’espace s’écrit aussi comme l’**intersection de deux plans** :
$$
(d) : \left\{\begin{aligned} a_1x + b_1y + c_1z + d_1 &= 0 \\ a_2x + b_2y + c_2z + d_2 &= 0 \end{aligned}\right.
$$
Les coefficients $(a_1\,;\,b_1\,;\,c_1)$ et $(a_2\,;\,b_2\,;\,c_2)$ sont les coordonnées des **normales** aux deux plans.
:::

:::exemple Équations d’une droite
La droite $(AB)$ avec $A(1\,;\,2\,;\,0)$ et $B(3\,;\,-1\,;\,4)$ a pour vecteur directeur
$$
\overrightarrow{AB} = (2\,;\,-3\,;\,4).
$$
Forme paramétrique : $x = 1 + 2t$, $y = 2 - 3t$, $z = 4t$.

Forme symétrique : $\dfrac{x - 1}{2} = \dfrac{y - 2}{-3} = \dfrac{z}{4}$.

Pour obtenir deux équations cartésiennes, on élimine $t$ par paires : $t = \dfrac{x-1}{2} = \dfrac{y-2}{-3}$ donne $-3(x-1) = 2(y-2)$, soit $3x + 2y - 7 = 0$ ; $t = \dfrac{x-1}{2} = \dfrac{z}{4}$ donne $4(x-1) = 2z$, soit $2x - z - 2 = 0$.
:::

## Le plan dans l’espace

:::definition Équation cartésienne
Un plan $\mathcal{P}$ de l’espace est l’ensemble des points $M(x\,;\,y\,;\,z)$ vérifiant
$$
ax + by + cz + d = 0,
$$
où le vecteur $\vec{n}(a\,;\,b\,;\,c)$, **non nul**, est un vecteur **normal** (perpendiculaire) au plan.

Si le plan passe par $A(x_A\,;\,y_A\,;\,z_A)$ et a pour normale $\vec{n}(a\,;\,b\,;\,c)$ :
$$
a(x - x_A) + b(y - y_A) + c(z - z_A) = 0.
$$
:::

:::methode Déterminer l’équation d’un plan
1. Trouver deux vecteurs du plan (par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$).
2. Trouver un vecteur $\vec{n}$ **perpendiculaire aux deux** (le plus souvent en devinant la normale, puis en vérifiant $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$).
3. Écrire $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$ et développer.
4. Vérifier en remplaçant les coordonnées des trois points donnés.
:::

:::exemple Plan passant par trois points
$A(1\,;\,0\,;\,0)$, $B(0\,;\,1\,;\,0)$, $C(0\,;\,0\,;\,1)$.

$\overrightarrow{AB} = (-1\,;\,1\,;\,0)$ et $\overrightarrow{AC} = (-1\,;\,0\,;\,1)$. Le vecteur $\vec{n}(1\,;\,1\,;\,1)$ vérifie
$$
\vec{n} \cdot \overrightarrow{AB} = -1 + 1 + 0 = 0, \qquad
\vec{n} \cdot \overrightarrow{AC} = -1 + 0 + 1 = 0.
$$
Donc $\vec{n}$ est normal au plan. En passant par $A(1\,;\,0\,;\,0)$ :
$$
1(x - 1) + 1(y - 0) + 1(z - 0) = 0 \iff x + y + z = 1.
$$
Vérification : $B$ donne $0 + 1 + 0 = 1$ ✓ et $C$ donne $0 + 0 + 1 = 1$ ✓.
:::

:::formule Appartenance et parallélisme
- $M(x_0\,;\,y_0\,;\,z_0) \in \mathcal{P}$ si et seulement si $ax_0 + by_0 + cz_0 + d = 0$.
- Deux plans $ax + by + cz + d = 0$ et $a'x + b'y + c'z + d' = 0$ sont **parallèles** (ou confondus) si et seulement si les vecteurs normaux sont proportionnels :
$$
\frac{a}{a'} = \frac{b}{b'} = \frac{c}{c'}.
$$
- Une droite de vecteur directeur $\vec{u}$ est **parallèle** à un plan de normale $\vec{n}$ si et seulement si $\vec{u} \cdot \vec{n} = 0$ (et le point n’appartient pas au plan).
:::

:::piege Un plan est défini par une seule équation
Une droite de l’espace exige **deux** équations (intersection de deux plans) ; un plan n’en exige qu’**une**. Écrire une seule équation pour une droite est une erreur qui fait perdre toute la question suivante.
:::

## La sphère

:::definition Équation d’une sphère
L’ensemble des points $M$ situés à une distance $R \geq 0$ d’un point $S(a\,;\,b\,;\,c)$ est la **sphère** de centre $S$ et de rayon $R$ :
$$
\left\| \overrightarrow{SM} \right\| = R \iff (x - a)^2 + (y - b)^2 + (z - c)^2 = R^2.
$$
:::

:::formule Forme développée
En développant, toute sphère s’écrit
$$
x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0,
$$
et l’on retrouve les caractéristiques par identification :
$$
S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t.
$$

La sphère existe si et seulement si $u^2 + v^2 + w^2 - t \geq 0$.
:::

:::exemple Lire centre et rayon
$$
x^2 + y^2 + z^2 - 4x + 6y - 2z + 9 = 0.
$$
Ici $2u = -4$, $2v = 6$, $2w = -2$, $t = 9$, donc $u = -2$, $v = 3$, $w = -1$ :
$$
S(2\,;\,-3\,;\,1), \qquad R^2 = 4 + 9 + 1 - 9 = 5, \quad R = \sqrt{5}.
$$
Vérification : $(x-2)^2 + (y+3)^2 + (z-1)^2 = x^2 + y^2 + z^2 - 4x + 6y - 2z + 14$, et $14 - 5 = 9$ ✓.
:::

:::remarque Sphère de diamètre $[AB]$
$M$ appartient à la sphère de diamètre $[AB]$ si et seulement si le triangle $AMB$ est rectangle en $M$, c’est-à-dire
$$
\overrightarrow{MA} \cdot \overrightarrow{MB} = 0.
$$
Cette condition, entièrement écrite en coordonnées, donne l’équation de la sphère sans chercher le centre.
:::

## Méthode type d’exercice de BAC

:::methode Le réflexe en cinq étapes
1. **Repérer** : écrire les coordonnées des points et calculer les vecteurs utiles.
2. **Colonner** : alignement ($\overrightarrow{AC} = k\,\overrightarrow{AB}$) ou coplanarité ($\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$).
3. **Écrire** l’équation : paramétrique ou symétrique pour une droite, cartésienne pour un plan.
4. **Vérifier** : remplacer les coordonnées des points donnés dans l’équation trouvée.
5. **Conclure** en phrases : « les points sont alignés », « $M$ appartient au plan », « la sphère a pour centre… et pour rayon… ».
:::

:::exemple Synthèse
Droite $(AB)$ avec $A(0\,;\,0\,;\,0)$, $B(1\,;\,2\,;\,3)$ : vecteur directeur $(1\,;\,2\,;\,3)$, équations paramétriques $x = t$, $y = 2t$, $z = 3t$.

Plan de normale $(1\,;\,2\,;\,3)$ passant par $A$ : $x + 2y + 3z = 0$.

La droite est **perpendiculaire** au plan, car son vecteur directeur est justement la normale du plan.
:::

## Ce qu’il faut retenir

- $\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ ; mêmes règles que dans le plan pour la somme et les multiples.
- **Alignement** : un seul rapport $k$ pour les trois coordonnées ; **coplanarité** : $\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$ avec **les trois** coordonnées vérifiées.
- Base = trois vecteurs non coplanaires ; repère = origine + base, tout vecteur a des coordonnées uniques.
- Droite : $\overrightarrow{AM} = t\,\vec{u}$ (paramétrique), ou forme symétrique, ou **deux** équations cartésiennes.
- Plan : **une** équation $ax + by + cz + d = 0$ ; $(a\,;\,b\,;\,c)$ est la normale ; l’appartenance se vérifie en remplaçant.
- Sphère : $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$ ; dans la forme développée, centre $(-u\,;\,-v\,;\,-w)$ et $R^2 = u^2 + v^2 + w^2 - t$.
- Toujours **vérifier** la solution en les points donnés : c’est gratuit et cela sécurise les points.
