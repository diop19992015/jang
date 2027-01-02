---
titre: Variables aléatoires et loi binomiale
accroche: Loi, espérance, variance, écart-type · Fonction de répartition · Loi binomiale
series: S2, S4, S5
ordre: 42
duree: 45
demo: false
statut: publie
objectifs:
  - Loi, espérance, variance, écart-type
  - Fonction de répartition
  - Loi binomiale
partie: Organisation de données
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
La loi d'une variable aléatoire, son espérance, sa variance et les calculs avec la loi binomiale reviennent souvent au BAC. Les situations se ressemblent (tirages, essais répétés, « au moins un ») : une fois la méthode acquise, les questions se résolvent en quelques lignes.
:::

## Variable aléatoire et loi

:::definition Variable aléatoire
Une **variable aléatoire** $X$ est une fonction qui attribue un nombre réel à chaque issue d'une expérience aléatoire.

Exemples : le nombre de défauts dans un lot de $10$ pièces ; le nombre d'élèves ayant répondu juste à une question ; le gain d'un jeu.
:::

:::definition Loi de probabilité
La **loi** de $X$ (variable à valeurs discrètes $x_1 < \dots < x_n$) est le tableau des valeurs avec leurs probabilités :

| $X$ | $x_1$ | $\dots$ | $x_n$ |
| --- | --- | --- | --- |
| $P$ | $p_1$ | $\dots$ | $p_n$ |

Les probabilités vérifient $p_i \geq 0$ et $p_1 + \dots + p_n = 1$.
:::

:::exemple Loi d'un nombre de défauts
Une usine produit des ampoules dont $10\,\%$ sont défectueuses. Soit $X$ le nombre de défauts (parmi 0, 1, 2) dans un lot de $2$ ampoules tirées avec remise dans une très grande production :

$$
P(X=0) = 0{,}9^2 = 0{,}81, \quad P(X=1) = 2 \times 0{,}1 \times 0{,}9 = 0{,}18, \quad P(X=2) = 0{,}1^2 = 0{,}01.
$$

Somme : $0{,}81 + 0{,}18 + 0{,}01 = 1$ ✓.
:::

:::methode Construire une loi en 4 étapes
1. Lister les issues et associer à chacune la valeur de $X$.
2. Calculer chaque probabilité (arbre, table ou formule du nombre de cas).
3. Vérifier que les probabilités somment à $1$.
4. Ranger le tout dans un tableau de loi.
:::

:::erreur Erreur fréquente
Oublier un couple $(x_i\,;\,p_i)$ ou mal additionner : si la somme n'est pas $1$, la loi est fausse — et toutes les questions suivantes le seront aussi.
:::

## Espérance, variance et écart-type

:::formule Espérance
$$
\mathbb{E}(X) = \sum_{i=1}^{n} x_i\, p_i
$$

C'est la **valeur moyenne** de $X$ sur un très grand nombre de répétitions de l'expérience.
:::

:::formule Variance et écart-type
$$
\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2, \qquad \sigma(X) = \sqrt{\operatorname{Var}(X)}
$$

La variance mesure la dispersion **carrée** ; l'écart-type a l'unité de $X$ et se compare directement à $\mathbb{E}(X)$.
:::

:::formule Propriétés
$$
\mathbb{E}(aX + b) = a\,\mathbb{E}(X) + b, \qquad \operatorname{Var}(aX + b) = a^2\,\operatorname{Var}(X)
$$

En particulier $\operatorname{Var}(X) \geq 0$ et $\operatorname{Var}(X) = 0 \iff X$ est constante.
:::

:::exemple Calcul complet
On tire une boule dans une urne contenant $3$ boules rouges et $7$ bleues ; $X$ vaut $1$ si la boule est rouge et $2$ si elle est bleue. Ainsi $P(X = 1) = 0{,}3$ et $P(X = 2) = 0{,}7$.

