---
titre: Sujet type BAC — Étude complète de fonctions
difficulte: 3
type: bac
annee: 2023
indices:
  - Construis le tableau de variations à partir du sommet pour la parabole.
  - Pour l'homographique, calcule d'abord les deux asymptotes.
  - Résous les inéquations en lisant la position de la courbe par rapport à l'horizontale.
---

## Énoncé

**Partie A — Fonction du second degré**

On considère $f(x)=-x^2+6x-5$.

1. Calculer le discriminant de $f$.
2. Déterminer les coordonnées du sommet $S$ de la parabole.
3. Déterminer les racines de $f$ et résoudre $f(x)\geq0$.
4. Dresser le tableau de variations de $f$ sur $\mathbb{R}$.

**Partie B — Fonction homographique**

On considère $g(x)=\dfrac{2x-4}{x+1}$.

5. Déterminer l’ensemble de définition de $g$.
6. Déterminer les asymptotes de la courbe de $g$.
7. Résoudre $g(x)=0$ puis $g(x)>0$.

**Partie C — Mise en situation**

8. Le prix de vente (en FCFA) d’un sac de riz de 25 kg à Kaolack est modélisé par $P(n)=\dfrac{2n+8}{n+1}$ où $n$ est le nombre de sacs vendus dans la journée ($n\geq1$ entier).
   a) Déterminer $P(1)$, $P(4)$ et $P(9)$.
   b) Donner le prix maximal théorique et interpréter (asymptote horizontale).
   c) Le prix dépasse-t-il 1 900 FCFA ? Justifier.

## Solution

**Partie A**

**1.** $a=-1$, $b=6$, $c=-5$ :

$$
\Delta=b^2-4ac=36-20=16>0.
$$

**2.** Sommet :

$$
x_S=-\frac{b}{2a}=-\frac{6}{-2}=3, \qquad y_S=-\frac{\Delta}{4a}=-\frac{16}{-4}=4.
$$

Le sommet est $S(3\,;4)$. Comme $a=-1<0$, la parabole est tournée vers le bas : c’est un **maximum**.

**3.** Racines :

$$
x=\frac{-6\pm\sqrt{16}}{-2}=\frac{-6\pm4}{-2}, \quad\text{soit}\quad x_1=1 \ \text{et}\ x_2=5.
$$

Factorisation : $f(x)=-(x-1)(x-5)$. Comme $a<0$, le trinôme est positif **entre** les racines :

$$
f(x)\geq0 \iff x\in[1\,;5].
$$

**4.** Tableau de variations :

| $x$ | $-\infty$ | $1$ | $3$ | $5$ | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-\infty$ | $0$ | $4$ (max) | $0$ | $-\infty$ |

Croissante sur $]-\infty\,;3[$, décroissante sur $]3\,;+\infty[$, maximum $4$ en $x=3$.

**Partie B**

**5.** Le dénominateur ne doit pas être nul : $x+1\neq0$, donc

$$
D=\mathbb{R}\setminus\{-1\}.
$$

**6.** Asymptote verticale : $x=-1$ (zéro du dénominateur). Asymptote horizontale : $y=\dfrac{a}{c}=\dfrac{2}{1}=2$.

Intersection avec $(Oy)$ : $g(0)=\dfrac{-4}{1}=-4$.

**7.** $g(x)=0 \iff 2x-4=0 \iff x=2$. La solution est $\{2\}$.

$g(x)>0$ : le quotient $\dfrac{2x-4}{x+1}$ est positif si numérateur et dénominateur ont le **même signe** :

- cas 1 : $2x-4>0$ et $x+1>0$, soit $x>2$ et $x>-1$, donc $x>2$ ;
- cas 2 : $2x-4<0$ et $x+1<0$, soit $x<2$ et $x<-1$, donc $x<-1$.

$$
g(x)>0 \iff x\in]-\infty\,;-1[\cup]2\,;+\infty[
$$

Graphiquement : la courbe passe par $(2\,;0)$, et la branche de gauche est au-dessus de l’horizontale $y=0$ pour $x<-1$ (elle vient de $y=2$ en $-\infty$), tandis que la branche droite est positive à partir de $x=2$.

**Partie C**

**8.** a) 

$$
P(1)=\frac{2+8}{1+1}=\frac{10}{2}=5, \qquad P(4)=\frac{8+8}{4+1}=\frac{16}{5}=3,2
$$

$$
P(9)=\frac{18+8}{9+1}=\frac{26}{10}=2,6
$$

b) $P(n)=\dfrac{2n+4}{n+1}=\dfrac{2(n+1)+2}{n+1}=2+\dfrac{2}{n+1}$ : pour $n\geq1$, $\dfrac{2}{n+1}>0$, donc $P(n)>2$ et $P(n)$ **décroît** vers 2 (asymptote horizontale $y=2$). Le prix maximal est atteint au plus petit $n$, soit $n=1$ : $P(1)=5$ milliers de FCFA, c’est-à-dire **5 000 FCFA** au maximum.

(Si l’on considère $n$ pouvant tendre vers $+\infty$, le prix se rapproche de 2 000 FCFA sans jamais l’atteindre.)

c) $P(n)>1{,}9$ (milliers de FCFA) :

$$
2+\frac{2}{n+1}>1{,}9 \iff \frac{2}{n+1}>-0{,}1
$$

Comme $n\geq1$, $\dfrac{2}{n+1}>0>-0{,}1$ : l’inégalité est **toujours vraie**. Le prix dépasse donc toujours 1 900 FCFA (il reste supérieur à 2 000 FCFA pour tout $n$ entier positif).

:::remarque Ce que le correcteur attend
- Discriminant, sommet et racines avec formules (1,5 points).
- Résolution de $f(x)\geq0$ avec le signe de $a$ (1 point).
- Tableau de variations complet (1 point).
- Ensemble de définition et asymptotes de l’homographique (1,5 points).
- Résolution de l’inéquation par les signes (1,5 points).
- Interprétation économique avec asymptote et monotonicité (1,5 points).
:::
