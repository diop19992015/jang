---
titre: Étudier et tracer les fonctions usuelles
difficulte: 1
type: entrainement
indices:
  - Commence toujours par l'ensemble de définition.
  - Pour une parabole, calcule le sommet avec les formules.
  - Pour 1/x, rappelle-toi que la décroissance porte sur chaque branche.
---

## Énoncé

**1.** Donner la valeur de :

a) $[3{,}8]$ ; b) $[-0{,}2]$ ; c) $[-4]$ ; d) $[2]$

**2.** Étudier les variations de $f(x)=x^2-2x-3$ : calculer le discriminant, le sommet, puis donner les intervalles de variation et les racines.

**3.** Donner l’ensemble de définition, la parité et les variations de $g(x)=\dfrac{1}{x^2}$.

**4.** Étudier la fonction homographique $h(x)=\dfrac{x+2}{x-1}$ : ensemble de définition, asymptotes, intersection avec l’axe des ordonnées, variation.

**5.** Donner l’ensemble de définition et les variations de $k(x)=\sqrt{x+4}$, puis calculer $k(5)$ et $k(12)$.

## Solution

**1.** La partie entière est le plus grand entier inférieur ou égal :

a) $[3{,}8]=3$ (car $3\leq3{,}8<4$)

b) $[-0{,}2]=-1$ (car $-1\leq-0{,}2<0$ : attention, l’entier est **négatif**)

c) $[-4]=-4$ (un entier est sa propre partie entière)

d) $[2]=2$

**2.** Pour $f(x)=x^2-2x-3$ : $a=1$, $b=-2$, $c=-3$.

Discriminant :

$$
\Delta=b^2-4ac=4+12=16>0.
$$

Sommet :

$$
x_S=-\frac{b}{2a}=1, \qquad y_S=-\frac{\Delta}{4a}=-\frac{16}{4}=-4.
$$

Le sommet est $S(1\,;-4)$. Comme $a=1>0$, la parabole est tournée vers le haut : c’est un **minimum**.

Racines :

$$
x=\frac{2\pm\sqrt{16}}{2}=\frac{2\pm4}{2}, \quad\text{soit}\quad x_1=-1 \ \text{et}\ x_2=3.
$$

Variations : décroissante sur $]-\infty\,;1[$, croissante sur $]1\,;+\infty[$.

**3.** $g(x)=\dfrac{1}{x^2}$ : le dénominateur ne doit pas être nul, donc

$$
D=\mathbb{R}^*.
$$

Parité : $g(-x)=\dfrac{1}{(-x)^2}=\dfrac{1}{x^2}=g(x)$ : la fonction est **paire** (symétrie par rapport à $(Oy)$).

Variations : pour $x>0$, $x^2$ croît donc $1/x^2$ décroît ; pour $x<0$, $x^2$ décroît donc $1/x^2$ croît. Donc $g$ est **décroissante sur $]0\,;+\infty[$** et **croissante sur $]-\infty\,;0[$**. Elle est toujours positive, avec asymptotes $x=0$ et $y=0$.

**4.** $h(x)=\dfrac{x+2}{x-1}$ :

- Ensemble de définition : $x-1\neq0$, donc $D=\mathbb{R}\setminus\{1\}$.
- Asymptote verticale : $x=1$.
- Asymptote horizontale : $y=\dfrac{a}{c}=\dfrac{1}{1}=1$.
- Intersection avec $(Oy)$ : $h(0)=\dfrac{0+2}{0-1}=-2$, donc le point $(0\,;-2)$.
- Variation : $ad-bc=1\times1-2\times1=-1<0$. La fonction est donc **croissante** sur $]-\infty\,;1[$ et sur $]1\,;+\infty[$ (chaque branche séparément).

Vérification : $h(2)=4$, $h(3)=2{,}5$ : sur $]1\,;+\infty[, la fonction diminue ? Non : $h(2)=4$ puis $h(3)=2{,}5$ : elle diminue. Reprenons le critère : $f(x)=\dfrac{ax+b}{cx+d}$ a pour dérivée $\dfrac{ad-bc}{(cx+d)^2}$. Ici $a=1$, $b=2$, $c=1$, $d=-1$, donc $ad-bc=1\times(-1)-2\times1=-1-2=-3<0$.

La dérivée est négative : $h$ est **décroissante** sur $]-\infty\,;1[$ et sur $]1\,;+\infty[$. Cohérent : $h(2)=4>h(3)=2{,}5$. ✔

**5.** $k(x)=\sqrt{x+4}$ : la racine exige $x+4\geq0$, donc

$$
D=[-4\,;+\infty[.
$$

La racine carrée est croissante et $x+4$ aussi : $k$ est **strictement croissante** sur $D$.

$$
k(5)=\sqrt{9}=3, \qquad k(12)=\sqrt{16}=4.
$$
