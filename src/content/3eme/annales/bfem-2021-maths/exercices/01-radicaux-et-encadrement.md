---
titre: Sujet type BFEM — Radicaux et encadrement (d'après BFEM 2021)
difficulte: 2
type: bfem
annee: 2021
indices:
  - Cherche d'abord les carrés parfaits cachés dans les radicaux.
  - Pour rationaliser, multiplie par le conjugué du dénominateur.
  - Encadre avant de calculer : propage les inégalités pas à pas.
---

## Énoncé

**1.** On considère les réels suivants :

$$
P=(1-2\sqrt3)(1+2\sqrt3)^2 \qquad Q=2\sqrt{50}-\sqrt{72}+\sqrt2\times\sqrt8
$$

a) Détermine les entiers $a$, $b$ tels que $P=a+b\sqrt3$. *(1,5 pt)*

b) Simplifie $Q$ sous la forme $a+b\sqrt2$ avec $a$ et $b$ des entiers relatifs. *(1,5 pt)*

**2.** On pose $u=\dfrac{5}{4-\sqrt7}$.

a) Montre que $u=\dfrac{20+5\sqrt7}{9}$. *(1,5 pt)*

b) Donne un encadrement de $u$ à $10^{-1}$ près sachant que $2{,}64<\sqrt7<2{,}65$. *(1,5 pt)*

**3.** Soient $p=\sqrt{9-4\sqrt5}$ et $q=\sqrt{9+4\sqrt5}$.

a) Calcule $p^2$ et $q^2$. *(1 pt)*

b) En déduis la valeur exacte de $p+q$. *(1,5 pt)*

## Solution

**1. a)** On développe avec l'égalité remarquable $(a-b)(a+b)=a^2-b^2$ :

$$
P=\big[(1-2\sqrt3)(1+2\sqrt3)\big](1+2\sqrt3)=(1-12)(1+2\sqrt3)=-11-22\sqrt3
$$

Donc $a=-11$ et $b=-22$.

**b)** $\sqrt{50}=5\sqrt2$, $\sqrt{72}=6\sqrt2$, $\sqrt2\times\sqrt8=\sqrt{16}=4$ :

$$
Q=10\sqrt2-6\sqrt2+4=4+4\sqrt2
$$

Donc $a=4$ et $b=4$.

**2. a)** On multiplie numérateur et dénominateur par le conjugué $4+\sqrt7$ :

$$
u=\frac{5(4+\sqrt7)}{(4-\sqrt7)(4+\sqrt7)}=\frac{20+5\sqrt7}{16-7}=\frac{20+5\sqrt7}{9}
$$

**b)** $2{,}64<\sqrt7<2{,}65$ donne $13{,}2<5\sqrt7<13{,}25$, donc $33{,}2<20+5\sqrt7<33{,}25$, d'où

En divisant par 9 : $3{,}688<u<3{,}695$. Encadrement à $10^{-1}$ près : $3{,}6<u<3{,}7$.

**3. a)**

$$
p^2=9-4\sqrt5 \qquad q^2=9+4\sqrt5
$$

**b)** $(p+q)^2=p^2+q^2+2pq$ avec $pq=\sqrt{(9-4\sqrt5)(9+4\sqrt5)}=\sqrt{81-80}=1$ :

$$
(p+q)^2=9-4\sqrt5+9+4\sqrt5+2=20 \;\Longrightarrow\; p+q=\sqrt{20}=2\sqrt5
$$

($p$ et $q$ sont positifs, donc $p+q>0$ et l'on peut prendre la racine carrée.)
