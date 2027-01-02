---
titre: Fonctions polynômes
accroche: Second degré · Troisième degré · Fonctions bicarrées
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 8
duree: 45
demo: false
objectifs:
  - Second degré
  - Troisième degré
  - Fonctions bicarrées
---

:::remarque À quoi ça sert au BAC ?
Les fonctions polynômes sont le terrain d’entraînement idéal des études de fonction : parabole, trilobe, bicarrée… Leur forme connue permet de raisonner vite (discriminant, sommet, symétrie) là où une fonction quelconque demanderait tout un calcul. De nombreux sujets de BAC utilisent le second degré (optimisation, tangente) ou le troisième degré (variations, existence de solutions) comme support d’un exercice complet.
:::

## La fonction du second degré

:::formule Formes d’une parabole
Pour $a \neq 0$ :
$$
f(x) = ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}, \qquad \Delta = b^2 - 4ac.
$$

Le point remarquable $S\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$ est le **sommet** de la parabole : c’est le point de tangente horizontale (minimum si $a > 0$, maximum si $a < 0$).
:::

:::formule Racines et forme factorisée
- $\Delta > 0$ : deux racines $x_1 < x_2$, $f(x) = a(x - x_1)(x - x_2)$ ;
- $\Delta = 0$ : racine double $x_0 = -\dfrac{b}{2a}$, $f(x) = a(x - x_0)^2$ ;
- $\Delta < 0$ : aucune racine réelle, $f$ ne s’annule pas ; $f$ garde le signe de $a$ partout.
:::

:::exemple Étude rapide de $f(x) = -2x^2 + 8x - 6$
$a = -2 < 0$ : parabole orientée vers le bas, donc sommet = maximum.

$\Delta = 64 - 48 = 16 > 0$ : deux racines $x = \dfrac{-8 \pm 4}{-4}$, soit $1$ et $3$. Sommet : $x_S = -\dfrac{b}{2a} = \dfrac{8}{4} = 2$, $f(2) = -8 + 16 - 6 = 2$.

Signe : $f(x) > 0$ entre les racines, $< 0$ en dehors. Maximum de $f$ sur $\mathbb{R}$ : $f(2) = 2$.
:::

:::remarque Symétrie de la parabole
La droite verticale $x = -\dfrac{b}{2a}$ est l’**axe de symétrie** : $f(x_S - h) = f(x_S + h)$. Elle permet de retrouver vite la valeur du sommet ou l’autre racine.
:::

:::erreur Erreurs classiques
1. Inverser le signe du sommet : $S$ est un **minimum** si $a > 0$, un **maximum** si $a < 0$.
2. Oublier $a$ dans la factorisation : $ax^2 + bx + c = a(x - x_1)(x - x_2)$.
3. Utiliser le discriminant sans vérifier que la fonction est bien du second degré ($a \neq 0$).
:::

## La fonction du troisième degré

:::formule Structure
$$
f(x) = ax^3 + bx^2 + cx + d, \qquad a \neq 0
$$
$f$ est dérivable sur $\mathbb{R}$, avec
$$
f'(x) = 3ax^2 + 2bx + c.
$$

Le nombre de points stationnaires dépend du discriminant de $f'$ :
- $\Delta' = (2b)^2 - 4(3a)(c) > 0$ : **deux** points stationnaires (trilobe : un maximum et un minimum) ;
- $\Delta' = 0$ : un point stationnaire (point d’inflexion horizontal, cas $x^3$) ;
- $\Delta' < 0$ : aucun : $f$ est strictement monotone.
:::

:::formule Comportement aux infinis (terme dominant)
$\lim_{x \to +\infty} f(x) = +\infty$ et $\lim_{x \to -\infty} f(x) = -\infty$ si $a > 0$ ; comportement inverse si $a < 0$.

Conséquence : $f$ prend **toutes** les valeurs réelles : l’équation $f(x) = k$ admet au moins une solution pour tout $k$.
:::

:::methode Étudier un trilobe
1. $D_f = \mathbb{R}$, dérivée $f'(x)$ **factorisée** (trinôme : $\Delta'$, racines).
2. Signe de $f'$ : tableau de signes.
3. Tableau de variations avec $f(x_1)$, $f(x_2)$ et les limites $\mp\infty$.
4. Conclure : maximum local, minimum local, nombre de solutions de $f(x) = 0$ (grâce aux signes des extrêmes).
:::

:::exemple $f(x) = x^3 - 3x + 1$
$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$ : points stationnaires en $-1$ et $1$.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $3$ | $\searrow$ | $-1$ | $\nearrow$ | $+\infty$ |

Maximum local $3$ (en $-1$), minimum local $-1$ (en $1$). Comme $3 > 0 > -1$, l’équation $f(x) = 0$ admet **trois** solutions.
:::

