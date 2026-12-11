---
titre: Droites, plans, sphère
accroche: Représentation paramétrique d’une droite · Équation cartésienne d’un plan · Équation d’une sphère
series: S1, S3, STIDD
ordre: 20
duree: 45
demo: false
objectifs:
  - Représentation paramétrique d’une droite
  - Équation cartésienne d’un plan
  - Équation d’une sphère
---

:::remarque À quoi ça sert au BAC ?
Les chapitres de géométrie dans l’espace du BAC (S1, S3) s’ouvrent presque toujours sur « Déterminer une représentation paramétrique de la droite… », « Écrire une équation du plan passant par… » ou « Donner le centre et le rayon de la sphère… ». Ces trois questions sont purement mécaniques : avec la méthode du chapitre, elles se traitent en quelques lignes et débloquent la suite du sujet (appartenance, parallélisme, intersection).
:::

## La représentation paramétrique d’une droite

:::definition Droite passant par un point, de vecteur directeur
Soit $A(x_A\,;\,y_A\,;\,z_A)$ et $\vec{u}(a\,;\,b\,;\,c)$ un vecteur non nul. La droite $(d)$ passant par $A$ et de vecteur directeur $\vec{u}$ est l’ensemble des points $M(x\,;\,y\,;\,z)$ tels qu’il existe $t \in \mathbb{R}$ avec $\overrightarrow{AM} = t\,\vec{u}$ :
$$
(d) : \left\{
\begin{aligned}
x &= x_A + a\,t \\
y &= y_A + b\,t \\
z &= z_A + c\,t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Le réel $t$ est le **paramètre** : chaque valeur de $t$ donne un point de la droite, et tout point de la droite correspond à une valeur de $t$.
:::

:::exemple Droite passant par deux points
$A(-1\,;\,2\,;\,3)$ et $B(2\,;\,-1\,;\,6)$ :
$$
\overrightarrow{AB} = (3\,;\,-3\,;\,3),
$$
vecteur directeur proportionnel à $\vec{u}(1\,;\,-1\,;\,1)$. Donc
$$
(AB) : \left\{
\begin{aligned}
x &= -1 + t \\
y &= 2 - t \\
z &= 3 + t
\end{aligned}
\right.
\qquad t \in \mathbb{R}.
$$

Contrôle : $t = 0$ donne $A$ ✓, $t = 3$ donne $(2\,;\,-1\,;\,6) = B$ ✓.
:::

:::formule Forme symétrique
En éliminant le paramètre (on suppose $a$, $b$, $c$ non nuls), on obtient
$$
\frac{x - x_A}{a} = \frac{y - y_A}{b} = \frac{z - z_A}{c}.
$$

Pour la droite ci-dessus : $\dfrac{x + 1}{1} = \dfrac{y - 2}{-1} = \dfrac{z - 3}{1}$.
:::

:::remarque Droite donnée comme intersection de deux plans
Lorsque la droite est donnée par deux équations, on passe à la paramétrique en **choisissant un paramètre** pour une des inconnues. Exemple :
$$
\left\{\begin{aligned} x + y &= 4 \\ y + z &= 1 \end{aligned}\right.
$$
On pose $y = t$ : alors $x = 4 - t$ et $z = 1 - t$, donc
$$
\left\{\begin{aligned} x &= 4 - t \\ y &= t \\ z &= 1 - t \end{aligned}\right.
\qquad t \in \mathbb{R}.
$$
:::

:::erreur Les deux pièges de la paramétrique
1. Écrire les équations **sans** préciser $t \in \mathbb{R}$ : la droite est l’ensemble des points pour $t$ parcourant tout $\mathbb{R}$.
2. Oublier de vérifier un second point : après avoir écrit la droite, remplacez $t$ pour retrouver $B$ (ou un autre point donné). C’est le contrôle gratuit de la question.
:::

## L’équation cartésienne d’un plan

:::definition Équation cartésienne
Un plan $\mathcal{P}$ est l’ensemble des points $M(x\,;\,y\,;\,z)$ solution d’une équation
$$
ax + by + cz + d = 0,
$$
avec $(a\,;\,b\,;\,c) \neq (0\,;\,0\,;\,0)$ : c’est le vecteur **normal** $\vec{n}$ au plan.

Si le plan passe par $A(x_A\,;\,y_A\,;\,z_A)$ et a pour normale $\vec{n}(a\,;\,b\,;\,c)$ :
$$
a(x - x_A) + b(y - y_A) + c(z - z_A) = 0.
$$
:::

:::methode Écrire l’équation d’un plan
1. **Repérer un point** $A$ du plan.
2. **Trouver deux vecteurs** du plan ($\overrightarrow{AB}$, $\overrightarrow{AC}$…).
3. **Trouver un vecteur normal** $\vec{n}$ : $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$.
4. Écrire $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$, développer, **vérifier** avec les points donnés.
:::

:::exemple Plan défini par un point et une normale
Plan passant par $P(1\,;\,-2\,;\,0)$ avec $\vec{n}(2\,;\,1\,;\,-3)$ :
$$
2(x - 1) + 1(y + 2) - 3(z - 0) = 0 \iff 2x - 2 + y + 2 - 3z = 0 \iff 2x + y - 3z = 0.
$$

Contrôle avec $P$ : $2 \times 1 + (-2) - 3 \times 0 = 0$ ✓.
:::

:::exemple Plan passant par trois points
$D(1\,;\,0\,;\,0)$, $E(0\,;\,2\,;\,0)$, $F(0\,;\,0\,;\,3)$.

$\overrightarrow{DE} = (-1\,;\,2\,;\,0)$ et $\overrightarrow{DF} = (-1\,;\,0\,;\,3)$. On cherche $\vec{n}(a\,;\,b\,;\,c)$ :
- $\vec{n} \cdot \overrightarrow{DE} = -a + 2b = 0 \Rightarrow a = 2b$ ;
- $\vec{n} \cdot \overrightarrow{DF} = -a + 3c = 0 \Rightarrow a = 3c$.

En prenant $c = 2$ : $a = 6$, $b = 3$, donc $\vec{n}(6\,;\,3\,;\,2)$. En passant par $D(1\,;\,0\,;\,0)$ :
$$
6(x - 1) + 3y + 2z = 0 \iff 6x + 3y + 2z = 6.
$$

Vérifications : $E$ : $0 + 6 + 0 = 6$ ✓ ; $F$ : $0 + 0 + 6 = 6$ ✓.
:::

:::formule Appartenance et parallélisme
- $M(x_0\,;\,y_0\,;\,z_0) \in \mathcal{P} \iff ax_0 + by_0 + cz_0 + d = 0$.
- Plans parallèles : $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ (normales proportionnelles).
- Plans **perpendiculaires** : $\vec{n}_1 \cdot \vec{n}_2 = 0$.
- Droite parallèle à un plan : $\vec{u} \cdot \vec{n} = 0$ (et le point directeur n’appartient pas au plan).
:::

:::piege Une droite, deux équations ; un plan, une équation
Une droite de l’espace ne peut pas être décrite par une seule équation : elle est l’intersection de **deux** plans. Un plan, lui, est toujours défini par **une seule** équation. Inverser ces deux règles fait perdre la totalité des points de la question.
:::

## L’équation d’une sphère

:::definition Équation canonique
La sphère de centre $S(a\,;\,b\,;\,c)$ et de rayon $R$ est l’ensemble des points $M$ tels que $\left\|\overrightarrow{SM}\right\| = R$ :
$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2.
$$
:::

:::formule Forme développée et identification
$$
x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0
$$
$$
\text{centre } S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t
$$

La sphère est un **lieu géométrique non vide** si et seulement si $u^2 + v^2 + w^2 - t \geq 0$ (sinon, aucun point réel ne vérifie l’équation).
:::

:::exemple Passer de l’une à l’autre forme
Sphère de centre $S(2\,;\,-1\,;\,3)$ et de rayon $4$ :
$$
(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 16.
$$
Développement : $x^2 - 4x + 4 + y^2 + 2y + 1 + z^2 - 6z + 9 = 16$, soit
$$
x^2 + y^2 + z^2 - 4x + 2y - 6z - 2 = 0.
$$

Réciproquement, avec $2u = -4$, $2v = 2$, $2w = -6$, $t = -2$ : centre $(2\,;\,-1\,;\,3)$ et $R^2 = 4 + 1 + 9 + 2 = 16$ ✓.
:::

:::remarque Sphère de diamètre $[AB]$
$M$ appartient à la sphère de diamètre $[AB]$ si et seulement si $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ (triangle $AMB$ rectangle en $M$). Avec $A(0\,;\,0\,;\,0)$ et $B(2\,;\,4\,;\,6)$ :
$$
-x(2 - x) - y(4 - y) - z(6 - z) = 0 \iff x^2 + y^2 + z^2 - 2x - 4y - 6z = 0,
$$
qui se ramène à $(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 14$ : centre = milieu de $[AB]$, rayon = $\dfrac{AB}{2} = \sqrt{14}$.
:::

:::remarque Section d’une sphère par un plan
Un plan qui coupe une sphère la sectionne selon un **cercle**. Si $d$ est la distance du centre au plan et $R$ le rayon :
- $d < R$ : cercle de rayon $\sqrt{R^2 - d^2}$ ;
- $d = R$ : le plan est **tangent** (un seul point) ;
- $d > R$ : pas d’intersection.

Exemple : la sphère de centre $(2\,;\,-1\,;\,3)$ et de rayon $4$ coupée par le plan $z = 0$ : $d = 3 < 4$, la section est un cercle de rayon $\sqrt{16 - 9} = \sqrt{7}$.
:::

## Méthode type d’exercice

:::methode Le réflexe BAC en cinq étapes
1. **Identifier** ce qui est demandé : droite (paramétrique ? deux équations ?), plan (point + normale ? trois points ?), sphère (canonique ou développée ?).
2. **Calculer** les vecteurs ou les coefficients nécessaires.
3. **Écrire** l’équation complète (avec $t \in \mathbb{R}$ ou après développement).
4. **Vérifier** avec les points de l’énoncé : c’est rapide et cela sécurise la totalité des points.
5. **Conclure** en une phrase reprenant les mots exacts de la question (« donc $M$ appartient au plan », « le centre est… et le rayon vaut… »).
:::

:::exemple Mise en route d’un sujet
On vous demande une droite passant par $A(1\,;\,1\,;\,0)$ et $B(3\,;\,1\,;\,2)$ :

1. $\overrightarrow{AB} = (2\,;\,0\,;\,2)$, donc $\vec{u}(1\,;\,0\,;\,1)$ convient.
2. $(AB) : x = 1 + t,\ y = 1,\ z = t$ avec $t \in \mathbb{R}$.
3. Contrôle : $t = 2$ donne $(3\,;\,1\,;\,2) = B$ ✓.
4. Deux équations cartésiennes : $y = 1$ et $x - z = 1$.
:::

## Ce qu’il faut retenir

- Représentation paramétrique : un **point**, un **vecteur directeur**, et $t \in \mathbb{R}$ ; toujours contrôler avec un second point.
- Forme symétrique : $\dfrac{x - x_A}{a} = \dfrac{y - y_A}{b} = \dfrac{z - z_A}{c}$ (si $abc \neq 0$).
- Une droite = **deux** équations (intersection de plans) ; un plan = **une** équation $ax + by + cz + d = 0$.
- Normale au plan = coefficients $(a\,;\,b\,;\,c)$ ; trouver un plan, c’est trouver un point et un vecteur normal.
- Sphère canonique : $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$ ; dans la forme développée, centre $(-u\,;\,-v\,;\,-w)$ et $R^2 = u^2 + v^2 + w^2 - t$.
- Sphère de diamètre $[AB]$ : $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ ; centre = milieu de $[AB]$.
- **Vérifier** chaque équation trouvée avec les points donnés : c’est la garantie de ne pas perdre de points bêtement.
