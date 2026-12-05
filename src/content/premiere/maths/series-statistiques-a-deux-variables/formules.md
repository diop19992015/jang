## Représentation

:::formule Nuage de points
Pour $n$ individus, tracer les $n$ points $M_i(x_i\,;y_i)$ dans un repère :

- indiquer les **axes et les unités** ;
- choisir l’échelle adaptée aux valeurs (les axes ne commencent pas forcément à $0$).
:::

:::formule Lecture de la corrélation
| Aspect du nuage | Conclusion |
| --- | --- |
| Points alignés autour d’une droite montante | corrélation **positive** |
| Points alignés autour d’une droite descendante | corrélation **négative** |
| Points éparpillés | **pas** de corrélation |
:::

## Droite d’ajustement

:::formule Équation de la droite
$$
\boxed{y = ax + b}
$$

$a$ : coefficient directeur ; $b$ : ordonnée à l’origine.
:::

:::formule Méthode de Mayer
$$
\boxed{a = \frac{y_B - y_A}{x_B - x_A} \qquad \text{puis} \qquad b = y_A - a \, x_A}
$$

$A$ et $B$ : deux points **pris sur la droite tracée** (de préférence des croisements de grille).
:::

:::remarque Vérifications obligatoires
- Injecter le second point $B$ dans $y = ax + b$ : doit donner $y_B$ ;
- regarder le signe de $a$ : la droite doit monter si $a > 0$, descendre si $a < 0$ (cohérent avec le nuage).
:::

:::formule Exemple type
$A(1\,;4)$ et $B(5\,;16)$ sur la droite :
$$
a = \frac{16 - 4}{5 - 1} = \frac{12}{4} = 3, \qquad b = 4 - 3 \times 1 = 1.
$$

Équation : $y = 3x + 1$.
:::

## Utilisation du modèle

:::formule Prédire $y$ connaissant $x$
$$
y = ax + b
$$

Ex. : $y = 3x + 1$ pour $x = 4$ donne $y = 13$.
:::

:::formule Prédire $x$ connaissant $y$
$$
\boxed{x = \frac{y - b}{a}} \qquad (a \neq 0)
$$

Ex. : $y = 25$ avec $y = 3x + 1$ donne $x = \dfrac{24}{3} = 8$.
:::

:::remarque Interprétation des coefficients
- $a$ : « quand $X$ augmente de $1$ unité, $Y$ varie de $a$ unités » ;
- $b$ : valeur théorique de $Y$ pour $X = 0$ (souvent sans sens physique : à interpréter avec prudence) ;
- **interpolation** (dans les données) : fiable ; **extrapolation** (hors données) : à signaler comme approximatif.
:::
