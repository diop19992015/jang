---
titre: Polynômes, factorisation et fractions rationnelles
difficulte: 1
type: entrainement
indices:
  - Repère le terme de plus haut degré pour le degré.
  - Teste P(1), P(-1), P(2)… pour trouver un zéro.
  - Avant d'annuler dans une fraction, factorise complètement.
---

## Énoncé

**1.** Donner le degré et le coefficient directeur de chaque polynôme :

a) $P(x)=4x^3-2x+7$ ; b) $Q(x)=-x^5+3x^2$ ; c) $R(x)=9$ ; d) $S(x)=2x+x^6$

**2.** Calculer $P(1)$ et $P(-2)$ pour $P(x)=x^2-x-2$, puis en déduire la factorisation complète de $P$.

**3.** Déterminer les facteurs du premier degré de :

a) $A(x)=x^2-9$ ; b) $B(x)=x^2+6x+9$ ; c) $C(x)=x^2-5x+6$

**4.** Effectuer la division euclidienne de $P(x)=x^2+5x+6$ par $D(x)=x+2$ (quotient et reste), puis en déduire une factorisation de $P$.

**5.** Simplifier chaque fraction rationnelle et préciser l’ensemble de définition :

a) $\dfrac{x^2-9}{x+3}$ ; b) $\dfrac{x^2+2x}{x^2}$ ; c) $\dfrac{x^2-4}{x^2-4x+4}$

## Solution

**1.** a) $\deg(P)=3$, coefficient directeur $4$.

b) $\deg(Q)=5$, coefficient directeur $-1$.

c) $\deg(R)=0$ (constante non nulle), coefficient directeur $9$.

d) $\deg(S)=6$, coefficient directeur $1$ (le terme $2x$ n’est pas le plus haut degré).

**2.** 

$$
P(1)=1-1-2=-2 \neq0
$$

$$
P(-2)=4+2-2=4 \neq0
$$

Aucun zéro trouvé avec ces valeurs… cherchons encore : $P(2)=4-2-2=0$ ✔. Donc $(x-2)$ est facteur.

Pour factoriser complètement, on utilise les racines : $\Delta=1+8=9$, donc $x=\dfrac{1\pm3}{2}$, soit $x_1=2$ et $x_2=-1$.

$$
P(x)=(x-2)(x+1)
$$

Vérification : $(x-2)(x+1)=x^2-x-2$ ✔

**3.** a) $A(x)=x^2-9$ est une différence de carrés :

$$
A(x)=(x-3)(x+3)
$$

b) $B(x)=x^2+6x+9=(x+3)^2$ : facteur $(x+3)$ (racine double en $x=-3$).

c) $C(x)=x^2-5x+6$ : on cherche deux nombres de somme $-5$ et de produit $6$ : $-2$ et $-3$.

$$
C(x)=(x-2)(x-3)
$$

**4.** Division de $x^2+5x+6$ par $x+2$ :

- $x^2:x=x$ → $x(x+2)=x^2+2x$ ; reste : $(x^2+5x+6)-(x^2+2x)=3x+6$ ;
- $3x:x=3$ → $3(x+2)=3x+6$ ; reste : $0$.

Donc :

$$
Q(x)=x+3, \qquad R=0
$$

Le reste est nul, donc $(x+2)$ divise $P$ et :

$$
x^2+5x+6=(x+2)(x+3)
$$

**5.** a) Factorisation : $x^2-9=(x-3)(x+3)$, donc :

$$
\frac{x^2-9}{x+3}=\frac{(x-3)(x+3)}{x+3}=x-3, \qquad x\neq-3
$$

b) $x^2+2x=x(x+2)$ et $x^2=x\times x$, donc :

$$
\frac{x^2+2x}{x^2}=\frac{x(x+2)}{x\cdot x}=\frac{x+2}{x}, \qquad x\neq0
$$

c) $x^2-4=(x-2)(x+2)$ et $x^2-4x+4=(x-2)^2$, donc :

$$
\frac{x^2-4}{x^2-4x+4}=\frac{(x-2)(x+2)}{(x-2)^2}=\frac{x+2}{x-2}, \qquad x\neq2
$$

Dans les trois cas, les valeurs annulées restent exclues de l’ensemble de définition.
