## Dérivée et sens de variation

:::formule Théorème des variations
Sur un intervalle $I$ où $f$ est dérivable :
$$
f' \geq 0 \text{ sur } I \Rightarrow f \text{ croissante} \qquad f' \leq 0 \text{ sur } I \Rightarrow f \text{ décroissante}
$$
:::

:::formule Extremum local
$$
f \text{ dérivable sur un voisinage ouvert de } a, \ f \text{ extremum en } a \Rightarrow f'(a) = 0
$$

| Changement de signe de $f'$ en $a$ | Nature en $a$ |
| --- | --- |
| $+$ puis $-$ | maximum local |
| $-$ puis $+$ | minimum local |
| aucun ($+$ vers $+$ ou $-$ vers $-$) | pas d’extremum ($x^3$ en $0$) |
:::

:::remarque Condition nécessaire, pas suffisante
$f'(a) = 0$ donne un **point stationnaire** : tangente horizontale, mais pas forcément un extremum. Le test du changement de signe de $f'$ est indispensable.
:::

## Construction du tableau de variations

:::formule Éléments du tableau
1. **Ligne $x$** : bornes du domaine et points où $f'(x) = 0$, dans l’ordre croissant.
2. **Ligne $f'(x)$** : signes de la dérivée entre les bornes.
3. **Ligne $f(x)$** : flèches ($\nearrow$, $\searrow$, $-$) et **valeurs** aux points remarquables.
4. **Limites** de $f$ aux bornes du domaine.
:::

:::formule Signes des facteurs
- $x - \alpha$ : change de signe en $\alpha$ (du $-$ au $+$).
- $\alpha - x$ : change de signe en $\alpha$ (du $+$ au $-$).
- $(x - \alpha)^2$ ou $x^2 + 1$ : toujours $\geq 0$ (ou $> 0$).
- Facteur $a$ négatif devant un produit : inverse le signe global.
:::

:::remarque Limites utiles
$\lim_{x \to +\infty} x^n = +\infty$ ($n \geq 1$), $\lim_{x \to -\infty} x^3 = -\infty$, $\lim_{x \to -\infty} x^2 = +\infty$, $\lim_{x \to 0^+} \dfrac{1}{x} = +\infty$.
:::

## Nombre de solutions

:::formule Lecture du tableau
Pour $k \in \mathbb{R}$, le nombre de solutions de $f(x) = k$ est le nombre de fois où la ligne « valeur de $f$ » franchit la valeur $k$, c’est-à-dire le nombre d’intersections de la courbe avec $y = k$.
:::

:::formule Cas d’un trilobe (max $M$, min $m$)
Avec un maximum local $M$ et un minimum local $m$ ($m < M$), et des branches qui vont vers $\mp\infty$ :
- $k > M$ ou $k < m$ : **une** solution ;
- $k = M$ ou $k = m$ : **deux** solutions (le point extrémum et une autre branche) ;
- $m < k < M$ : **trois** solutions.
:::

:::remarque Résolution graphique
Une équation $f(x) = g(x)$ se ramène à $f(x) - g(x) = 0$ : on étudie les variations de $f - g$, ou on superpose les deux courbes et on compte les intersections.
:::

## Optimisation

:::formule Démarche
$$
\text{Grandeur } G(x) \ \longrightarrow \ \text{intervalle de validité} \ \longrightarrow \ G'(x) \ \longrightarrow \ \text{signe} \ \longrightarrow \ \text{conclusion avec unités}
$$
:::

:::formule Somme fixe, produit maximal
Si $u + v = S$ avec $u, v \geq 0$ :
$$
uv \leq \frac{S^2}{4}, \quad \text{égalité si et seulement si } u = v = \frac{S}{2}.
$$

Un carré est le rectangle de périmètre donné ayant la plus grande aire.
:::

:::remarque Inégalités par la dérivée
Pour prouver $g(x) \geq 0$ sur $I$ : étudier les variations de $g$, trouver son minimum sur $I$, montrer qu’il est $\geq 0$ (souvent $g(a) = 0$ au point de minimum).
:::

:::formule Conclusion type d’un problème
« La grandeur est maximale pour $x = \dots$ [unités], valeur maximale $\dots$ [unités]. »
:::
