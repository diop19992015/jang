---
titre: Indice, Snell-Descartes et angle limite
difficulte: 1
type: entrainement
indices:
  - n = c/v avec c = 3 × 10⁸ m/s : n est sans unité et supérieur ou égal à 1.
  - n₁ sin i₁ = n₂ sin i₂ avec les angles mesurés par rapport à la normale.
  - Vers un milieu plus réfringent, le rayon se rapproche de la normale.
---

## Énoncé

**Partie A. Indice de réfraction**

1. Définir l’indice de réfraction absolu d’un milieu et donner sa formule avec les unités.
2. Calculer la vitesse de la lumière dans l’eau ($n = 1{,}33$).
3. Calculer la vitesse de la lumière dans un verre de $n = 1{,}5$.
4. Quel est l’indice du vide ? Peut-il exister un indice inférieur à 1 ? Justifier.

**Partie B. Loi de Snell-Descartes**

5. Écrire la loi de Snell-Descartes et préciser le repère des angles.
6. Un rayon passe de l’air ($n_1 = 1$) dans le verre ($n_2 = 1{,}5$) avec $i_1 = 60°$. Calculer $i_2$ (on rappelle $\sin 60° \approx 0{,}866$).
7. Que devient le rayon si le milieu 2 est identique au milieu 1 ? Justifier.
8. Un rayon arrive perpendiculairement à une interface ($i_1 = 0°$). Quel est l’angle de réfraction ? Pourquoi ?

**Partie C. Angle limite et dispersion**

9. Donner la formule de l’angle limite dans un passage d’un milieu $n_1$ vers un milieu $n_2$ avec $n_1 > n_2$.
10. Calculer l’angle limite dans le passage verre ($n_1 = 1{,}5$) → air ($n_2 = 1$).
11. Que se passe-t-il si un rayon incident dans le verre forme un angle de $50°$ avec la normale ? Justifier.
12. Définir la dispersion et donner l’ordre des couleurs du moins au plus dévié.

## Solution

**1. Définition.**

L’indice de réfraction absolu $n$ d’un milieu transparent est le rapport entre la vitesse de la lumière dans le vide $c$ et sa vitesse $v$ dans ce milieu :

$$
n = \frac{c}{v}
$$

$c$ s’exprime en $\mathrm{m/s}$, $v$ en $\mathrm{m/s}$, et $n$ est **sans unité**.

**2. Vitesse dans l’eau.**

Données : $c = 3 \times 10^{8}\ \mathrm{m/s}$, $n = 1{,}33$.

$$
v = \frac{c}{n} = \frac{3 \times 10^{8}}{1{,}33} \approx 2{,}25 \times 10^{8}\ \mathrm{m/s}
$$

La lumière voyage à environ $2{,}25 \times 10^{8}\ \mathrm{m/s}$ dans l’eau.

**3. Vitesse dans le verre.**

$$
v = \frac{c}{n} = \frac{3 \times 10^{8}}{1{,}5} = 2 \times 10^{8}\ \mathrm{m/s}
$$

Le verre ralentit la lumière au deux tiers de sa vitesse dans le vide.

**4. Indice du vide.**

Le vide a pour indice $n = 1$ (par définition : $v = c$). Non, il ne peut pas exister d’indice inférieur à 1 : la lumière ne peut pas aller plus vite que dans le vide, donc $v \leq c$ et $n = c/v \geq 1$.

**5. Loi de Snell-Descartes.**

$$
n_1 \sin i_1 = n_2 \sin i_2
$$

$i_1$ : angle d’incidence dans le milieu 1, $i_2$ : angle de réfraction dans le milieu 2, tous deux mesurés **par rapport à la normale** à l’interface. Les rayons incident, normale et réfracté sont dans le même plan.

**6. Air → verre.**

Données : $n_1 = 1$, $i_1 = 60°$, $n_2 = 1{,}5$, $\sin 60° \approx 0{,}866$.

$$
\sin i_2 = \frac{n_1}{n_2} \sin i_1 = \frac{1}{1{,}5} \times 0{,}866 \approx 0{,}577
$$

$$
i_2 = \arcsin(0{,}577) \approx 35{,}3°
$$

L’angle de réfraction est $i_2 \approx 35{,}3°$ : le rayon se rapproche bien de la normale ($35{,}3° < 60°$), comme prévu en entrant dans un milieu plus réfringent.

**7. Même milieu.**

Si $n_1 = n_2$, alors $\sin i_1 = \sin i_2$, donc $i_1 = i_2$ : le rayon **continue en ligne droite**, sans déviation. C’est logique : aucun changement de milieu, la vitesse de la lumière ne change pas.

**8. Incidence normale.**

$i_1 = 0°$ donne $\sin i_1 = 0$, donc $\sin i_2 = 0$ et $i_2 = 0°$ : le rayon traverse l’interface **perpendiculairement**, sans déviation. Il est confondu avec la normale.

**9. Angle limite.**

$$
\sin \theta_L = \frac{n_2}{n_1} \qquad (n_1 > n_2)
$$

Pour $i_1 = \theta_L$, l’angle de réfraction vaut $90°$ : le rayon réfracté longe l’interface.

**10. Verre → air.**

$$
\sin \theta_L = \frac{1}{1{,}5} \approx 0{,}667
$$

$$
\theta_L = \arcsin(0{,}667) \approx 41{,}8°
$$

L’angle limite du verre vers l’air vaut environ $41{,}8°$.

**11. Rayon à $50°$ dans le verre.**

$i_1 = 50° > \theta_L \approx 41{,}8°$ : on dépasse l’angle limite, il n’existe plus de rayon réfracté dans l’air. C’est la **réflexion totale** : le rayon est entièrement renvoyé dans le verre (avec $r = i = 50°$ si la surface est un miroir).

**12. Dispersion.**

La **dispersion** est la décomposition de la lumière blanche en son spectre, lorsque l’indice du milieu dépend de la longueur d’onde. Du moins dévié au plus dévié :

$$
\text{rouge} \rightarrow \text{orange} \rightarrow \text{jaune} \rightarrow \text{vert} \rightarrow \text{bleu} \rightarrow \text{indigo} \rightarrow \text{violet}
$$

Le rouge est le moins dévié, le violet le plus dévié.

:::remarque Contrôle des résultats
Les vitesses ($2{,}25 \times 10^{8}$ et $2 \times 10^{8}\ \mathrm{m/s}$) sont inférieures à $c$ ✓. Les angles réfractés sont plus petits que l’incident en entrant dans un milieu plus réfringent ($35{,}3° < 60°$) ✓. L’angle limite ($41{,}8°$) est bien compris entre 0 et 90° ✓.
:::
