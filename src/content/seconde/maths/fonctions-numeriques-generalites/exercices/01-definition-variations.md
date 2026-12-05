---
titre: Ensemble de définition, variations et parité
difficulte: 1
type: entrainement
indices:
  - Élimine d'abord les valeurs interdites (dénominateur, racine).
  - Développe f(-x) avant de conclure sur la parité.
  - Pour les variations, regarde le signe du coefficient de x.
---

## Énoncé

**1.** Déterminer l’ensemble de définition de chaque fonction :

a) $f(x)=\dfrac{1}{x+2}$

b) $g(x)=\sqrt{5-x}$

c) $h(x)=\dfrac{1}{\sqrt{x-3}}$

d) $k(x)=\dfrac{1}{x^2-9}$

**2.** Dire si chaque fonction est croissante, décroissante ou constante sur $\mathbb{R}$ :

a) $f(x)=4x-1$

b) $g(x)=-\dfrac{1}{2}x+3$

c) $h(x)=7$

**3.** Déterminer la nature (paire, impaire, ni l’un ni l’autre) de :

a) $f(x)=x^2-4$ ; b) $g(x)=x^3-2x$ ; c) $h(x)=x^2+3x$ ; d) $k(x)=\dfrac{1}{x}$

**4.** La courbe $y=f(x)$ passe par les points $(-3\,;6)$, $(0\,;6)$ et $(2\,;6)$.

a) Résoudre graphiquement $f(x)=6$.
b) Si $f$ est une droite, dire quelle est sa nature (croissante, décroissante, constante).

**5.** Donner l’ensemble de définition de $p(x)=\sqrt{x}$ puis celui de $q(x)=x^2$. Expliquer pourquoi ces deux fonctions ne sont pas définies sur le même ensemble.

## Solution

**1.** a) Le dénominateur ne doit pas être nul : $x+2\neq0$, soit $x\neq-2$.

$$
D_f=\mathbb{R}\setminus\{-2\}
$$

b) La racine carrée exige $5-x\geq0$, donc $x\leq5$ :

$$
D_g=]-\infty\,;5]
$$

c) Ici $x-3$ est au dénominateur ET sous la racine : il faut $x-3>0$ (strict, car la racine de 0 donnerait 0 au dénominateur).

$$
D_h=]3\,;+\infty[
$$

d) $x^2-9\neq0 \iff x\neq3$ et $x\neq-3$ :

$$
D_k=]-\infty\,;-3[\cup]-3\,;3[\cup]3\,;+\infty[
$$

**2.** a) $f(x)=4x-1$ : $a=4>0$, donc $f$ est **strictement croissante** sur $\mathbb{R}$.

b) $g(x)=-\dfrac{1}{2}x+3$ : $a=-\dfrac{1}{2}<0$, donc $g$ est **strictement décroissante** sur $\mathbb{R}$.

c) $h(x)=7=0\cdot x+7$ : $a=0$, donc $h$ est **constante** sur $\mathbb{R}$ (sa courbe est l’horizontale d’ordonnée 7).

**3.** a) $f(-x)=(-x)^2-4=x^2-4=f(x)$ : **paire**.

b) $g(-x)=(-x)^3-2(-x)=-x^3+2x=-(x^3-2x)=-g(x)$ : **impaire**.

c) $h(-x)=x^2-3x$, qui n’est ni $h(x)=x^2+3x$ ni $-h(x)=-x^2-3x$ : **ni paire ni impaire**.

d) $k(-x)=\dfrac{1}{-x}=-\dfrac{1}{x}=-k(x)$ : **impaire** (avec $D_k=\mathbb{R}^*$ symétrique).

**4.** a) Les trois points $(-3\,;6)$, $(0\,;6)$, $(2\,;6)$ ont pour ordonnée 6 : la courbe coupe l’horizontale $y=6$ en $x=-3$, $x=0$ et $x=2$. Les solutions de $f(x)=6$ sont donc :

$$
\{-3\,;0\,;2\}
$$

b) Si $f$ est une droite passant par trois points de même ordonnée, c’est la droite horizontale $y=6$ : la fonction est **constante**.

**5.** Pour $p(x)=\sqrt{x}$, la racine carrée exige $x\geq0$ :

$$
D_p=[0\,;+\infty[
$$

Pour $q(x)=x^2$, le carré d’un réel existe toujours :

$$
D_q=\mathbb{R}
$$

Les deux fonctions ne sont donc pas définies sur le même ensemble : la racine carrée n’accepte pas les négatifs, alors que le carré les accepte tous. Une étude de fonction commence toujours par le calcul de l’ensemble de définition.
