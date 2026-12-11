---
titre: Notion de fonction
accroche: Image et antécédent · Ensemble de définition · Parité
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 3
duree: 45
demo: false
objectifs:
  - Image et antécédent
  - Ensemble de définition
  - Parité
---

:::remarque À quoi ça sert au BAC ?
Toute l’analyse du BAC repose sur le vocabulaire de la fonction : ensemble de définition, image, antécédent, parité. Une question de type « donner $f(-2)$ », « résoudre $f(x) = 5$ » ou « dire si $f$ est pair, impair ou ni l’un ni l’autre » tombe presque chaque année, souvent en début de sujet. Maîtriser ces notions permet de gagner des points rapides et d’aborder l’étude de fonction avec les bons réflexes.
:::

## Qu’est-ce qu’une fonction ?

:::definition Fonction numérique
Soient deux ensembles $E$ et $F$. Une **fonction** $f$ de $E$ dans $F$ associe à **chaque** élément $x$ de $E$ **un unique** élément $f(x)$ de $F$.

$E$ est l’**ensemble de définition** (ou d’arrivée, on écrit $f : E \to F$) et $F$ est l’**ensemble d’arrivée** (ou de codéfinition).
:::

:::erreur Deux critères à ne pas oublier
1. Tout élément de $E$ doit être utilisé (pas d’« exception ») : $f$ doit être définie **partout** sur $E$.
2. À un $x$ ne correspond qu’**un seul** $f(x)$ : si $f(2) = 3$ et $f(2) = 5$, ce n’est pas une fonction.
:::

:::exemple Fonction et non-fonction
- $f(x) = x^2$ avec $f : \mathbb{R} \to \mathbb{R}$ : c’est une fonction (chaque réel a un unique carré).
- « $x$ tel que $x^2 = 4$ » avec $f : \mathbb{R} \to \mathbb{R}$ : ce n’est **pas** une fonction, car $2$ et $-2$ auraient chacun deux images (on doit préciser une branche).
:::

:::remarque Vocabulaire à connaître
- $f(x)$ se lit « $f$ de $x$ » : c’est l’**image** de $x$ par $f$.
- $x$ est un **antécédent** de $f(x)$ : $f(x) = b \iff x \in f^{-1}(\{b\})$.
- Le graphe de $f$ est l’ensemble des points $M(x\,;\,f(x))$ du plan.
:::

## Image directe et antécédent

:::formule Image directe
Pour $A \subset E$, l’**image directe** de $A$ est
$$
f(A) = \{ f(x) \ ; \ x \in A \}.
$$

En particulier, l’ensemble des images est $f(E)$.
:::

:::formule Image réciproque
Pour $B \subset F$, l’**image réciproque** de $B$ est
$$
f^{-1}(B) = \{ x \in E \ ; \ f(x) \in B \}.
$$

Attention : $f^{-1}$ ici désigne une opération sur les ensembles, pas une fonction réciproque (qui n’existe pas toujours).
:::

:::methode Résoudre $f(x) = b$
1. Poser l’équation $f(x) = b$.
2. L’ensemble des solutions est $f^{-1}(\{b\})$ : un, zéro ou plusieurs antécédents.
3. Chaque valeur trouvée doit appartenir à l’ensemble de définition.
:::

:::exemple Image et antécédents
$f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = x^2 - 1$.

