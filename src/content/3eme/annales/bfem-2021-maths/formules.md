# Formules du BFEM 2021

> Les formules mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Calcul avec des radicaux (exercice 1)

| Recherche | Formule / règle |
| --- | --- |
| Racine d'un produit | $\sqrt{a}\times\sqrt{b}=\sqrt{ab}$ |
| Simplification | $\sqrt{a^2b}=a\sqrt b$ (avec $a>0$) |
| Rationalisation | $\dfrac{1}{p-q}=\dfrac{p+q}{p^2-q^2}$ |
| Carré d'une différence | $(p-q)^2=p^2+q^2-2pq$ |

Exemple repris du corrigé : avec $p=3$, $q=2\sqrt2$,

$$
x=\frac{-1}{3-2\sqrt2}=\frac{-(3+2\sqrt2)}{9-8}=-3-2\sqrt2
$$

Encadrement à $10^{-1}$ près : $2{,}828<2\sqrt2<2{,}830$ donc $-5{,}9<x<-5{,}8$.

## 2. Racine d'une racine (question 2 c-d)

$$
y^2=\frac12+\frac32-2\sqrt{\frac12\times\frac32}=2-\sqrt3
\qquad
z^2=\frac12+\frac32+2\sqrt{\frac12\times\frac32}=2+\sqrt3
$$

Si $y<0<z$ alors $\sqrt{2-\sqrt3}=|y|=-y$ et $\sqrt{2+\sqrt3}=z$, d'où

$$
\sqrt{2-\sqrt3}+\sqrt{2+\sqrt3}=-y+z=2\sqrt{\frac32}=\sqrt6
$$

## 3. Équations et systèmes (exercice 2)

$$
0{,}2y-\frac15x=0{,}8 \;\xrightarrow{\times 5}\; y-x=4
$$

Substitution : $x=\dfrac35y$ donne $\dfrac35y-y+4=0$, soit $y=10$ et $x=6$.

## 4. Théorème de Thalès (exercice 2, question 3)

$$
(BE)\parallel(CD) \;\Longrightarrow\; \frac{AB}{AC}=\frac{BE}{CD}
$$

Exemple : $\dfrac{m}{n}=\dfrac35$ avec $n=m+4$ → $5m-3(m+4)=0$ → $m=6$, $n=10$.

Cosinus d'un angle aigu dans un triangle rectangle :

$$
\cos\widehat{BAE}=\frac{AB}{AE}=\frac{6}{3\sqrt5}=\frac{2\sqrt5}{5}
$$

## 5. Cône de révolution (exercice 3)

| Grandeur | Formule |
| --- | --- |
| Angle au sommet | $\sin\alpha=\dfrac{OA}{SA}$ |
| Hauteur | $SO=\sqrt{SA^2-OA^2}$ |
| Aire latérale | $A_L=\pi\times OA\times SA=\pi r g$ |
| Aire totale | $A_T=\pi r g+\pi r^2$ |
| Volume | $V=\dfrac13\pi r^2 h$ |

Exemple repris du corrigé : $\alpha=30°$, $OA=6u$ → $SA=\dfrac{6u}{0{,}5}=12u$, $SO=6\sqrt3\,u$,

$$
A_T=108\pi u^2 \qquad V=72\sqrt3\,\pi\,u^3
$$

## 6. Tronc de cône et capacité (exercice 3, question 3)

$$
k=\frac{h'}{h} \qquad V_{\text{tronc}}=V\left(1-k^3\right)
$$

Exemple : $h=6\sqrt3$ dm, section à $4\sqrt3$ dm de la base → $h'=2\sqrt3$ dm, $k=\dfrac13$,

$$
V_{\text{tronc}}=72\sqrt3\pi\left(1-\frac1{27}\right)\approx377{,}3\ \text{dm}^3=377{,}3\ \text{l}
$$

## 7. Interprétation du résultat

$$
n_{\max}=\left\lfloor\frac{377{,}27}{0{,}3}\right\rfloor=1257\ \text{sachets}
$$
