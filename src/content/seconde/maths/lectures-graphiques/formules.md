## Représentations usuelles

:::formule Choix de la représentation
| Données | Représentation adaptée |
| --- | --- |
| Effectifs par valeur (caractère discret) | Diagramme en bâtons |
| Effectifs par classes (caractère continu) | Histogramme |
| Parts d’un ensemble | Diagramme circulaire (en %) |
| Évolution dans le temps | Courbe |
| Comparaison de grandeurs | Diagramme en bâtons |
:::

:::remarque Règles d’or
Titre, légende, unités et échelle régulière : sans ces quatre éléments, un graphique n’est pas exploitable.
:::

## Lecture d’une courbe

:::formule Questions types
- Valeur en $x_0$ : lire $f(x_0)$.
- Taux de variation : $\dfrac{f(x_2)-f(x_1)}{f(x_1)}\times100$.
- Maximum : plus grande ordonnée. Minimum : plus petite ordonnée.
- Pente : $\dfrac{y_2-y_1}{x_2-x_1}$ (variation moyenne entre deux points).
:::

| Tendance | Signification |
| --- | --- |
| Courbe croissante | la grandeur augmente |
| Courbe décroissante | la grandeur diminue |
| Courbe constante | la grandeur ne change pas |
| Changement de pente | changement du rythme d’évolution |

:::remarque Unité de la pente
Le quotient $\dfrac{y_2-y_1}{x_2-x_1}$ porte une unité composée : si $y$ est en millions d’habitants et $x$ en années, la pente s’exprime en « millions d’habitants par an ».
:::

## Interpolation linéaire

:::formule Formule
$$
y=y_1+\frac{y_2-y_1}{x_2-x_1}(x-x_1), \qquad x_1\leq x\leq x_2
$$
:::

:::remarque Conditions de validité
- $x$ doit être **entre** $x_1$ et $x_2$ (interpolation, pas extrapolation).
- On suppose la courbe rectiligne sur cet intervalle.
- Le résultat est une **estimation** : on écrit « environ ».
:::

## Résolution graphique

| Problème | Lecture graphique |
| --- | --- |
| $f(x)=k$ | abscisse du point où la courbe croise $y=k$ |
| $f(x)>k$ | $x$ pour lesquels la courbe est au-dessus de $y=k$ |
| $f(x)<k$ | $x$ pour lesquels la courbe est en dessous de $y=k$ |
| $f(x)=g(x)$ | abscisse du croisement des deux courbes |

:::remarque Deux courbes sur le même graphique
L’intersection donne les valeurs pour lesquelles les deux grandeurs sont égales. Avant de comparer, toujours identifier la légende de chaque courbe.
:::

## Grille de lecture rapide

1. **Titre** : de quoi parle-t-il ?
2. **Axes** : quelles grandeurs, quelles unités ?
3. **Échelle** : combien vaut une graduation ?
4. **Forme** : montée, descente, paliers ?
5. **Valeurs** : lire les points demandés avec leur unité.
6. **Conclusion** : répondre à la question posée en une phrase complète.
