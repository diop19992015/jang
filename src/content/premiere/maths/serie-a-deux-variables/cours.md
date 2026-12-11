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

:::remarque À quoi ça sert au BAC ?
Ce chapitre traite de la relation entre deux variables : le nuage de points, le point moyen, la covariance (sens de la corrélation) et les droites de régression. Au BAC, une série à deux variables vaut 3 à 5 points : lecture de nuage, calcul de $\bar{x}$, $\bar{y}$, de la covariance ou du coefficient de corrélation, et interprétation. Les séries S et L exploitent aussi ces outils en sciences économiques et en physique (ajustement de données expérimentales).

:::

## Nuage de points et point moyen

:::definition Nuage de points
Une série à deux variables $(x_i\,;y_i)$ ($i = 1$ à $n$) se représente dans un repère : chaque individu est un point. On parle de **relation** entre $x$ et $y$ selon l'allure du nuage (alignement, tendance).
:::

:::formule Point moyen
$$
\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i \qquad \bar{y} = \frac{1}{n}\sum_{i=1}^{n} y_i \qquad M(\bar{x}\,;\bar{y})
$$

$M$ est le **centre de gravité** du nuage : c'est le point « équilibre » du nuage, et toute droite de régression y passe.
:::

:::remarque Écarts à la moyenne
On pose $\Delta x_i = x_i - \bar{x}$ et $\Delta y_i = y_i - \bar{y}$ : les écarts à la moyenne sont **positifs d'un côté, négatifs de l'autre**, et $\sum \Delta x_i = 0$, $\sum \Delta y_i = 0$.
:::

## Covariance

:::formule Covariance
$$
\boxed{\text{Cov}(x\,;y) = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n}\sum \Delta x_i \Delta y_i}
$$

Variante (sans $1/n$) : $S_{xy} = \sum \Delta x_i \Delta y_i$ — la covariance vaut $S_{xy}/n$.
:::

:::methode Calculer la covariance
1. Calculer $\bar{x}$ et $\bar{y}$ ;
2. compléter le tableau des écarts $\Delta x_i$, $\Delta y_i$ ;
3. calculer les produits $\Delta x_i \Delta y_i$ ;
4. faire la moyenne des produits.

*Signe :* si les points sont alignés **croissamment**, les écarts ont le même signe (produits positifs) : covariance **positive**.
:::

:::formule Interprétation du signe
| Covariance | Relation |
| --- | --- |
| $> 0$ | tendance **croissante** (nuage de gauche en bas à droite en haut) |
| $= 0$ | pas de relation linéaire (nuage dispersé ou aligné horizontalement/verticalement) |
| $< 0$ | tendance **décroissante** |
:::

:::erreur Erreurs classiques
1. Oublier de diviser par $n$ (ou utiliser la convention sans $1/n$ de façon incohérente : suivre l'énoncé !).
2. Confondre covariance et corrélation : la covariance dépend des **unités**, pas la corrélation.
3. Interpréter « covariance nulle » comme « aucune relation » : il peut y avoir une relation **non linéaire**.
:::

## Droites de régression et corrélation

:::formule Droite de régression (moindres carrés)
La droite $D : y = ax + b$ qui minimise l'erreur quadratique est donnée par
$$
\boxed{a = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = \frac{S_{xy}}{S_{xx}} \qquad b = \bar{y} - a\bar{x}}
$$

Elle passe par le point moyen $M(\bar{x}\,;\bar{y})$.
:::

:::formule Coefficient de corrélation
$$
\boxed{r = \frac{S_{xy}}{\sqrt{S_{xx} \, S_{yy}}}} \qquad \text{avec } S_{xx} = \sum \Delta x_i^2, \ S_{yy} = \sum \Delta y_i^2
$$

$$
|r| \leq 1
$$

- $|r|$ **proche de 1** : relation linéaire **forte** ;
- $r > 0$ : croissante ; $r < 0$ : décroissante ;
- $r = 0$ : aucune corrélation linéaire.
:::

:::methode Méthode BAC (utilitaire)
1. Construire le tableau : $x_i$, $y_i$, $\Delta x_i$, $\Delta y_i$, $\Delta x_i \Delta y_i$, $\Delta x_i^2$, $\Delta y_i^2$ ;
2. sommer chaque colonne : $S_{xy}$, $S_{xx}$, $S_{yy}$ ;
3. covariance $= S_{xy}/n$ ; $a = S_{xy}/S_{xx}$ ; $b = \bar{y} - a\bar{x}$ ; $r = \dfrac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}$ ;
4. **interpréter** : signe de $a$ et de $r$, force via $|r|$, prédiction en $x$ donné.
:::

:::exemple Mini-exemple
$\bar{x} = 3$, $\bar{y} = 5$, $S_{xy} = 8$, $S_{xx} = 4$ :
$$
a = \frac{8}{4} = 2, \qquad b = 5 - 2 \times 3 = -1, \qquad y = 2x - 1.
$$
En $x = 4$ : $y = 7$.
:::

:::piege Pièges de régression
- $r$ n'est **pas** le coefficient directeur : $r$ est sans unité, $a$ a une unité ;
- la régression prédit $y$ **à partir de $x$** : ne pas inverser sans le demander ;
- prédire loin des données observées (extrapolation) est **dangereux** : le sujet attend une prudence.
:::

## Ce qu'il faut retenir

- Point moyen $M(\bar{x}\,;\bar{y})$ : centre de gravité, sur toute droite de régression.
- Covariance : moyenne des produits d'écarts — signe = sens de la relation.
- $a = \dfrac{S_{xy}}{S_{xx}}$, $b = \bar{y} - a\bar{x}$ : droite de régression passant par $M$.
- $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$ : corrélation entre $-1$ et $1$ ; $|r| \approx 1$ = relation linéaire forte.
- Tableau des écarts : méthode systématique pour éviter les erreurs de calcul.
- Interpréter toujours : sens, force, et prédiction avec prudence.
