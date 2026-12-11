---
titre: Produit scalaire
accroche: Définition et propriétés · Norme et orthogonalité · Expressions analytiques · Relations métriques
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 45
demo: false
statut: publie
objectifs:
  - Définition et propriétés
  - Norme et orthogonalité
  - Expressions analytiques
  - Relations métriques
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le produit scalaire est un incontournable des exercices de géométrie au BAC : calculer un angle, prouver une perpendicularité, utiliser le théorème de Pythagore généralisé. Il fait le pont entre coordonnées et propriétés géométriques, et se combine avec le calcul vectoriel dans les sujets les plus classiques.
:::

## Définition et propriétés

:::definition Produit scalaire
Pour deux vecteurs $\vec{u}$ et $\vec{v}$ d’angle $\theta$ :

$$
\vec{u}\cdot\vec{v}=\|\vec{u}\|\times\|\vec{v}\|\times\cos\theta
$$

- $\vec{u}\cdot\vec{v}>0$ si $\theta$ est aigu ($\theta<90°$) ;
- $\vec{u}\cdot\vec{v}=0$ si $\theta=90°$ (vecteurs perpendiculaires, non nuls) ;
- $\vec{u}\cdot\vec{v}<0$ si $\theta$ est obtus.
:::

:::formule Propriétés
Pour $\vec{u}$, $\vec{v}$, $\vec{w}$ vecteurs et $\lambda$ réel :

- **Commutativité** : $\vec{u}\cdot\vec{v}=\vec{v}\cdot\vec{u}$
- **Distributivité** : $\vec{u}\cdot(\vec{v}+\vec{w})=\vec{u}\cdot\vec{v}+\vec{u}\cdot\vec{w}$
- **Associativité scalaire** : $\lambda(\vec{u}\cdot\vec{v})=(\lambda\vec{u})\cdot\vec{v}$
- $\vec{u}\cdot\vec{u}=\|\vec{u}\|^2$
:::

:::exemple Propriété du carré
$$
\|\vec{u}+\vec{v}\|^2=(\vec{u}+\vec{v})\cdot(\vec{u}+\vec{v})=\|\vec{u}\|^2+2\vec{u}\cdot\vec{v}+\|\vec{v}\|^2
$$
:::

:::erreur Attention
Le produit scalaire est un **nombre**, pas un vecteur. Et $\vec{u}\cdot(\vec{v}\cdot\vec{w})$ n’a pas de sens : le produit scalaire n’est pas associatif sous cette forme.
:::

## Norme et orthogonalité

:::formule Norme
$$
\|\vec{u}\|=\sqrt{\vec{u}\cdot\vec{u}}
$$

Si $\vec{u}=(x\,;y)$, alors $\|\vec{u}\|=\sqrt{x^2+y^2}$ (Pythagore).
:::

:::formule Condition d’orthogonalité
$\vec{u}$ et $\vec{v}$ non nuls sont **perpendiculaires** si et seulement si :

$$
\vec{u}\cdot\vec{v}=0
$$

En coordonnées : $x_1x_2+y_1y_2=0$.
:::

:::exemple Orthogonalité
$\vec{u}=(2\,;3)$ et $\vec{v}=(-3\,;2)$ : $\vec{u}\cdot\vec{v}=-6+6=0$ → perpendiculaires. $\vec{w}=(1\,;1)$ : $\vec{u}\cdot\vec{w}=2+3=5\neq0$.
:::

## Expressions analytiques

:::formule Formules en coordonnées
Pour $\vec{u}=(x_1\,;y_1)$ et $\vec{v}=(x_2\,;y_2)$ :

$$
\vec{u}\cdot\vec{v}=x_1x_2+y_1y_2
$$

$$
\cos\theta=\frac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\times\|\vec{v}\|}=\frac{x_1x_2+y_1y_2}{\sqrt{x_1^2+y_1^2}\sqrt{x_2^2+y_2^2}}
$$
:::

:::methode Calculer un angle
1. Calculer les coordonnées des deux vecteurs.
2. Calculer $\vec{u}\cdot\vec{v}$ en coordonnées.
3. Calculer les deux normes.
4. Appliquer la formule du cosinus et conclure (généralement angle aigu : valeur positive).
:::

:::exemple Angle entre deux vecteurs
$\vec{u}=(1\,;0)$ et $\vec{v}=(1\,;\sqrt{3})$ :

$$
\vec{u}\cdot\vec{v}=1, \qquad \|\vec{u}\|=1, \qquad \|\vec{v}\|=2,
$$

donc $\cos\theta=\dfrac{1}{2}$ et $\theta=60°$.
:::

:::piege Ne pas confondre
Le produit scalaire n’est **pas** le produit des normes (sauf si les vecteurs sont colinéaires de même sens). Et le cosinus de l’angle vaut le rapport, pas le produit brut.
:::

## Relations métriques

:::formule Théorème de Pythagore généralisé
Pour deux vecteurs $\vec{u}$, $\vec{v}$ :

$$
\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2+2\vec{u}\cdot\vec{v}
$$

Si $\vec{u}\perp\vec{v}$ :

$$
\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2
$$

(Pythagore retrouvé : triangle rectangle.)
:::

:::formule Relation d’Al-Khachi (cosinus)
Pour un triangle $ABC$ de côtés $a$, $b$, $c$ :

$$
a^2=b^2+c^2-2bc\cos A
$$
:::

:::methode Utiliser la relation métrique
1. Exprimer le carré de la longueur cherchée avec $\|\vec{u}+\vec{v}\|^2$.
2. Développer avec $\|\vec{u}\|^2+\|\vec{v}\|^2+2\vec{u}\cdot\vec{v}$.
3. Remplacer le produit scalaire par le cosinus de l’angle si connu.
4. Simplifier et conclure.
:::

:::exemple Calcul de longueur
Triangle $ABC$ avec $AB=5$, $AC=3$ et $\widehat{A}=60°$ :

$$
BC^2=AB^2+AC^2-2\times AB\times AC\times\cos60°=25+9-15=19,
$$

donc $BC=\sqrt{19}$.
:::

## Vocabulaire du chapitre

- **Produit scalaire** : nombre $\|\vec{u}\|\|\vec{v}\|\cos\theta$.
- **Norme** : longueur d’un vecteur.
- **Orthogonalité** : perpendicularité ($\vec{u}\cdot\vec{v}=0$).
- **Angle entre deux vecteurs** : angle entre leurs directions, entre $0°$ et $180°$.
- **Relation métrique** : lien entre carrés de longueurs et produit scalaire.

## Ce qu’il faut retenir

- $\vec{u}\cdot\vec{v}=\|\vec{u}\|\|\vec{v}\|\cos\theta=x_1x_2+y_1y_2$.
- $\vec{u}\cdot\vec{v}=0$ (vecteurs non nuls) $\iff$ perpendiculaires.
- $\|\vec{u}\|^2=\vec{u}\cdot\vec{u}=x^2+y^2$.
- $\cos\theta=\dfrac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\|\vec{v}\|}$ pour calculer un angle.
- Pythagore généralisé : $\|\vec{u}+\vec{v}\|^2=\|\vec{u}\|^2+\|\vec{v}\|^2+2\vec{u}\cdot\vec{v}$.
