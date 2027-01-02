## Fonctions linéaires et affines

:::formule Formes
- Linéaire : $f(x)=ax$
- Affine : $f(x)=ax+b$
:::

| Notion | Rôle de $a$ | Rôle de $b$ |
| --- | --- | --- |
| $f(x)=ax+b$ | coefficient directeur, taux d’accroissement | ordonnée à l’origine, valeur initiale |
| $f(x)=ax$ | coefficient directeur | $b=0$, la droite passe par l’origine |

:::remarque Lecture économique
Dans $C(x)=200x+500$, $b=500$ FCFA est le coût fixe (à quantité nulle) et $a=200$ FCFA/km le coût variable unitaire.
:::

## Taux d’accroissement

:::formule
$$
a=\frac{f(x_2)-f(x_1)}{x_2-x_1}=\frac{y_2-y_1}{x_2-x_1}
$$
:::

:::remarque Propriété caractéristique
Si le quotient $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$ est constant (indépendant des points choisis), alors $f$ est affine et ce quotient est le coefficient directeur.
:::

## Équations de droites

:::formule Détermination
1. $a=\dfrac{y_B-y_A}{x_B-x_A}$
2. $b=y_A-a\,x_A$
3. Équation : $y=ax+b$
:::

| Type de droite | Équation |
| --- | --- |
| Passant par l’origine | $y=ax$ |
| Horizontale | $y=b$ |
| Verticale | $x=x_0$ |
| Passe par $(x_0\,;y_0)$ | $y=a(x-x_0)+y_0$ |

:::remarque Forme implicite
Toute droite non verticale peut aussi s’écrire $Ax+By+C=0$ avec $a=-\dfrac{A}{B}$ et $b=-\dfrac{C}{B}$.
:::

## Fonctions affines par intervalles

:::formule Structure
$$
f(x)=\begin{cases} a_1x+b_1 & \text{si } x \in I_1 \\ a_2x+b_2 & \text{si } x \in I_2 \end{cases}
$$
:::

:::remarque Règle d’usage
Toujours vérifier d’abord à quel intervalle appartient $x$, puis appliquer la formule correspondante. Aux bornes, les deux expressions doivent généralement donner la même valeur.
:::

## Résolution graphique

| Problème | Méthode |
| --- | --- |
| Trouver $f(x_0)$ | lire l’ordonnée du point d’abscisse $x_0$ |
| Résoudre $f(x)=k$ | abscisse du point d’intersection avec $y=k$ |
| Résoudre $f(x)>k$ | valeurs de $x$ où la droite est au-dessus de l’horizontale |
| Résoudre $f(x)<k$ | valeurs de $x$ où la droite est en dessous |

:::remarque Sens de l’inégalité
Soit $x_0$ la solution de $f(x)=k$. Si $a>0$, $f$ est croissante : $f(x)>k \iff x>x_0$. Si $a<0$, $f$ est décroissante : $f(x)>k \iff x<x_0$.
:::
