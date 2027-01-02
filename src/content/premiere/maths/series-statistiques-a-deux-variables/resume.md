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

:::formule Point moyen
$$
G(\overline{x}\,;\,\overline{y}) \qquad \overline{x} = \frac{x_1 + \dots + x_n}{n}, \quad \overline{y} = \frac{y_1 + \dots + y_n}{n}
$$
:::

:::formule Méthode de Mayer
Ranger les $x_i$, former deux groupes de même effectif, calculer leurs points moyens $G_1(\overline{x}_1\,;\,\overline{y}_1)$ et $G_2(\overline{x}_2\,;\,\overline{y}_2)$ :
$$
\boxed{a = \frac{\overline{y}_2 - \overline{y}_1}{\overline{x}_2 - \overline{x}_1} \qquad b = \overline{y}_1 - a \, \overline{x}_1}
$$

La droite $(G_1G_2)$ passe par le point moyen $G$.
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
5. **Calculer $a$ et $b$** avec la méthode de Mayer : points moyens $G_1$ et $G_2$ des deux groupes, puis vérification avec $G$.
6. **Écrire l’équation** $y = ax + b$ puis **utiliser** le modèle (prédiction ou rétro-prédiction).
7. **Conclure** dans le contexte, avec les unités.

:::erreur Les erreurs qui coûtent des points
1. Oublier les unités ou choisir un repère qui « écrase » le nuage.
2. Former les groupes de Mayer sans ranger les $x_i$, ou avec des effectifs inégaux.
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
- **Point moyen** $G(\overline{x}\,;\,\overline{y})$ : point dont les coordonnées sont les moyennes des $x_i$ et des $y_i$.
- **Méthode de Mayer** : ajustement par la droite passant par les points moyens de deux groupes de données.
- **Interpolation / extrapolation** : prédiction à l’intérieur / à l’extérieur des données.
