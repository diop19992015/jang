---
titre: Sujet type BAC — Équation du second degré et optimisation
difficulte: 3
type: bac
annee: 2023
indices:
  - Traduis l'énoncé en équation du second degré puis calcule Δ.
  - Utilise les relations de Viète pour les questions sans résolution complète.
  - Pour l'aire, établis la fonction avant de chercher le maximum.
---

## Énoncé

**Partie A — Équation du second degré**

Un terrain rectangulaire de périmètre 60 m a une surface de 200 m².

1. Poser une équation du second degré permettant de trouver la longueur $x$ du terrain.
2. Résoudre cette équation et donner les dimensions du terrain.
3. En déduire la longueur la plus grande possible pour un terrain de même périmètre et de surface 200 m².

**Partie B — Relations entre racines**

4. Si $x_1$ et $x_2$ sont les racines de $2x^2-10x+3=0$, calculer :
   a) $x_1+x_2$ ; b) $x_1x_2$ ; c) $\dfrac{1}{x_1}+\dfrac{1}{x_2}$.

5. Donner l’équation du second degré admettant pour racines $-1$ et $5$.

**Partie C — Inéquation et interprétation**

6. Résoudre sur $\mathbb{R}$ : $-x^2+5x-4\geq0$.

7. Un marchand estime que son bénéfice mensuel (en milliers de FCFA) est modélisé par $B(x)=-x^2+5x-4$, où $x$ est le nombre de centaines de sacs vendus ($x\geq0$). Déterminer les valeurs de $x$ pour lesquelles le bénéfice est positif, et interpréter.

## Solution

**Partie A**

**1.** Soit $x$ la longueur et $y$ la largeur. Le périmètre donne $2(x+y)=60$, soit $y=30-x$. L’aire :

$$
x(30-x)=200 \iff -x^2+30x=200 \iff x^2-30x+200=0.
$$

**2.** $\Delta=900-800=100$, donc :

$$
x_1=\frac{30-10}{2}=10, \qquad x_2=\frac{30+10}{2}=20.
$$

Les dimensions sont **10 m et 20 m** (dans un sens ou dans l’autre).

Vérification : périmètre $2(10+20)=60$ m ✔ et aire $10\times20=200$ m² ✔.

**3.** Les deux solutions 10 et 20 correspondent au même rectangle : la plus grande longueur possible est **20 m**.

**Partie B**

**4.** Avec $a=2$, $b=-10$, $c=3$ :

a) $x_1+x_2=-\dfrac{b}{a}=\dfrac{10}{2}=5$

b) $x_1x_2=\dfrac{c}{a}=\dfrac{3}{2}$

c) $\dfrac{1}{x_1}+\dfrac{1}{x_2}=\dfrac{x_1+x_2}{x_1x_2}=\dfrac{5}{3/2}=\dfrac{10}{3}$

**5.** Racines $-1$ et $5$ : somme $=4$, produit $=-5$. L’équation est :

$$
x^2-4x-5=0.
$$

Vérification : $\Delta=16+20=36$, racines $\dfrac{4\pm6}{2}$, soit $5$ et $-1$. ✔

**Partie C**

**6.** $-x^2+5x-4\geq0$. On multiplie par $-1$ et on **inverse le sens** :

$$
x^2-5x+4\leq0.
$$

$\Delta=25-16=9$ : racines $x_1=\dfrac{5-3}{2}=1$ et $x_2=\dfrac{5+3}{2}=4$. Comme le trinôme $x^2-5x+4$ a $a=1>0$, il est négatif ou nul entre les racines :

$$
x\in[1\,;4].
$$

**7.** Le bénéfice est positif pour $x\in\,]1\,;4[$, c’est-à-dire entre 100 et 400 sacs vendus (strictement). En dehors de cet intervalle (moins de 100 sacs ou plus de 400), le bénéfice est négatif : l’activité perd de l’argent.

Le bénéfice maximal est atteint au sommet de la parabole : $x_0=\dfrac{5}{2}=2{,}5$, soit 250 sacs vendus, avec

$$
B(2{,}5)=-6{,}25+12{,}5-4=2{,}25.
$$

Soit un bénéfice maximal de 2,25, c’est-à-dire **2 250 FCFA** (les valeurs de $B$ sont en milliers de FCFA).

:::remarque Ce que le correcteur attend
- L’équation issue de la traduction du texte (1 point).
- La résolution avec $\Delta$ et les deux dimensions (1,5 point).
- Les relations de Viète correctes (1,5 points).
- L’inéquation traitée en changeant le signe de $a$ (1,5 points).
- L’interprétation économique de l’intervalle (1 point).
:::
