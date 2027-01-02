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

:::remarque À quoi ça sert au BAC ?
Les séries statistiques à deux variables reviennent souvent au BAC : tableau à double entrée, nuage de points, point moyen, covariance, droite de régression par la méthode des moindres carrés et coefficient de corrélation linéaire. Les calculs sont toujours les mêmes : une méthode bien organisée (tableau de calcul) évite les erreurs.
:::

## Rappels : séries à une variable

:::formule Statistiques d'une série
Pour une série de $n$ données $x_1, \dots, x_n$ (ou de valeurs $x_i$ d'effectifs $n_i$, avec $n = \sum n_i$) :

$$
\bar{x} = \frac{1}{n}\sum_{i} n_i x_i \ \text{(moyenne)}, \qquad
\text{étendue} = x_{\max} - x_{\min},
$$

$$
s^2 = \frac{1}{n}\sum_i n_i (x_i - \bar{x})^2 \ \text{(variance)}, \qquad s = \sqrt{s^2} \ \text{(écart-type)}.
$$
:::

:::remarque Fréquences et effectifs
La **fréquence** d'une modalité est $f_i = \dfrac{n_i}{n}$ ; les fréquences somment à $1$. La moyenne peut aussi se calculer $\bar{x} = \sum f_i x_i$ : c'est la même formule, pondérée par les fréquences.

Formule de König (pratique pour les calculs) : $s^2 = \dfrac{1}{n}\sum_i n_i x_i^2 - \bar{x}^2$.
:::

## Séries à deux variables

:::definition Série à deux variables
Une **série à deux variables** (ou série bivariée) associe à chaque individu deux données $(x_i\,;\,y_i)$ : par exemple (âge ; tension), (durée de chauffage ; température), (revenu ; dépense).

Les données se lisent dans un **tableau de correspondance** dont les lignes sont les modalités de $X$, les colonnes celles de $Y$, avec **marges** (effectifs totaux par ligne et par colonne) et total général $n$.
:::

:::methode Lire un tableau à deux variables
1. Repérer les **marges** : elles donnent la série à une variable $X$ (marge ligne) et $Y$ (marge colonne).
2. Vérifier que la somme des marges ligne = somme des marges colonne = total $n$.
3. Une **case** $(x_i\,;\,y_j)$ contient l'effectif des individus ayant **simultanément** les deux modalités.
4. Le **nuage de points** trace en repère $(x\,;\,y)$ les $n$ couples de données : c'est la représentation dont on étudie l'allure.
:::

:::erreur Attention aux cases
Un effectif de la case $(x_i\,;\,y_j)$ n'appartient ni tout à la ligne ni toute à la colonne : il compte dans **les deux** marges. Additionner une case deux fois fausse le total.
:::

:::exemple Nuage de points et forme
Quatre individus donnent les couples $(1\,;\,2)$, $(2\,;\,3)$, $(3\,;\,5)$, $(4\,;\,6)$.

Le nuage de points augmente de gauche à droite, à peu près le long d'une droite : on s'attend à une **corrélation linéaire positive forte**. La méthode des moindres carrés va quantifier cette intuition.
:::

:::definition Point moyen
Le **point moyen** du nuage est le point $G(\bar{x}\,;\,\bar{y})$. Pour l'exemple ci-dessus : $\bar{x} = 2{,}5$, $\bar{y} = 4$, donc $G(2{,}5\,;\,4)$.
:::

:::formule Covariance
La **covariance** de la série $(x_i\,;\,y_i)$ est
$$
\operatorname{cov}(x, y) = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n}\sum_{i=1}^{n} x_i y_i - \bar{x}\,\bar{y}.
$$

Pour un tableau à double entrée d'effectifs $n_{ij}$ : $\operatorname{cov}(x, y) = \dfrac{1}{n}\sum_{i,j} n_{ij}\, x_i y_j - \bar{x}\,\bar{y}$.

On a $\operatorname{cov}(x, x) = V(x)$, la variance de $x$.
:::

## Ajustement linéaire : la méthode des moindres carrés

:::definition Droite de régression
La **droite d'ajustement** (ou de régression de $Y$ en $X$) est la droite $\hat{y} = a + b x$ qui **approxime au mieux** les points du nuage au sens des **moindres carrés** : elle minimise la somme des carrés des écarts verticaux

$$
\sum_{i=1}^{n} \big(y_i - (a + b x_i)\big)^2.
$$

C'est la droite « la plus proche » du nuage, en un sens précis ; le résultat ci-dessous est admis.
:::

