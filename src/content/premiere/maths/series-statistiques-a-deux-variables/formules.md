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
\boxed{a = \frac{\overline{y}_2 - \overline{y}_1}{\overline{x}_2 - \overline{x}_1} \qquad \text{puis} \qquad b = \overline{y}_1 - a \, \overline{x}_1}
$$

$G_1(\overline{x}_1\,;\,\overline{y}_1)$ et $G_2(\overline{x}_2\,;\,\overline{y}_2)$ : points moyens des deux groupes de même effectif, formés après avoir rangé les $x_i$ dans l’ordre croissant.
:::

:::formule Point moyen et droite tracée à main levée
- Point moyen du nuage : $G(\overline{x}\,;\,\overline{y})$ ; il appartient à la droite de Mayer.
- Pour une droite tracée à main levée, on lit deux de ses points $A$ et $B$ : $a = \dfrac{y_B - y_A}{x_B - x_A}$ et $b = y_A - a\,x_A$.
:::

:::remarque Vérifications obligatoires
- Injecter $G_2$ (ou le point moyen $G$) dans $y = ax + b$ : l’égalité doit être vérifiée ;
- regarder le signe de $a$ : la droite doit monter si $a > 0$, descendre si $a < 0$ (cohérent avec le nuage).
:::

:::formule Exemple type
Points moyens $G_1(1\,;4)$ et $G_2(5\,;16)$ :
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
