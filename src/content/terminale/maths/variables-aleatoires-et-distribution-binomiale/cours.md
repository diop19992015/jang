---
titre: Variables aléatoires et distribution binomiale
accroche: Loi, espérance, variance, écart-type · Fonction de répartition · Épreuve de Bernoulli et loi binomiale
series: S1, S3, STIDD
ordre: 15
duree: 45
demo: false
statut: publie
objectifs:
  - Loi, espérance, variance, écart-type
  - Fonction de répartition
  - Épreuve de Bernoulli et loi binomiale
partie: Probabilités
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les variables aléatoires prolongent le calcul des probabilités : on passe de « compter les cas favorables » à « associer un nombre à chaque issue » (un gain, un nombre de succès…). Au BAC, on demande souvent la loi d'une variable aléatoire discrète, son espérance, sa variance et son écart-type, ainsi que l'étude d'une loi binomiale (épreuves répétées).
:::

## Variable aléatoire et loi de probabilité

:::definition Variable aléatoire
Une **variable aléatoire** $X$ est une fonction qui associe un nombre réel à chaque issue d'une expérience aléatoire.

Exemples : le nombre de fois où « pile » apparaît en 5 lancers d'une pièce ; le nombre d'élèves de moins de 18 ans dans un échantillon de 10 personnes ; le score obtenu en lançant un dé.
:::

:::definition Loi de probabilité
La **loi** d'une variable aléatoire discrète $X$ qui prend les valeurs $x_1 < x_2 < \dots < x_n$ est le tableau :

| $X$ | $x_1$ | $x_2$ | $\dots$ | $x_n$ |
| --- | --- | --- | --- | --- |
| $P$ | $p_1$ | $p_2$ | $\dots$ | $p_n$ |

avec $p_i = P(X = x_i)$, où $p_i \geq 0$ pour tout $i$ et $p_1 + p_2 + \dots + p_n = 1$.
:::

:::exemple Loi d'un dé équilibré
Soit $X$ le résultat d'un dé équilibré à six faces. Alors $X$ prend les valeurs $1, 2, 3, 4, 5, 6$ avec la même probabilité $\dfrac{1}{6}$ :

| $X$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| --- | --- | --- | --- | --- | --- | --- |
| $P$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ |

La somme des probabilités vaut bien $6 \times \dfrac{1}{6} = 1$.
:::

:::methode Construire la loi d'une variable aléatoire
1. Lister les issues de l'expérience et associer à chacune la valeur de $X$.
2. Calculer la probabilité de chaque valeur (arbre, table, formule du nombre de cas).
3. Vérifier que la somme des probabilités vaut $1$.
4. Ranger les valeurs dans un tableau de loi.
:::

:::erreur Erreur fréquente
Oublier de vérifier que la somme des probabilités vaut $1$. Si les $p_i$ ne somment pas à $1$, il y a une probabilité mal calculée ou une valeur de $X$ oubliée.
:::

## Espérance, variance et écart-type

:::formule Espérance
L'**espérance** (ou moyenne) de $X$ est le nombre

$$
\mathbb{E}(X) = x_1 p_1 + x_2 p_2 + \dots + x_n p_n = \sum_{i=1}^{n} x_i\, P(X = x_i).
$$

C'est la valeur « moyenne » que prend $X$ si l'expérience est répétée un très grand nombre de fois.
:::

:::formule Variance et écart-type
La **variance** de $X$ est

$$
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2,
$$

et l'**écart-type** $\sigma(X)$ est la racine carrée positive de la variance :

$$
\sigma(X) = \sqrt{\operatorname{Var}(X)}.
$$

La variance s'exprime dans l'unité carrée de $X$ ; l'écart-type dans l'unité de $X$, ce qui le rend interprétable directement.
:::

:::exemple Espérance et variance d'un dé
Pour un dé équilibré, $\mathbb{E}(X) = \dfrac{1+2+3+4+5+6}{6} = \dfrac{21}{6} = 3{,}5$.

On calcule $\mathbb{E}(X^2) = \dfrac{1+4+9+16+25+36}{6} = \dfrac{91}{6}$, donc

$$
\operatorname{Var}(X) = \frac{91}{6} - \left(\frac{21}{6}\right)^2 = \frac{91}{6} - \frac{441}{36} = \frac{546-441}{36} = \frac{35}{12} \approx 2{,}92.
$$

L'écart-type vaut $\sigma(X) = \sqrt{\dfrac{35}{12}} \approx 1{,}71$.
:::

:::remarque Propriétés utiles
- $\mathbb{E}(aX+b) = a\,\mathbb{E}(X)+b$ et $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$ : une translation ne modifie pas la variance, un facteur $a$ la multiplie par $a^2$.
- L'espérance d'une variable qui ne prend qu'une seule valeur $c$ est $c$ : $\mathbb{E}(c) = c$.
- On peut aussi calculer la variance par la définition : $\operatorname{Var}(X) = \sum_i p_i\,\big(x_i - \mathbb{E}(X)\big)^2$.
:::