:::formule Coefficients de la droite (avec notations de synthèse)
Posons, pour $n$ couples $(x_i\,;\,y_i)$ :

$$
\bar{x} = \frac{1}{n}\sum x_i, \quad \bar{y} = \frac{1}{n}\sum y_i,
$$

$$
S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2, \qquad S_{xy} = \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}).
$$

Alors la droite de régression s'écrit $\hat{y} = a + b x$ avec

$$
b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\,\bar{x}.
$$

Le coefficient $b$ est le **coefficient directeur** : il donne la variation moyenne de $\hat{y}$ pour une unité de $x$.

En divisant numérateur et dénominateur par $n$ :
$$
b = \frac{\operatorname{cov}(x, y)}{V(x)}.
$$

Comme $a = \bar{y} - b\bar{x}$, la droite passe toujours par le **point moyen** $G(\bar{x}\,;\,\bar{y})$.
:::

:::formule Droite de régression de $X$ en $Y$
En échangeant les rôles de $x$ et $y$ (on minimise cette fois les écarts **horizontaux**), on obtient la droite
$$
\hat{x} = a' + b' y, \qquad b' = \frac{\operatorname{cov}(x, y)}{V(y)} = \frac{S_{xy}}{S_{yy}}, \qquad a' = \bar{x} - b'\bar{y}.
$$

Elle passe aussi par $G$. Les deux droites sont confondues seulement si $|r_{xy}| = 1$, et l'on a $b\,b' = r_{xy}^2$.
:::

:::methode Calculer la droite en 5 étapes
1. Calculer $\bar{x}$ et $\bar{y}$ (moyennes des deux séries).
2. Construire un tableau $(x_i\,;\,y_i\,;\,x_i - \bar{x}\,;\,y_i - \bar{y}\,;\,(x_i-\bar{x})^2\,;\,(x_i-\bar{x})(y_i-\bar{y}))$.
3. Sommer les deux dernières colonnes : $S_{xx}$ et $S_{xy}$.
4. $b = \dfrac{S_{xy}}{S_{xx}}$ puis $a = \bar{y} - b\bar{x}$.
5. Écrire $\hat{y} = a + bx$ (droite de $Y$ en $X$) ; pour la droite de $X$ en $Y$, les rôles sont échangés et la droite obtenue est différente.
:::

:::exemple Application aux données $(1\,;\,2)$, $(2\,;\,3)$, $(3\,;\,5)$, $(4\,;\,6)$
Ici $n = 4$, $\bar{x} = \dfrac{1+2+3+4}{4} = 2{,}5$ et $\bar{y} = \dfrac{2+3+5+6}{4} = 4$.

- $S_{xx} = (-1{,}5)^2 + (-0{,}5)^2 + 0{,}5^2 + 1{,}5^2 = 2{,}25 + 0{,}25 + 0{,}25 + 2{,}25 = 5$ ;
- $S_{xy} = (-1{,}5)(-2) + (-0{,}5)(-1) + (0{,}5)(1) + (1{,}5)(2) = 3 + 0{,}5 + 0{,}5 + 3 = 7$.

Donc $b = \dfrac{7}{5} = 1{,}4$ et $a = 4 - 1{,}4 \times 2{,}5 = 4 - 3{,}5 = 0{,}5$. La droite d'ajustement est

$$
\hat{y} = 1{,}4\,x + 0{,}5.
$$

Lecture : chaque unité ajoutée à $x$ correspond en moyenne à une augmentation de $1{,}4$ unités de $y$.
:::

## Coefficient de corrélation linéaire

:::formule Coefficient de corrélation $r_{xy}$
$$
r_{xy} = \frac{S_{xy}}{\sqrt{S_{xx}\, S_{yy}}}, \qquad S_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2,
$$

soit aussi $r_{xy} = \dfrac{\operatorname{cov}(x, y)}{\sigma_x\,\sigma_y}$, où $\sigma_x$ et $\sigma_y$ sont les écarts-types. On a $-1 \leq r_{xy} \leq 1$ et :

- $r_{xy} > 0$ : corrélation **positive** ($Y$ tend à augmenter avec $X$) ;
- $r_{xy} < 0$ : corrélation **négative** ($Y$ tend à diminuer quand $X$ augmente) ;
- $|r_{xy}|$ proche de $1$ : le nuage est **bien aligné** sur une droite ;
- $r_{xy}$ proche de $0$ : **aucune tendance linéaire** (le nuage peut être diffus) ;
- $|r_{xy}| = 1$ : les points sont **exactement** alignés.

