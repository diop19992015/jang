---
titre: Sujet type BFEM — QCM et droites du plan (d'après BFEM 2024)
difficulte: 2
type: bfem
annee: 2024
indices:
  - Un couple « solution » d'une équation vérifie l'équation, rien de plus.
  - La réciproque de Thalès se lit sur des points alignés dans le même ordre.
  - Pour un vecteur orthogonal, le produit scalaire est nul : ac + bd = 0.
---

## Énoncé

**1.** Dans le plan muni d'un repère orthonormé, on considère les points $A(2\,;3)$, $B(4\,;7)$, $C(-1\,;2)$ et $D(1\,;6)$.
a) Détermine les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$. *(1 pt)*
b) Que peut-on dire de ces deux vecteurs ? Justifie. *(1,5 pt)*

**2.** Soit $(C)$ la droite d'équation $2x-y+1=0$.
a) Vérifie que le point $P(1\,;3)$ appartient à $(C)$. *(1 pt)*
b) Le point $Q(-2\,;5)$ est-il sur $(C)$ ? *(1 pt)*

**3.** On considère les droites $(d_1)$ : $y=2x-3$ et $(d_2)$ : $y=2x+5$.
a) Que peut-on dire de $(d_1)$ et $(d_2)$ ? *(1 pt)*
b) $(d_3)$ est la droite passant par $O(0\,;0)$ et $R(4\,;2)$. Compare $(d_3)$ à $(d_1)$. *(2 pts)*

**4.** L'expression $h(x)=\dfrac{1}{3}x^2+2$ représente-t-elle une application affine ? Justifie. *(1,5 pt)*

## Solution

**1. a)** $\overrightarrow{AB}(4-2\,;7-3)=(2\,;4)$ et $\overrightarrow{CD}(1-(-1)\,;6-2)=(2\,;4)$.

**b)** Les deux vecteurs ont les **mêmes coordonnées** : ils sont égaux, $\overrightarrow{AB}=\overrightarrow{CD}$. Les droites $(AB)$ et $(CD)$ sont donc parallèles, et $ABDC$ est un parallélogramme ($C$ n'est pas sur $(AB)$, d'équation $y=2x-1$).

**2. a)** $2\times1-3+1=0$ : la relation est vérifiée, donc $P\in(C)$.

**b)** $2\times(-2)-5+1=-8\neq0$ : le point $Q$ n'appartient pas à $(C)$.

**3. a)** $(d_1)$ et $(d_2)$ ont le **même coefficient directeur** $m=2$ mais des ordonnées à l'origine différentes ($-3$ et $+5$) : elles sont **parallèles et distinctes**.

**b)** $(d_3)$ passe par $O$ : son équation est $y=\dfrac{2}{4}x=\dfrac12x$. Comme $\dfrac12\neq2$, $(d_3)$ est **sécante** à $(d_1)$ (et à $(d_2)$).

**4.** Non : $h$ contient un terme en $x^2$, elle n'est pas du premier degré. Une application affine est de la forme $f(x)=ax+b$ ; ici $h$ est une **fonction du second degré** (parabole).
