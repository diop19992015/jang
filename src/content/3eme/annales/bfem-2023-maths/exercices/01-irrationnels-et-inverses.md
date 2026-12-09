---
titre: Sujet type BFEM — Irrationnels et inverses (d'après BFEM 2023)
difficulte: 2
type: bfem
annee: 2023
indices:
  - Avant d'ouvrir une racine carrée d'un carré, compare les deux termes.
  - Pour montrer que deux réels sont inverses, montre que leur produit vaut 1.
  - Encadre d'abord le radical, puis propage les inégalités.
---

## Énoncé

**1)** Écris l'expression $F=\sqrt{(3-\sqrt2)^2}+\sqrt{50}-\sqrt{32}+\sqrt9$ sous la forme $a\sqrt b+c$ avec $a$, $b$, $c$ entiers relatifs et $b>0$. *(1,5 pt)*

**2)** On pose $p=\dfrac{2}{\sqrt2+1}$ et $q=\dfrac{1}{2\sqrt2-2}$. Montre que $p$ et $q$ sont des inverses. *(2 pts)*

**3)** Soient $u=4\sqrt5-9$ et $v=\sqrt{161-72\sqrt5}$.

a) Détermine le signe de $u$. *(1 pt)*

b) Calcule $u^2$ et en déduis une forme simplifiée de $v$. *(1,5 pt)*

c) Encadre $u$ à $10^{-2}$ près sachant que $2{,}236<\sqrt5<2{,}237$. *(1 pt)*

## Solution

**1)** Comme $3>\sqrt2$ (car $9>2$), on a $\sqrt{(3-\sqrt2)^2}=3-\sqrt2$.

De plus $\sqrt{50}=5\sqrt2$, $\sqrt{32}=4\sqrt2$ et $\sqrt9=3$ :

$$
F=3-\sqrt2+5\sqrt2-4\sqrt2+3=6+2\sqrt2
$$

Donc $a=2$, $b=2$ et $c=6$.

**2)** Calculons le produit des dénominateurs :

$$
(\sqrt2+1)(2\sqrt2-2)=2\cdot2-2\sqrt2+2\sqrt2-2=4-2=2
$$

Donc

$$
p\times q=\frac{2}{(\sqrt2+1)(2\sqrt2-2)}=\frac{2}{2}=1
$$

$p$ et $q$ sont donc des réels inverses.

**3) a)** $(4\sqrt5)^2=16\times5=80$ et $9^2=81$ : comme $80<81$, on a $4\sqrt5<9$, donc

$$
u<0
$$

**b)**

$$
u^2=(4\sqrt5-9)^2=80-72\sqrt5+81=161-72\sqrt5
$$

Comme $u<0$, on a $v=\sqrt{u^2}=|u|=-u$, c'est-à-dire

$$
v=9-4\sqrt5
$$

**c)** $2{,}236<\sqrt5<2{,}237$ donne $8{,}944<4\sqrt5<8{,}948$. En changeant de signe puis en ajoutant 9 :

$$
-0{,}056<u<-0{,}052
$$

Encadrement à $10^{-2}$ près : $-0{,}06<u<-0{,}05$.
