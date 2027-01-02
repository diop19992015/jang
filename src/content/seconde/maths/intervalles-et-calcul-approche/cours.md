---
titre: Intervalles et calcul approché
accroche: Intervalles, centre et rayon · Encadrements et valeurs approchées
series: S1, S2, S3, S4, S5, STIDD
ordre: 17
duree: 45
demo: false
statut: publie
objectifs:
  - Intervalles, centre et rayon
  - Encadrements et valeurs approchées
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le calcul approché est la « boîte à outils » des exercices numériques du BAC : résoudre une équation par dichotomie, encadrer une racine carrée, justifier une valeur lue dans un tableau. Ces quelques points sont faciles à gagner à condition de soigner les encadrements et d’écrire des inégalités complètes.
:::

## Intervalles

:::definition Intervalles
Un intervalle est un ensemble de réels compris entre deux bornes :

| Notation | Ensemble | Bornes |
| --- | --- | --- |
| $[a\,;b]$ | $a\leq x\leq b$ | fermées |
| $]a\,;b[$ | $a<x<b$ | ouvertes |
| $[a\,;b[$ | $a\leq x<b$ | fermée / ouverte |
| $[a\,;+\infty[$ | $x\geq a$ | infinie |
| $]-\infty\,;b[$ | $x<b$ | infinie |
:::

:::formule Centre et rayon d’un intervalle
Pour $I=[a\,;b]$ :

$$
\text{centre}=\frac{a+b}{2}, \qquad \text{rayon}=\frac{b-a}{2}
$$

L’intervalle s’écrit alors $I=[c-r\,;c+r]$, c’est-à-dire l’ensemble des $x$ tels que $|x-c|\leq r$.
:::

:::exemple Centre et rayon
$I=[3\,;11]$ : centre $\dfrac{3+11}{2}=7$, rayon $\dfrac{11-3}{2}=4$.

Donc $I=\{x\,;\,|x-7|\leq4\}$.
:::

:::remarque Vérification
Le centre est le point médian et le rayon est la moitié de la longueur de l’intervalle. On retrouve : $a=c-r=7-4=3$ et $b=c+r=7+4=11$. ✔
:::

:::erreur Attention
Pour $]-\infty\,;+\infty[$, il n’y a ni centre ni rayon (c’est $\mathbb{R}$). De plus, on ne peut pas écrire de centre pour un intervalle de type $[a\,;+\infty[$.
:::

## Encadrements

:::definition Encadrement
Dire que $x$ est **encadré** entre $a$ et $b$ signifie :

$$
a\leq x\leq b \quad \text{ou strictement} \quad a<x<b
$$

L’erreur possible est au plus $b-a$ (l’étendue de l’intervalle).
:::

:::methode Encadrer une valeur
1. Trouver deux nombres simples $a$ et $b$ entre lesquels se trouve la valeur.
2. Vérifier par calcul que $a^2\leq x\leq b^2$ (ou l’équivalent).
3. Prendre les racines carrées en conservant l’ordre (fonction croissante).
4. Écrire l’encadrement complet avec les inégalités.
:::

:::exemple Encadrer $\sqrt{20}$
$16<20<25$, donc $\sqrt{16}<\sqrt{20}<\sqrt{25}$, soit :

$$
4<\sqrt{20}<5.
$$

Affinons : $4{,}4^2=19{,}36$ et $4{,}5^2=20{,}25$, donc $4{,}4<\sqrt{20}<4{,}5$.
:::

:::remarque Propriété de la racine
Si $0\leq a<b$ alors $\sqrt{a}<\sqrt{b}$ : la racine carrée est une fonction croissante, donc elle **conserve les inégalités** (utile pour tout encadrement).
:::

## Valeurs approchées

:::definition Valeur approchée
Une valeur approchée à $n$ chiffres significatifs ou à l’unité près est un nombre qui s’en rapproche, accompagné d’une **erreur** au plus égale à la moitié de l’unité de la dernière place retenue.
:::

:::formule Arrondis
- **Arrondi au supérieur** : prendre la première valeur entière ou décimale supérieure.
- **Arrondi au inférieur** (troncature) : garder les chiffres jusqu’à la place demandée.
- **Arrondi au plus proche** : choisir la valeur la plus proche (cas d’égalité : chiffre pair).
:::

:::exemple Arrondis de 4,68
- à l’unité près : 5 (plus proche) ;
- à la décimale près : 4,7 ;
- arrondi supérieur à la décimale : 4,7 ; inférieur : 4,6 ;
- à 2 chiffres significatifs : 4,7.
:::

:::methode Calcul approché avec des inégalités
1. Encadrer chaque donnée (au plus favorable et au moins favorable).
2. Propager les inégalités par les opérations (attention aux signes).
3. Donner la valeur approchée avec le mot « environ » et l’unité.
:::

:::exemple Calcul approché
$\sqrt{2}+\sqrt{5}$ avec $1{,}41<\sqrt2<1{,}42$ et $2{,}23<\sqrt5<2{,}24$ :

$$
3{,}64<\sqrt2+\sqrt5<3{,}66,
$$

donc $\sqrt2+\sqrt5\approx3{,}65$.
:::

:::piege Division par un intervalle
Encadrer un quotient $x/y$ avec $y>0$ : diviser le plus petit par le plus grand pour le bas, le plus grand par le plus petit pour le haut. Si $y$ peut être négatif, traiter les signes séparément — c’est la source d’erreurs la plus fréquente.
:::

## Dichotomie : résoudre par encadrement

:::methode Méthode de dichotomie
Pour résoudre $f(x)=0$ avec $f$ continue et de signe changeant sur $[a\,;b]$ :
1. Calculer $f(a)$ et $f(b)$ : signes opposés.
2. Calculer $m=\dfrac{a+b}{2}$ et $f(m)$.
3. Si $f(a)$ et $f(m)$ ont des signes opposés, la solution est dans $[a\,;m]$, sinon dans $[m\,;b]$.
4. Recommencer jusqu’au nombre d’itérations demandé (ou jusqu’à la précision voulue).
:::

:::exemple Dichotomie
$f(x)=x^2-2$ avec $f(1)=-1$ et $f(2)=2$ : la solution est dans $[1\,;2]$. $m=1{,}5$, $f(1{,}5)=0{,}25>0$ : la solution est dans $[1\,;1{,}5]$. Puis $m=1{,}25$, $f(1{,}25)=-0{,}4375<0$ : solution dans $[1{,}25\,;1{,}5]$.
:::

:::erreur Attention
La dichotomie n’a de sens que si les valeurs de $f$ aux bornes ont des signes **opposés**. Et chaque itération divise l’intervalle par 2 : pour gagner un chiffre, il faut environ 3 à 4 itérations.
:::

## Vocabulaire du chapitre

- **Intervalle** : ensemble de réels entre deux bornes.
- **Centre** : moyenne des bornes.
- **Rayon** : moitié de l’étendue de l’intervalle.
- **Encadrement** : inégalités $a\leq x\leq b$.
- **Valeur approchée** : valeur avec erreur maîtrisée.
- **Dichotomie** : résolution par découpage successif.

## Ce qu’il faut retenir

- $[a\,;b]$ : centre $\dfrac{a+b}{2}$, rayon $\dfrac{b-a}{2}$, soit $|x-c|\leq r$.
- Encadrer : chercher deux carrés parfaits voisins, puis prendre les racines.
- La racine carrée conserve les inégalités (fonction croissante).
- Arrondir : plus proche, supérieur ou inférieur — préciser lequel.
- Dichotomie : signes opposés aux bornes, puis moitié successif.
