---
titre: Bloc sur un plan incliné avec frottement
difficulte: 1
type: entrainement
indices:
  - Aligne l’axe $Ox$ le long du plan incliné.
  - Décompose le poids : $mg\sin\alpha$ le long du plan, $mg\cos\alpha$ perpendiculairement.
  - Calcule $N$ avant de calculer $f = \mu N$.
---

## Énoncé

On considère un bloc de masse $m = 2{,}0$ kg posé sur un plan incliné d’angle $\alpha = 30°$ avec l’horizontale. Le coefficient de frottement solide est $\mu = 0{,}20$. On prend $g = 9{,}81$ m·s$^{-2}$.

1. Tracer le tableau des forces appliquées au bloc.
2. Calculer l’intensité de la réaction normale $\vec{N}$.
3. Calculer l’intensité de la force de frottement $\vec{f}$.
4. Déterminer l’accélération du bloc lorsqu’il descend le long du plan.
5. Le bloc resterait-il immobile si $\mu = 0{,}70$ ?

## Solution

**1. Tableau des forces.**

Trois forces s’appliquent au bloc :
- le poids $\vec{P}$, vertical, d’intensité $P = mg$ ;
- la réaction normale $\vec{N}$, perpendiculaire au plan, dirigée vers l’extérieur du plan ;
- la force de frottement $\vec{f}$, tangente au plan, opposée au mouvement (donc dirigée vers le haut du plan).

**2. Réaction normale.**

On projette la loi fondamentale sur l’axe perpendiculaire au plan ($Oy$) : le bloc ne s’écarte pas du plan, donc $a_y = 0$.

$$
N - mg\cos\alpha = 0 \Rightarrow N = mg\cos\alpha
$$

$$
N = 2{,}0 \times 9{,}81 \times \cos 30° = 2{,}0 \times 9{,}81 \times 0{,}866 = 17{,}0 \ \text{N}
$$

**3. Force de frottement.**

$$
f = \mu N = 0{,}20 \times 17{,}0 = 3{,}4 \ \text{N}
$$

**4. Accélération.**

Projection sur l’axe du plan ($Ox$, vers le bas du plan) :
$$
mg\sin\alpha - f = m\,a
$$
$$
2{,}0 \times 9{,}81 \times \sin 30° - 3{,}4 = 2{,}0 \times a
$$
$$
9{,}81 - 3{,}4 = 2{,}0\,a \Rightarrow a = \frac{6{,}4}{2{,}0} = 3{,}2 \ \text{m·s}^{-2}
$$

Le bloc descend avec une accélération de **3,2 m·s$^{-2}$** le long du plan.

**5. Cas $\mu = 0{,}70$.**

Le bloc glisse seulement si la composante motrice dépasse le frottement maximal :
$$
mg\sin\alpha = 9{,}81 \ \text{N}, \qquad f_{\max} = \mu N = 0{,}70 \times 17{,}0 = 11{,}9 \ \text{N}
$$

Puisque $f_{\max} > mg\sin\alpha$ ($11{,}9 > 9{,}81$), le frottement peut compenser le poids : le bloc **reste immobile**.

:::remarque Critère rapide
Le bloc glisse si $\tan\alpha > \mu$. Ici $\tan 30° = 0{,}577$ : il glisse pour $\mu = 0{,}20$ et reste au repos pour $\mu = 0{,}70$. Résultat cohérent.
:::