- $f(2) = 4 - 1 = 3$ : l’image de $2$ est $3$.
- Résoudre $f(x) = 3$ : $x^2 - 1 = 3$ donc $x^2 = 4$, d’où $x = -2$ ou $x = 2$. Les antécédents de $3$ sont $-2$ et $2$.
- $f^{-1}(\{5\})$ : $x^2 - 1 = 5$ donc $x^2 = 6$ et $x = \pm\sqrt{6}$.
- $f(\mathbb{R}) = [-1\,;\,+\infty[$ car le minimum de $x^2$ vaut $0$.
:::

## Ensemble de définition

:::formule Ensemble de définition sur $\mathbb{R}$
L’ensemble de définition est l’ensemble des réels pour lesquels l’expression a un sens. Il faut exclure :

| Type d’expression | Condition | Exclusion |
| --- | --- | --- |
| $\dfrac{1}{u}$ | $u \neq 0$ | zéros du dénominateur |
| $\sqrt{u}$ | $u \geq 0$ | $x$ tels que $u(x) < 0$ |
| $\ln u$ | $u > 0$ | $x$ tels que $u(x) \leq 0$ |
| $u^v$ (exposant réel) | $u > 0$ | $x$ tels que $u(x) \leq 0$ |
:::

:::exemple Déterminer un ensemble de définition
$f(x) = \dfrac{1}{\sqrt{x - 2}}$. Il faut $x - 2 > 0$ (strict, car la racine est au dénominateur), donc
$$
D_f = \ ]2\,;\,+\infty[.
$$

$g(x) = \ln(3 - x)$ : il faut $3 - x > 0$, soit $x < 3$, donc $D_g = \ ]-\infty\,;\,3[$.
:::

:::erreur Piège du dénominateur nul
Pour $\dfrac{x}{x-1}$, on exclut $x = 1$ même si le numérateur s’annule aussi (ex : $\dfrac{x-1}{x-1}$ vaut $1$ sauf en $1$, où elle n’est pas définie). L’ensemble de définition se lit **avant** toute simplification.
:::

## Parité d’une fonction

:::definition Fonction pair et impair
Soit $f$ définie sur un ensemble $E$ **symétrique** par rapport à $0$ (c’est-à-dire $x \in E \Rightarrow -x \in E$).

- $f$ est **paire** si $f(-x) = f(x)$ pour tout $x \in E$ : son graphe est **symétrique par rapport à l’axe des ordonnées**.
- $f$ est **impaire** si $f(-x) = -f(x)$ pour tout $x \in E$ : son graphe est **symétrique par rapport à l’origine**.
:::

:::methode Tester la parité en 3 étapes
1. Vérifier que $E$ est symétrique ($x \in E \Rightarrow -x \in E$). Si ce n’est pas le cas, la fonction **n’est ni pair ni impair**.
2. Calculer $f(-x)$.
3. Comparer à $f(x)$ et $-f(x)$ : égalité avec l’un → pair/impair ; avec aucun des deux → **ni pair ni impair**.
:::

:::exemple Exemples de parité
- $f(x) = x^2$ sur $\mathbb{R}$ : $f(-x) = (-x)^2 = x^2 = f(x)$ → **paire**.
- $g(x) = x^3$ sur $\mathbb{R}$ : $g(-x) = -x^3 = -g(x)$ → **impaire**.
- $h(x) = x^2 + x$ : $h(-x) = x^2 - x$, qui n’est ni $h(x)$ ni $-h(x)$ → **ni pair ni impair**.
- $k(x) = \dfrac{1}{x-1}$ sur $\mathbb{R} \setminus \{1\}$ : l’ensemble n’est pas symétrique ($1$ manque mais $-1$ est dedans) → **ni pair ni impair** sans même calculer.
:::

:::piege Le test rapide qui sauve
Avant tout calcul, regarde le **domaine** : si $E$ n’est pas symétrique, la fonction n’est ni pair ni impair. C’est la réponse attendue dans la plupart des questions pièges du BAC (fonctions avec $\sqrt{x}$ ou $\ln x$).
:::

:::remarque Combinaisons de parités
Sur des ensembles symétriques : somme de deux fonctions paires → paire ; somme d’une paire et d’une impaire → ni l’une ni l’autre en général ; produit de deux impaires → paire.
:::

## Lecture de graphe

:::methode Ce qu’un graphe permet de dire
- $f(a) = b$ : lire l’ordonnée du point d’abscisse $a$.
- $f(x) = k$ : compter les points d’intersection de la courbe avec l’horizontale $y = k$ (nombre d’antécédents).
- $f(x) > k$ : lire les intervalles où la courbe est **au-dessus** de $y = k$.
- Parité : vérifier visuellement la symétrie par rapport à l’axe ou à l’origine.
:::

:::exemple Lire une inéquation
Si la courbe croise l’horizontale $y = 2$ en $x = -1$ et $x = 3$, et que la courbe est au-dessus de $2$ entre ces deux abscisses, alors $f(x) \geq 2 \iff x \in [-1\,;\,3]$.
:::

## Ce qu’il faut retenir

- Une fonction associe à **chaque** élément du domaine **un unique** antécédent image.
- $f(A)$ est l’ensemble des images, $f^{-1}(B)$ l’ensemble des antécédents des éléments de $B$.
- L’ensemble de définition se déduit des conditions : dénominateur $\neq 0$, racine $\geq 0$ (ou $> 0$ au dénominateur), logarithme $> 0$.
- Résoudre $f(x) = b$, c’est trouver $f^{-1}(\{b\})$ : un, plusieurs ou aucun antécédent.
- Parité : tester $f(-x)$ **après** avoir vérifié la symétrie du domaine ; sinon, « ni pair ni impair ».
- Le graphe donne visuellement images, antécédents, inéquations et symétries.
