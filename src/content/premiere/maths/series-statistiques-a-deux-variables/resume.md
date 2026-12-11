---
titre: Séries statistiques à deux variables
accroche: Nuage de points · Ajustement à main levée · Méthode de Mayer
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 12
duree: 45
demo: false
objectifs:
  - Nuage de points
  - Ajustement à main levée
  - Méthode de Mayer
---

## L’essentiel du chapitre

:::formule Nuage de points
Chaque individu donne un couple $(x_i\,;y_i)$ tracé dans un repère (avec **unités** et échelle adaptées aux données).
:::

:::formule Corrélation
- points alignés autour d’une droite : **corrélation** (positive si la droite monte, négative si elle descend) ;
- points éparpillés : **pas de corrélation** (le modèle n’a pas de sens).
:::

:::formule Droite d’ajustement
$$
y = ax + b
$$

Tracée **à main levée** au milieu du nuage : autant de points au-dessus qu’en dessous.
:::

:::formule Méthode de Mayer
Choisir deux points $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ **sur la droite tracée** :
$$
\boxed{a = \frac{y_B - y_A}{x_B - x_A} \qquad b = y_A - a \, x_A}
$$
:::

:::formule Utilisation du modèle
- prédire $y$ : $y = ax + b$ (interpolation si $x$ dans les données, extrapolation sinon) ;
- trouver $x$ : $x = \dfrac{y - b}{a}$ ;
- interprétation de $a$ : variation de $Y$ quand $X$ augmente de $1$ (en unités de $Y$).
:::

## Méthode express

1. **Lire les données** et choisir l’échelle du repère (ne pas commencer les axes à $0$ si les données vont de $40$ à $60$).
2. **Tracer le nuage de points** soigneusement, avec les unités.
3. **Observer** : montant, descendant, éparpillé → dire s’il y a corrélation.
4. **Tracer la droite** à main levée au milieu du nuage.
5. **Calculer $a$ et $b$** avec la méthode de Mayer : deux points exacts de la grille.
6. **Écrire l’équation** $y = ax + b$ puis **utiliser** le modèle (prédiction ou rétro-prédiction).
7. **Conclure** dans le contexte, avec les unités.

:::erreur Les erreurs qui coûtent des points
1. Oublier les unités ou choisir un repère qui « écrase » le nuage.
2. Prendre les points de calcul dans les **données** au lieu de la **droite**.
3. Inverser le quotient : $a = \dfrac{\Delta y}{\Delta x}$.
4. Se tromper de signe dans $b = y_A - a x_A$.
5. Négliger l’interprétation finale (phrase avec contexte et unités).
:::

## Vocabulaire

- **Variable chiffrée** : caractéristique mesurée sur chaque individu ($X$ et $Y$).
- **Individu** : objet de l’étude (représenté par un point).
- **Nuage de points** : représentation graphique des couples $(x_i\,;y_i)$.
- **Corrélation** : lien apparent entre deux variables (alignement des points).
- **Droite d’ajustement** : droite $y = ax + b$ résumant la tendance du nuage.
- **Coefficient directeur $a$** : variation de $Y$ pour une unité de $X$.
- **Ordonnée à l’origine $b$** : valeur de $Y$ quand $X = 0$.
- **Méthode de Mayer** : calcul de $a$ et $b$ à partir de deux points de la droite.
- **Interpolation / extrapolation** : prédiction à l’intérieur / à l’extérieur des données.
