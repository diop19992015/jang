---
titre: Sujet type BFEM — Équations, inéquations et encadrement (d'après BFEM 2022)
difficulte: 2
type: bfem
annee: 2022
indices:
  - Réduis l'équation en faisant disparaître les termes de degré 1 des deux côtés.
  - Pour l'inéquation, commence par le signe de la quantité irrationnelle.
  - Racine carrée et encadrement vont de pair : propage les inégalités.
---

## Énoncé

**1)** Résous dans $\mathbb{R}$ l'équation $8x^2-6x+7=2x^2-6x+19$. *(1,5 pt)*

**2)** On considère l'inéquation $3(x-4)(x+2)\leqslant0$.

a) Détermine le signe de $5-3\sqrt5$ puis déduis-en que le réel $\sqrt5-1$ est solution de l'inéquation. *(1,5 pt)*

b) Résous l'inéquation dans $\mathbb{R}$. *(1 pt)*

**3)** Montre que $5\sqrt8-3\sqrt{18}+\sqrt{32}-\sqrt{50}=\sqrt2$. *(1 pt)*

**4)** Donne un encadrement de $2\sqrt3-1$ à $10^{-2}$ près, sachant que $1{,}732<\sqrt3<1{,}733$. *(1 pt)*

## Solution

**1)** Les termes en $-6x$ se simplifient :

$$
8x^2+7=2x^2+19 \;\Longrightarrow\; 6x^2=12 \;\Longrightarrow\; x^2=2
$$

$$
S=\{-\sqrt2\,;\sqrt2\}
$$

**2) a)** $(3\sqrt5)^2=9\times5=45$ et $5^2=25$ : comme $45>25$, on a $3\sqrt5>5$, donc $5-3\sqrt5<0$.

Pour $x=\sqrt5-1$ : $x-4=\sqrt5-5<0$ et $x+2=\sqrt5+1>0$, donc

$$
3(x-4)(x+2)=3(\sqrt5-5)(\sqrt5+1)=3(5+\sqrt5-5\sqrt5-5)=3\times(-4\sqrt5)=-12\sqrt5
$$

Or $-12\sqrt5<0$ : le réel $\sqrt5-1$ est bien solution de l'inéquation.

**b)** Racines : $x=4$ et $x=-2$. Le coefficient de $x^2$ ($+3$) est positif : le produit est négatif ou nul **entre** les racines :

$$
S=[-2\,;4]
$$

**3)** $\sqrt8=2\sqrt2$, $\sqrt{18}=3\sqrt2$, $\sqrt{32}=4\sqrt2$, $\sqrt{50}=5\sqrt2$ :

$$
5\times2\sqrt2-3\times3\sqrt2+4\sqrt2-5\sqrt2=10\sqrt2-9\sqrt2+4\sqrt2-5\sqrt2=\sqrt2
$$

**4)** $1{,}732<\sqrt3<1{,}733$ donne $3{,}464<2\sqrt3<3{,}466$, donc

$$
2{,}464<2\sqrt3-1<2{,}466
$$

Encadrement à $10^{-2}$ près : $2{,}46<2\sqrt3-1<2{,}47$.