:::remarque Jeu et espérance du gain
Si $X$ est le gain (algébrique) d'un joueur, $\mathbb{E}(X)$ est le gain moyen par partie sur un grand nombre de parties. Le jeu est **équitable** si $\mathbb{E}(X) = 0$, **favorable** au joueur si $\mathbb{E}(X) > 0$, **défavorable** si $\mathbb{E}(X) < 0$.

Exemple : on gagne $10$ F avec la probabilité $0{,}2$ et l'on perd $2$ F sinon ; $\mathbb{E}(X) = 10 \times 0{,}2 - 2 \times 0{,}8 = 0{,}4$ F : le jeu est favorable au joueur.
:::

:::piege Confondre variance et écart-type
$\operatorname{Var}(X)$ s'exprime dans l'unité de $X$ **au carré**. Si l'espérance d'une note est $10$ avec un écart-type de $2$, la variance vaut $4$ : c'est l'écart-type ($2$), et non la variance, qui mesure l'écart typique à la moyenne.
:::

## Fonction de répartition

:::definition Fonction de répartition
La **fonction de répartition** de $X$ est la fonction $F$ définie sur $\mathbb{R}$ par

$$
F(x) = P(X \leq x).
$$

Pour une variable discrète de loi $(p_i)$ aux valeurs $x_i$ croissantes, $F(x)$ est la somme des $p_i$ pour les $x_i \leq x$.
:::

:::formule Propriétés de $F$
- $F$ est **croissante** : $x \leq y \Longrightarrow F(x) \leq F(y)$ ;
- pour une variable discrète, $F$ est **en escalier** : elle est constante entre deux valeurs consécutives de $X$ et fait un saut de hauteur $P(X = x_i)$ en chaque valeur $x_i$, où elle prend la valeur du palier de droite : $F(x_i) = P(X \leq x_i)$ ;
- $\lim_{x \to -\infty} F(x) = 0$ et $\lim_{x \to +\infty} F(x) = 1$ ;
- $P(a < X \leq b) = F(b) - F(a)$.
:::

:::exemple Tracer $F$ pour $X \sim \mathcal{B}(3\,;\,0{,}5)$
On a $P(X=0)=\dfrac{1}{8}$, $P(X=1)=\dfrac{3}{8}$, $P(X=2)=\dfrac{3}{8}$, $P(X=3)=\dfrac{1}{8}$.

- $F(x) = 0$ pour $x < 0$ ;
- $F(x) = \dfrac{1}{8}$ pour $0 \leq x < 1$ ;
- $F(x) = \dfrac{4}{8} = \dfrac{1}{2}$ pour $1 \leq x < 2$ ;
- $F(x) = \dfrac{7}{8}$ pour $2 \leq x < 3$ ;
- $F(x) = 1$ pour $x \geq 3$.

La courbe de $F$ est un « escalier » dont les marches montent aux valeurs prises par $X$.
:::

:::erreur Attention aux inégalités strictes
$F(x) = P(X \leq x)$ contient l'inégalité **non stricte**. Donc $P(X < x) = F(x) - P(X=x)$, $P(X > x) = 1 - F(x)$ et $P(X \geq x) = 1 - P(X < x)$. Par exemple, $P(X \leq 2) = F(2)$, tandis que $P(X < 2) = F(2) - P(X = 2)$.
:::

## Épreuve de Bernoulli et loi binomiale

:::definition Épreuve de Bernoulli
Une **épreuve de Bernoulli** est une expérience qui n'a que **deux issues** : « succès » (de probabilité $p$, avec $0 < p < 1$) et « échec » (de probabilité $1-p$).

Exemples : le lancer d'une pièce (pile = succès), le tirage d'un objet conforme ou non conforme, la naissance d'un garçon ou d'une fille.

La variable $X$ qui vaut $1$ en cas de succès et $0$ en cas d'échec suit la **loi de Bernoulli** de paramètre $p$ : $\mathbb{E}(X) = p$ et $\operatorname{Var}(X) = p(1-p)$.

Un **schéma de Bernoulli** est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.
:::

:::definition Loi binomiale
Si $X$ compte le **nombre de succès** lors de $n$ épreuves de Bernoulli indépendantes de même probabilité $p$, on dit que $X$ suit la **loi binomiale** de paramètres $n$ et $p$, et on note

$$
X \sim \mathcal{B}(n\,;\,p).
$$
:::

:::formule Probabilités de la loi binomiale
Pour tout entier $k$ compris entre $0$ et $n$ :

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}.
$$

La somme des $P(X=k)$ pour $k = 0, \dots, n$ vaut $1$ (formule du binôme de Newton).
:::

