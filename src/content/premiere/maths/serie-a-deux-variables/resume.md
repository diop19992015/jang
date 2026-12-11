---
titre: Série à deux variables
accroche: Nuage de points et point moyen · Covariance · Droites de régression et corrélation
series: S1, S3, STIDD
ordre: 22
duree: 45
demo: false
objectifs:
  - Nuage de points et point moyen
  - Covariance
  - Droites de régression et corrélation
---

## L’essentiel du chapitre

:::formule Point moyen
$$
\bar{x} = \frac{1}{n}\sum x_i, \quad \bar{y} = \frac{1}{n}\sum y_i, \quad M(\bar{x}\,;\bar{y}) = \text{centre de gravité du nuage}
$$
:::

:::formule Écarts et sommes de carrés
$$
\Delta x_i = x_i - \bar{x} \qquad S_{xy} = \sum \Delta x_i \Delta y_i \qquad S_{xx} = \sum \Delta x_i^2 \qquad S_{yy} = \sum \Delta y_i^2
$$
:::

:::formule Covariance
$$
\text{Cov}(x\,;y) = \frac{S_{xy}}{n}
$$

Signe : $> 0$ croissante · $< 0$ décroissante · $= 0$ pas de corrélation linéaire.
:::

:::formule Droite de régression
$$
\boxed{a = \frac{S_{xy}}{S_{xx}} \qquad b = \bar{y} - a\bar{x} \qquad y = ax + b \ \text{passe par } M}
$$
:::

:::formule Coefficient de corrélation
$$
r = \frac{S_{xy}}{\sqrt{S_{xx}\, S_{yy}}} \in [-1\,;1]
$$

$|r|$ proche de 1 : relation linéaire **forte** ; $r$ et $a$ de même signe.
:::

## Méthode express

1. **Tracer** le nuage ; repérer la tendance (croissante/décroissante, alignement).
2. **Calculer** $\bar{x}$ et $\bar{y}$ → point moyen $M$.
3. **Tableau des écarts** : $\Delta x_i$, $\Delta y_i$, puis produits $\Delta x_i \Delta y_i$ et carrés.
4. **Sommes** : $S_{xy}$, $S_{xx}$, $S_{yy}$.
5. **Covariance** $= S_{xy}/n$ → signe → sens de la relation.
6. **Régression** : $a = S_{xy}/S_{xx}$, $b = \bar{y} - a\bar{x}$ (contrôle : $M$ vérifie $y = ax+b$).
7. **Corrélation** : $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$ → force via $|r|$.
8. **Prédire** : remplacer $x$ dans $y = ax + b$ ; prudence si $x$ hors données.

:::erreur Les erreurs qui coûtent des points
1. Oublier les **écarts à la moyenne** (calculer $\sum x_i y_i$ au lieu de $\sum \Delta x_i \Delta y_i$).
2. $b = \bar{y} - a\bar{x}$ remplacé par $b = \bar{y} - \bar{x}/a$ (mauvaise inversion).
3. Confondre $r$ (sans unité, $[-1\,;1]$) et $a$ (pente, avec unités).
4. Interpréter $r = 0$ comme « aucune relation » (seulement : pas de relation **linéaire**).
5. Prédiction loin des données présentée sans prudence.
:::

## Vocabulaire

- **Nuage de points** : représentation d'une série à deux variables.
- **Point moyen / centre de gravité** $M(\bar{x}\,;\bar{y})$.
- **Écart à la moyenne** $\Delta x_i = x_i - \bar{x}$.
- **Covariance** : moyenne des produits d'écarts ; sens de la relation.
- **Droite de régression** : droite $y = ax + b$ minimisant les écarts (moindres carrés).
- **Coefficient directeur** $a$ : variation moyenne de $y$ pour $+1$ en $x$.
- **Ordonnée à l'origine** $b$.
- **Coefficient de corrélation** $r$ : force de la relation linéaire ($-1$ à $1$).
- **Corrélation / régression** : lien linéaire / équation de la droite.