- $\mathbb{E}(X) = 1 \times 0{,}3 + 2 \times 0{,}7 = 1{,}7$ ;
- $\mathbb{E}(X^2) = 1^2 \times 0{,}3 + 2^2 \times 0{,}7 = 0{,}3 + 2{,}8 = 3{,}1$ ;
- $\operatorname{Var}(X) = 3{,}1 - 1{,}7^2 = 3{,}1 - 2{,}89 = 0{,}21$ et $\sigma(X) = \sqrt{0{,}21} \approx 0{,}46$.

L'écart-type est petit devant $1{,}7$ : les valeurs de $X$ sont peu dispersées autour de la moyenne.
:::

:::remarque Espérance d'un gain, jeu équitable
Dans un jeu où l'on gagne $100$ F avec probabilité $0{,}2$ et perd $10$ F sinon, le gain $X$ a pour espérance $\mathbb{E}(X) = 100 \times 0{,}2 - 10 \times 0{,}8 = +12$ F : en jouant très souvent, le gain moyen par partie est de $12$ F.

Un jeu est **équitable** si l'espérance du gain est nulle, **favorable** au joueur si elle est positive, **défavorable** si elle est négative. Ici, le jeu est favorable au joueur.
:::

## Fonction de répartition

:::formule Définition et propriétés
$$
F(x) = P(X \leq x)
$$

- $F$ est **croissante** sur $\mathbb{R}$ ;
- $\lim_{x\to-\infty} F(x) = 0$ et $\lim_{x\to+\infty} F(x) = 1$ ;
- $P(a < X \leq b) = F(b) - F(a)$ ;
- pour une variable discrète, $F$ est **en escalier** : constante entre deux valeurs consécutives, elle fait en chaque valeur $x_i$ un saut de hauteur $P(X = x_i)$ et y prend la valeur du palier de droite, $F(x_i) = P(X \leq x_i)$.
:::

:::exemple Construire $F$ à partir d'une loi
Pour $X \sim \mathcal{B}(2\,;\,0{,}5)$ : $P(X = 0) = 0{,}25$, $P(X = 1) = 0{,}5$, $P(X = 2) = 0{,}25$.

- $F(x) = 0$ si $x < 0$ ;
- $F(x) = 0{,}25$ si $0 \leq x < 1$ ;
- $F(x) = 0{,}75$ si $1 \leq x < 2$ ;
- $F(x) = 1$ si $x \geq 2$.

La courbe de $F$ est un escalier croissant de marches $0{,}25$, $0{,}5$, $0{,}25$. Par exemple $P(X \leq 1) = F(1) = 0{,}75$ et $P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}25 = 0{,}75$ : ici les deux valeurs coïncident parce que $P(X = 0) = P(X = 2)$, ce n'est pas une règle.
:::

:::erreur Attention aux inégalités
$F(x)$ contient l'inégalité **non stricte** : $P(X < x) = F(x) - P(X = x)$, $P(X > x) = 1 - F(x)$ et $P(X \geq x) = 1 - P(X < x)$. Avant d'écrire, redessiner l'escalier de $F$ évite de se tromper de palier.
:::

## Loi binomiale

:::definition Épreuve de Bernoulli
Une **épreuve de Bernoulli** n'a que deux issues : « succès » de probabilité $p$ ($0 < p < 1$) et « échec » de probabilité $1-p$. La variable qui vaut $1$ en cas de succès et $0$ sinon suit la **loi de Bernoulli** : son espérance est $p$ et sa variance $p(1-p)$.

Un **schéma de Bernoulli** est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.
:::

:::formule Loi binomiale
Si $X$ compte le nombre de succès en $n$ épreuves de Bernoulli indépendantes de même probabilité $p$, alors

$$
X \sim \mathcal{B}(n\,;\,p), \qquad P(X = k) = \binom{n}{k}\,p^k\,(1-p)^{n-k} \quad (0 \leq k \leq n),
$$