:::formule Espérance et variance de $\mathcal{B}(n\,;\,p)$
$$
\mathbb{E}(X) = n\,p, \qquad \operatorname{Var}(X) = n\,p\,(1-p), \qquad \sigma(X) = \sqrt{n\,p\,(1-p)}.
$$
:::

:::methode Reconnaître une loi binomiale
1. L'expérience comporte $n$ **répétitions** (essais, tirages, questions).
2. Chaque répétition a exactement **deux issues** (succès/échec).
3. La probabilité $p$ du succès est **la même** à chaque répétition et les essais sont **indépendants**.
4. $X$ compte le **nombre** de succès : alors $X \sim \mathcal{B}(n\,;\,p)$.

Si l'une de ces conditions manque (par exemple des tirages sans remise dans une petite urne, qui modifient $p$ d'un tirage à l'autre), la binomiale ne s'applique pas.
:::

:::exemple Calcul de probabilités
Un étudiant répond au hasard à 5 questions de QCM à 4 propositions. Soit $X$ le nombre de bonnes réponses. Alors $X \sim \mathcal{B}\left(5\,;\,\dfrac{1}{4}\right)$.

$$
P(X = 2) = \binom{5}{2} \left(\frac{1}{4}\right)^2 \left(\frac{3}{4}\right)^3 = 10 \times \frac{1}{16} \times \frac{27}{64} = \frac{270}{1024} \approx 0{,}264.
$$

De plus $\mathbb{E}(X) = 5 \times \dfrac{1}{4} = 1{,}25$ bonne réponse attendue en moyenne, et $\operatorname{Var}(X) = 5 \times \dfrac{1}{4} \times \dfrac{3}{4} = \dfrac{15}{16} \approx 0{,}94$.
:::

:::methode Probabilités cumulées
« Au plus $k$ succès » : $P(X \leq k) = P(X = 0) + P(X = 1) + \dots + P(X = k)$.

« Au moins $k$ succès » : $P(X \geq k) = 1 - P(X \leq k - 1)$, souvent plus rapide quand $k$ est petit.

Exemple, pour $X \sim \mathcal{B}(3\,;\,0{,}5)$ : $P(X \geq 2) = 1 - P(X \leq 1) = 1 - \left(\dfrac{1}{8} + \dfrac{3}{8}\right) = \dfrac{1}{2}$.
:::

:::remarque Tirage avec remise ou effectif très grand
Un tirage **avec remise** (ou un sondage dans une population très nombreuse) produit des épreuves indépendantes de même probabilité : la binomiale s'applique. Sans remise dans un effectif **limité**, les tirages ne sont pas indépendants : on utilise alors l'hypothèse d'indépendance seulement si l'effectif est grand devant $n$.
:::

## Modèles type BAC

:::methode Les trois schémas à connaître
- **Objets conformes/non conformes** : si $X$ compte les objets défectueux parmi $n$ objets prélevés (avec remise ou dans un très grand stock), $X \sim \mathcal{B}(n\,;\,p)$ où $p$ est la proportion d'objets défectueux.
- **Questions indépendantes** (réponses au hasard, succès d'une expérience physique avec probabilité constante) : $X \sim \mathcal{B}(n\,;\,p)$.
- **Répétition jusqu'au premier succès** : la probabilité que le premier succès ait lieu à l'essai $k$ est $(1-p)^{k-1} p$ ($k - 1$ échecs puis un succès) ; ce n'est pas une loi binomiale.
:::

:::exemple Probabilité au moins un succès
Dans un tirage avec remise de 5 cartes d'un paquet de 52, probabilité d'obtenir **au moins** une carte rouge ? On fait le complémentaire avec $X \sim \mathcal{B}(5\,;\,0{,}5)$ :

$$
P(X \geq 1) = 1 - P(X = 0) = 1 - (0{,}5)^5 = 1 - 0{,}03125 = 0{,}96875.
$$

Toujours penser au complémentaire pour les formules « au moins ».
:::

## Ce qu'il faut retenir

- La **loi** d'une variable discrète : tableau $(x_i\,;\,p_i)$ avec $\sum p_i = 1$.
- $\mathbb{E}(X) = \sum x_i p_i$ ; $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$ ; $\sigma(X) = \sqrt{\operatorname{Var}(X)}$.
- $\mathbb{E}(aX+b) = a\mathbb{E}(X)+b$ et $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$.
- $F(x) = P(X \leq x)$ : croissante, de limites $0$ et $1$, et $P(a < X \leq b) = F(b)-F(a)$.
- Une épreuve de Bernoulli : deux issues ; un schéma de Bernoulli : $n$ répétitions identiques et indépendantes.
- Jeu équitable : espérance du gain nulle.
- $X \sim \mathcal{B}(n\,;\,p)$ : $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$, $\mathbb{E}(X) = np$, $\operatorname{Var}(X) = np(1-p)$.
- « Au moins un » : toujours calculer le complémentaire $1 - P(X = 0)$.