Les seuils d'interprétation varient selon les manuels ; un ajustement affine est généralement jugé justifié lorsque $|r_{xy}|$ est proche de $1$ (par exemple $|r_{xy}| \geq 0{,}87$).
:::

:::remarque Signe de $b$ et signe de $r_{xy}$
Les deux ont le **même signe** : $b$ et $r_{xy}$ partagent $S_{xy}$ au numérateur, et $S_{xx}$, $\sqrt{S_{yy}}$ sont positifs. Corrélation positive = droite croissante.
:::

:::exemple Calcul de $r_{xy}$
Pour les données de l'exemple, $S_{yy} = (-2)^2 + (-1)^2 + 1^2 + 2^2 = 4+1+1+4 = 10$, donc

$$
r_{xy} = \frac{7}{\sqrt{5 \times 10}} = \frac{7}{\sqrt{50}} \approx 0{,}99.
$$

La valeur $0{,}99$, très proche de $1$, confirme l'alignement quasi parfait des points sur la droite $\hat{y} = 1{,}4x + 0{,}5$.
:::

:::piege Corrélation n'implique pas causalité
$r_{xy}$ mesure une **association linéaire**, pas une cause. Si le nombre de pompiers est corrélé aux dégâts d'incendie ($r > 0$), ce n'est pas parce que les pompiers causent les incendies ! La conclusion causale exige une justification externe : toujours écrire « $X$ et $Y$ sont corrélés », jamais « $X$ provoque $Y$ ».
:::

## Prévisions et limites

:::methode Faire une prévision
1. S'assurer que la corrélation est **nette** ($|r_{xy}|$ proche de $1$).
2. Appliquer $\hat{y} = a + b x_0$ pour la valeur $x_0$ souhaitée.
3. Interpréter dans le **contexte** et rappeler que la prévision reste une **estimation**.

Exemple avec $\hat{y} = 1{,}4x + 0{,}5$ : pour $x_0 = 5$, $\hat{y} = 1{,}4 \times 5 + 0{,}5 = 7{,}5$.
:::

:::erreur Interdiction de l'extrapolation lointaine
Une droite d'ajustement n'est fiable qu'au voisinage des données observées. Prédire $y$ pour une valeur de $x$ **très éloignée** de l'échantillon est abusif : la tendance linéaire n'est pas garantie en dehors de l'intervalle étudié.
:::

## Méthode complète type BAC

:::methode Déroulement type
1. **Placer les données** dans un tableau (souvent donné), calculer les marges et le point moyen $G$.
2. Calculer $\bar{x}$, $\bar{y}$, $S_{xx}$, $S_{xy}$, $S_{yy}$ (tableau de synthèse recommandé).
3. Écrire $b = \dfrac{S_{xy}}{S_{xx}}$ puis $a = \bar{y} - b\bar{x}$ : donner la droite avec **unités**.
4. Calculer $r_{xy} = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$ et **interpréter** avec trois mots : signe, force, lien avec le nuage.
5. Tracer (ou vérifier) le nuage et la droite, répondre à la prévision demandée, conclure dans le contexte (prix, température, durée…).
:::

## Ce qu'il faut retenir

- Série à deux variables : tableau de correspondance avec marges, total $n$, puis nuage de points.
- $S_{xx} = \sum (x_i-\bar{x})^2$, $S_{xy} = \sum (x_i-\bar{x})(y_i-\bar{y})$, $S_{yy} = \sum (y_i-\bar{y})^2$.
- Point moyen $G(\bar{x}\,;\,\bar{y})$ ; $\operatorname{cov}(x,y) = \dfrac{1}{n}\sum x_iy_i - \bar{x}\bar{y} = \dfrac{S_{xy}}{n}$.
- Droite de régression $\hat{y} = a + bx$ : $b = \dfrac{S_{xy}}{S_{xx}} = \dfrac{\operatorname{cov}(x,y)}{V(x)}$, $a = \bar{y} - b\bar{x}$ — elle minimise $\sum (y_i - \hat{y}_i)^2$ et passe par $G$.
- Droite de $X$ en $Y$ : $b' = \dfrac{\operatorname{cov}(x,y)}{V(y)}$, et $b\,b' = r_{xy}^2$.
- $r_{xy} = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}} \in [-1\,;\,1]$ ; signe identique à celui de $b$ ; $|r_{xy}|$ proche de $1$ = nuage aligné.
- Interpréter toujours $r_{xy}$ **dans le contexte** : « corrélation (positive/négative) (forte/faible) entre… ».
- Ne jamais conclure à une **cause** à partir d'une corrélation, ni extrapoler hors des données.
