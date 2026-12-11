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

## L’essentiel du chapitre

:::formule Centre et rayon
Pour $I=[a\,;b]$ :

$$
c=\frac{a+b}{2}, \qquad r=\frac{b-a}{2}, \qquad I=[c-r\,;c+r]=\{x\,;\,|x-c|\leq r\}
$$
:::

:::formule Encadrement par la racine
$0\leq a<b \Rightarrow \sqrt{a}<\sqrt{b}$.

$16<20<25 \Rightarrow 4<\sqrt{20}<5$.
:::

:::formule Erreur d’approché
Si $a\leq x\leq b$, l’erreur maximale sur une valeur approchée est $b-a$ (ou $(b-a)/2$ si on prend le milieu).
:::

:::formule Dichotomie
$f$ continue, $f(a)$ et $f(b)$ de signes opposés $\Rightarrow$ au moins une solution dans $[a\,;b]$. On divise successivement l’intervalle par 2.
:::

## Méthode express

1. Donner la notation exacte de l’intervalle (crochets/parenthèses).
2. Centre $=(a+b)/2$ ; rayon $=(b-a)/2$.
3. Encadrer : trouver deux carrés (ou cubes) parfaits voisins.
4. Prendre les racines en gardant l’ordre.
5. Arrondir en précisant la méthode (plus proche / supérieur / inférieur).
6. Dichotomie : vérifier les signes aux bornes, calculer le milieu, réduire, conclure.

:::erreur Les erreurs qui coûtent des points
1. Mélanger crochets et parenthèses (bornes incluses ou non).
2. Oublier la racine dans un encadrement de type $x^2<20<25$.
3. Donner une valeur approchée sans erreur ni unité.
4. Faire une dichotomie sans vérifier le changement de signe.
5. Prendre le rayon comme la longueur entière de l’intervalle (c’est la moitié).
:::

## Vocabulaire

- **Intervalle** : ensemble $[a\,;b]$, $]a\,;b[$…
- **Centre / rayon** : position médiane et demi-longueur.
- **Encadrement** : valeurs inférieure et supérieure.
- **Significatif** : chiffre utile d’une valeur approchée.
- **Dichotomie** : méthode de recherche par découpage.