$$
\mathbb{E}(X) = n\,p, \qquad \operatorname{Var}(X) = n\,p\,(1-p), \qquad \sigma(X) = \sqrt{n\,p\,(1-p)}.
$$
:::

:::methode Reconnaître une loi binomiale
Poser les quatre questions :

1. Combien de **répétitions** ? ($n$)
2. Deux issues seulement ? (succès / échec)
3. Probabilité $p$ **constante** à chaque répétition ?
4. Répétitions **indépendantes** ?

Si les quatre réponses sont oui et que $X$ **compte** les succès, alors $X \sim \mathcal{B}(n\,;\,p)$. Sinon, la formule ne s'applique pas.
:::

:::exemple Calculs avec $\mathcal{B}(5\,;\,0{,}3)$
Un élève a $30\,\%$ de réussite à chaque question indépendante d'un test de $5$ questions. Soit $X$ le nombre de bonnes réponses : $X \sim \mathcal{B}(5\,;\,0{,}3)$.

$$
P(X = 2) = \binom{5}{2}(0{,}3)^2(0{,}7)^3 = 10 \times 0{,}09 \times 0{,}343 = 0{,}3087.
$$

$\mathbb{E}(X) = 5 \times 0{,}3 = 1{,}5$ bonnes réponses attendues, $\operatorname{Var}(X) = 5 \times 0{,}3 \times 0{,}7 = 1{,}05$, $\sigma(X) \approx 1{,}02$.
:::

:::methode Les deux grands modèles
- **Tirage avec remise** (ou population très nombreuse) : indépendance assurée → $\mathcal{B}(n\,;\,p)$.
- **Tirage sans remise** dans un effectif **limité** : pas d'indépendance → $\mathcal{B}(n\,;\,p)$ n'est qu'une approximation, acceptable si $n$ est petit devant l'effectif ; sinon, on calcule avec un arbre ou un dénombrement.
:::

:::formule « Au moins un » — le complémentaire
$$
P(X \geq 1) = 1 - P(X = 0) = 1 - (1-p)^n
$$

Exemple : probabilité qu'au moins un élève sur $10$ connaisse la réponse, si chacun a $10\,\%$ de chance de la connaître :

$$
P(X \geq 1) = 1 - (0{,}9)^{10} = 1 - 0{,}3487 \approx 0{,}651.
$$
:::

:::piege « Au moins » ne se décompose jamais terme à terme
Calculer $P(X \geq 1) = P(X = 1)$ est **faux** : il faudrait sommer $P(X = 1) + P(X = 2) + \dots + P(X = n)$. Le complémentaire $1 - P(X = 0)$ évite cette somme.
:::

:::methode Probabilités cumulées
- « Au plus $k$ » : $P(X \leq k) = P(X = 0) + \dots + P(X = k)$.
- « Au moins $k$ » : $P(X \geq k) = 1 - P(X \leq k - 1)$, ou la somme directe $P(X = k) + \dots + P(X = n)$ si elle a moins de termes.
:::

## Ce qu'il faut retenir

- Loi : tableau $(x_i\,;\,p_i)$, somme des $p_i$ égale à $1$.
- $\mathbb{E}(X) = \sum x_i p_i$ ; $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2 \geq 0$ ; $\sigma = \sqrt{\operatorname{Var}}$.
- $\mathbb{E}(aX+b) = a\mathbb{E}(X)+b$ ; $\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)$.
- $F(x) = P(X \leq x)$ : escalier croissant de $0$ à $1$, lecture au bord droit.
- $\mathcal{B}(n\,;\,p)$ : deux issues, $p$ constant, indépendance ; $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$.
- Jeu équitable : espérance du gain nulle.
- $\mathbb{E}(X) = np$ et $\operatorname{Var}(X) = np(1-p)$ pour la binomiale.
- « Au moins un » → $1 - (1-p)^n$ ; vérifier toujours que les probabilités calculées somment à $1$.
