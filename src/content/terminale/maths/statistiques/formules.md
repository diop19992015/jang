## Statistiques à une variable

:::formule Moyenne, variance, écart-type
$$
\bar{x} = \frac{1}{n}\sum_{i} n_i x_i, \qquad s^2 = \frac{1}{n}\sum_i n_i (x_i - \bar{x})^2, \qquad s = \sqrt{s^2}
$$
:::

:::formule Fréquences et étendue
$$
f_i = \frac{n_i}{n} \ \left(\sum f_i = 1\right), \qquad \text{étendue} = x_{\max} - x_{\min}
$$
:::

## Séries à deux variables

:::formule Point moyen et covariance
$$
G(\bar{x}\,;\,\bar{y}), \qquad \operatorname{cov}(x, y) = \frac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n}\sum x_i y_i - \bar{x}\,\bar{y}
$$
:::

:::formule Sommes de carrés et produits
$$
S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2, \qquad S_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2
$$

$$
S_{xy} = \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})
$$
:::

:::remarque Méthode du tableau
On dresse une colonne par grandeur : $x_i$, $y_i$, $x_i - \bar{x}$, $y_i - \bar{y}$, $(x_i - \bar{x})^2$, $(y_i - \bar{y})^2$, $(x_i - \bar{x})(y_i - \bar{y})$. La somme des trois dernières colonnes donne directement $S_{xx}$, $S_{yy}$, $S_{xy}$.
:::

## Droite de régression — méthode des moindres carrés

:::formule Coefficients
$$
b = \frac{S_{xy}}{S_{xx}} = \frac{\operatorname{cov}(x,y)}{V(x)}, \qquad a = \bar{y} - b\,\bar{x}, \qquad \hat{y} = a + b\,x
$$
:::

:::formule Droite de $X$ en $Y$
$$
\hat{x} = a' + b'\,y, \qquad b' = \frac{\operatorname{cov}(x,y)}{V(y)}, \qquad a' = \bar{x} - b'\,\bar{y}, \qquad b\,b' = r_{xy}^2
$$
:::

:::formule Critère des moindres carrés
La droite $\hat{y} = a + bx$ minimise

$$
\sum_{i=1}^{n} \big(y_i - (a + b x_i)\big)^2
$$

(carrés des **écarts verticaux** entre les points et la droite).
:::

:::remarque Lecture des coefficients
- $b$ : variation moyenne de $\hat{y}$ quand $x$ augmente de $1$ ;
- $a$ : ordonnée à l'origine (valeur théorique de $\hat{y}$ pour $x = 0$).
:::

## Coefficient de corrélation

:::formule Formule
$$
r_{xy} = \frac{S_{xy}}{\sqrt{S_{xx}\, S_{yy}}} = \frac{\operatorname{cov}(x,y)}{\sigma_x\,\sigma_y}
$$
:::

:::formule Interprétation
- $-1 \leq r_{xy} \leq 1$ toujours ;
- $r_{xy} > 0$ : relation linéaire croissante ; $r_{xy} < 0$ : décroissante ;
- $|r_{xy}|$ proche de $1$ : corrélation **forte** (ajustement affine justifié, par exemple pour $|r_{xy}| \geq 0{,}87$) ; $|r_{xy}|$ proche de $0$ : corrélation **négligeable** ; les seuils varient selon les manuels ;
- signe de $r_{xy}$ toujours égal au signe de $b$.
:::

:::remarque Ce que $r_{xy}$ ne dit pas
$r_{xy}$ ne mesure **pas** de lien de cause à effet, et ne détecte que les relations **linéaires** : un nuage en parabole peut avoir $r_{xy} \approx 0$ alors que la relation est pourtant parfaitement déterministe.
:::

## Prévisions

:::formule Prédiction
Pour une valeur $x_0$ proche des données observées :

$$
\hat{y}_0 = a + b\,x_0
$$

Toujours donner l'unité et rappeler que $\hat{y}_0$ est une **estimation**.
:::

## À mémoriser absolument

- $S_{xx}$, $S_{xy}$, $S_{yy}$ = sommes des **carrés et produits des écarts** aux moyennes.
- $b = \dfrac{S_{xy}}{S_{xx}}$ et $a = \bar{y} - b\bar{x}$, dans cet ordre.
- $r_{xy} = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, toujours entre $-1$ et $1$, même signe que $b$.
- Interpréter avec les mots du contexte — et jamais le mot « provoque ».
