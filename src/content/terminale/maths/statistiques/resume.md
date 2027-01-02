---
titre: Statistiques
accroche: Séries à deux variables · Méthode des moindres carrés · Coefficient de corrélation linéaire
series: S2, S4, S5
ordre: 40
duree: 45
demo: false
statut: publie
objectifs:
  - Séries à deux variables
  - Méthode des moindres carrés
  - Coefficient de corrélation linéaire
partie: Organisation de données
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Rappels à une variable
$$
\bar{x} = \frac{1}{n}\sum_i n_i x_i, \qquad s^2 = \frac{1}{n}\sum_i n_i (x_i - \bar{x})^2, \qquad s = \sqrt{s^2}
$$

Étendue $= x_{\max} - x_{\min}$ ; fréquence $f_i = \dfrac{n_i}{n}$ (somme $= 1$).
:::

:::formule Notations pour deux variables
$$
S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2, \qquad
S_{xy} = \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}), \qquad
S_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2
$$
:::

:::formule Droite de régression (moindres carrés)
$$
\hat{y} = a + b\,x, \qquad b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\,\bar{x}
$$

Elle minimise la somme des carrés des écarts verticaux $\sum (y_i - \hat{y}_i)^2$ et passe par le point moyen $G(\bar{x}\,;\,\bar{y})$.

Avec la covariance $\operatorname{cov}(x,y) = \dfrac{1}{n}\sum x_iy_i - \bar{x}\bar{y}$ : $b = \dfrac{\operatorname{cov}(x,y)}{V(x)}$. Droite de $X$ en $Y$ : $b' = \dfrac{\operatorname{cov}(x,y)}{V(y)}$, $a' = \bar{x} - b'\bar{y}$.
:::

:::formule Coefficient de corrélation linéaire
$$
r_{xy} = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} \in [-1\,;\,1]
$$

- $r_{xy} > 0$ : corrélation positive (droite croissante) ; $r_{xy} < 0$ : négative ;
- $|r_{xy}|$ proche de $1$ : nuage bien aligné ; $|r_{xy}|$ proche de $0$ : pas de tendance linéaire ;
- signe de $r_{xy}$ = signe de $b$ ; $r_{xy} = \dfrac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$ et $r_{xy}^2 = b\,b'$.
:::

## Méthode express

1. **Tableau de correspondance** : repérer lignes, colonnes, marges, total $n$ ; vérifier que les marges somment au total.
2. **Nuage de points** : tracer les couples $(x_i\,;\,y_i)$, regarder la tendance (croissante ? décroissante ? dispersée ?).
3. **Moyennes** : $\bar{x}$ et $\bar{y}$ (avec effectifs si le tableau est groupé).
4. **Sommes de carrés** : remplir un tableau $(x_i - \bar{x})$, $(y_i - \bar{y})$, $(x_i-\bar{x})^2$, $(y_i-\bar{y})^2$, $(x_i-\bar{x})(y_i-\bar{y})$ puis sommer : $S_{xx}$, $S_{yy}$, $S_{xy}$.
5. **Droite** : $b = \dfrac{S_{xy}}{S_{xx}}$ puis $a = \bar{y} - b\bar{x}$ ; écrire $\hat{y} = a + bx$ avec les unités.
6. **Corrélation** : $r_{xy} = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$ ; interpréter en trois mots (signe, force, contexte).
7. **Prévision** : appliquer $\hat{y}(x_0)$ uniquement si $|r_{xy}|$ est net et $x_0$ proche des données.

:::erreur Les erreurs qui coûtent des points
- Calculer $S_{xx}$ comme $\sum x_i^2$ sans soustraire $\bar{x}$ : la formule exige les **carrés des écarts**.
- Interpréter $r_{xy} = 0{,}85$ comme « 85 % de causalité » : $r_{xy}$ mesure une association, **jamais une cause**.
- Confondre la droite de $Y$ en $X$ et celle de $X$ en $Y$ : ce sont deux droites différentes.
- Oublier l'unité ou la phrase d'interprétation dans le contexte.
- Extrapoler loin des données observées : interdit sans prudence.
:::

## Vocabulaire

- **Série à deux variables (bivariée)** : couples de données $(x_i\,;\,y_i)$ par individu.
- **Tableau de correspondance** : tableau à deux entrées avec marges et total.
- **Nuage de points** : représentation graphique des couples en repère $(x\,;\,y)$.
- **Méthode des moindres carrés** : critère de minimisation de $\sum (y_i - \hat{y}_i)^2$.
- **Droite de régression de $Y$ en $X$** : $\hat{y} = a + bx$ ajustée aux points.
- **Coefficient de corrélation linéaire $r_{xy}$** : mesure de la force et du sens de la relation linéaire, entre $-1$ et $1$.
- **Extrapolation** : prédire hors de l'intervalle des données — risqué.
