---
titre: "Compléments sur le calcul vectoriel : barycentre"
accroche: Barycentre de plus de trois points · Homogénéité, barycentres partiels · Équations paramétriques de droites
series: S1, S3, STIDD
ordre: 14
duree: 45
demo: false
objectifs:
  - Barycentre de plus de trois points
  - Homogénéité, barycentres partiels
  - Équations paramétriques de droites
---

## L’essentiel du chapitre

:::formule Barycentre de deux points
$$
G = \frac{\alpha A + \beta B}{\alpha + \beta} \quad (\alpha + \beta \neq 0), \qquad \overrightarrow{AG} = \frac{\beta}{\alpha+\beta}\,\overrightarrow{AB}
$$

Milieu quand $\alpha = \beta$ ; forme convexe $G = \alpha A + \beta B$ quand $\alpha + \beta = 1$.
:::

:::formule Barycentre de trois points
$$
G = \frac{\alpha A + \beta B + \gamma C}{\alpha + \beta + \gamma} \quad (\alpha + \beta + \gamma \neq 0)
$$

Propriété caractéristique, pour tout $M$ :
$$
(\alpha+\beta+\gamma)\,\overrightarrow{MG} = \alpha\,\overrightarrow{MA} + \beta\,\overrightarrow{MB} + \gamma\,\overrightarrow{MC}
$$
:::

:::formule Barycentre de $n$ points
$$
G = \frac{\alpha_1 M_1 + \alpha_2 M_2 + \dots + \alpha_n M_n}{\alpha_1 + \alpha_2 + \dots + \alpha_n}
$$

Poids égaux → centre de gravité : $G = \dfrac{M_1 + \dots + M_n}{n}$.
:::

:::formule Homogénéité et regroupement
- Multiplier **tous** les poids par $k \neq 0$ : même point.
- Regrouper : remplacer $(A\,;\,\alpha)$, $(B\,;\,\beta)$ par $(G_{AB}\,;\,\alpha + \beta)$ — les poids s’**additionnent**.
:::

:::formule Équation paramétrique d’une droite
Avec $A \in (D)$ et vecteur directeur $\vec{d}(u\,;\,v)$ non nul :
$$
\begin{cases} x = x_A + t\,u \\ y = y_A + t\,v \end{cases} \qquad t \in \mathbb{R}
$$

$A$ et $B$ sur $(D)$ : prendre $\vec{d} = \overrightarrow{AB}$, puis éliminer $t$ pour obtenir la forme cartésienne.
:::

## Méthode express

1. **Identifier les poids** de chaque point dans l’énoncé ; vérifier que leur somme est non nulle.
2. **Composer les coordonnées** : moyenne pondérée, séparément en $x$ et en $y$.
3. **Propriété caractéristique** : choisir le point $M$ le plus simple (un sommet, l’origine) et écrire l’égalité vectorielle.
4. **Réduire** un barycentre à plus de trois points par barycentres partiels (poids additionnés).
5. **Démonstration** (alignement, concours) : exprimer un point comme barycentre d’un autre système, ou utiliser la réciproque de la propriété caractéristique.
6. **Droite** : point + vecteur directeur → paramétrique ; éliminer $t$ → cartésienne ; intersection = égaliser les deux systèmes.

:::erreur Les erreurs qui coûtent des points
1. Oublier $\alpha + \beta + \gamma \neq 0$ avant d’appliquer la formule.
2. Fusionner des barycentres partiels **sans additionner les poids**.
3. Inverser le numérateur : $G = \dfrac{\alpha A + \beta B}{\alpha+\beta}$, et non $\dfrac{\alpha + \beta}{\alpha A + \beta B}$.
4. Écrire la paramétrique sans point de départ : $x = t u$ place la droite à l’origine.
5. Utiliser un vecteur non directeur de la droite.
:::

## Vocabulaire

- **Barycentre** : point $G = \dfrac{\sum \alpha_i M_i}{\sum \alpha_i}$, somme des poids non nulle.
- **Poids** : coefficients $\alpha_i$ associés aux points ; ils peuvent être négatifs.
- **Système de points pondérés** : ensemble $\{(M_1\,;\,\alpha_1)\,;\,\dots\}$.
- **Homogénéité** : le barycentre ne dépend que du **rapport** des poids.
- **Barycentres partiels** : barycentres de sous-systèmes, pour regrouper des points.
- **Centre de gravité** : barycentre de poids égaux.
- **Vecteur directeur** : vecteur non nul parallèle à la droite.
- **Paramètre $t$** : réel qui décrit tous les points de la droite.