:::piege Nombre de solutions : lire les signes des extrêmes
Si le maximum est $> 0$ et le minimum $< 0$, le trilobe croise l’axe trois fois. Si les deux extrêmes sont du même signe, il ne croise qu’**une** fois. C’est la lecture la plus rentable du tableau.
:::

## Les fonctions bicarrées

:::definition Fonction bicarrée
Une **fonction bicarrée** est une fonction de la forme
$$
f(x) = ax^4 + bx^2 + c, \qquad a \neq 0,
$$
c’est-à-dire un polynôme en $x^2$ (pas de terme en $x^3$ ni $x$). Elle est **paire** sur $\mathbb{R}$.
:::

:::methode Étudier une bicarrée : le changement de variable
1. Poser $t = x^2 \geq 0$ et étudier la fonction auxiliaire $g(t) = at^2 + bt + c$ **sur $[0\,;\,+\infty[$**.
2. Trouver les racines de $g$ en $t$ (discriminant), en **ne gardant que les solutions $t \geq 0$**.
3. Revenir à $x$ : chaque $t > 0$ donne **deux** antécédents $\pm\sqrt{t}$, $t = 0$ donne $x = 0$.
4. Déduire le signe, les variations et le tracé en exploitant la **parité** (symétrie par rapport à l’axe des ordonnées).
:::

:::exemple Étude de $f(x) = x^4 - 5x^2 + 4$
Posons $t = x^2 \geq 0$ : $g(t) = t^2 - 5t + 4 = (t - 1)(t - 4)$.

Racines en $t$ : $t = 1$ et $t = 4$ (toutes $\geq 0$), donc racines en $x$ : $x = \pm 1$ et $x = \pm 2$.

Signe de $g(t)$ sur $t \geq 0$ : $g(t) > 0$ pour $t < 1$, $< 0$ pour $1 < t < 4$, $> 0$ pour $t > 4$.

Signe de $f(x)$ : positif sur $]-\infty\,;\,-2[ \cup \,]-1\,;\,1[ \cup \,]2\,;\,+\infty[$, nul en $\pm 1, \pm 2$, négatif sur $]-2\,;\,-1[ \cup \,]1\,;\,2[$.

Variations (en exploitant la parité, étude sur $x \geq 0$ seulement) :
$$
f'(x) = 4x^3 - 10x = 2x(2x^2 - 5),
$$
points stationnaires : $0$, $\pm\sqrt{\dfrac{5}{2}} \approx \pm 1{,}58$. Sur $x \geq 0$ : décroissance sur $[0\,;\,\sqrt{5/2}]$, croissance ensuite. Par symétrie : maximum **local** $f(0) = 4$, minimums locaux $f\left(\pm\sqrt{\tfrac{5}{2}}\right) = \dfrac{25}{4} - \dfrac{25}{2} + 4 = -\dfrac{7}{4}$.
:::

:::remarque Utilité des bicarrées
Elles apparaissent dans les sujets pour tester le changement de variable $t = x^2$ et la parité : le piège classique est d’oublier que $t \geq 0$ (racine négative refusée) ou de donner une seule valeur de $x$ là où il y en a deux ($\pm\sqrt{t}$).
:::

:::erreur Erreurs sur les bicarrées
1. Oublier la condition $t = x^2 \geq 0$ : une racine négative de $g$ ne donne aucune solution.
2. Donner $x = \sqrt{t}$ sans écrire $x = \pm\sqrt{t}$ (sauf si $t = 0$).
3. Ignorer la parité : elle divise l’étude par deux et fait gagner du temps (et des points).
:::

## Synthèse : les trois familles

:::formule À retenir
| Famille | $f(x)$ | Points clés |
| --- | --- | --- |
| Second degré | $ax^2 + bx + c$ | sommet $\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$, racines via $\Delta$ |
| Troisième degré | $ax^3 + bx^2 + cx + d$ | trilobe si $\Delta' > 0$, limites $\mp\infty$ |
| Bicarrée | $ax^4 + bx^2 + c$ | paire, substitution $t = x^2 \geq 0$ |
:::

## Ce qu’il faut retenir

- Second degré : $\Delta$ donne le nombre de racines, le sommet $\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$ donne l’extrémum, l’axe de symétrie simplifie tout.
- Troisième degré : dériver, factoriser (discriminant de $f'$), tableau de variations ; le terme dominant fixe les limites $\mp\infty$ et garantit au moins une solution.
- Bicarrée : substitution $t = x^2 \geq 0$, étude de $g$ sur $[0\,;\,+\infty[$, puis retour $x = \pm\sqrt{t}$ ; la parité est gratuite.
- Le signe d’une famille se lit sur le tableau de signes, le nombre de solutions sur le croisement avec $y = k$.
