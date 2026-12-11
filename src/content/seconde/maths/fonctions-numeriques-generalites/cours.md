---
titre: "Fonctions numériques : généralités"
accroche: Ensemble de définition et sens de variation · Parité et symétries · Résolution graphique
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 45
demo: false
statut: publie
objectifs:
  - Ensemble de définition et sens de variation
  - Parité et symétries
  - Résolution graphique
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L’étude d’une fonction est le fil rouge des exercices de spécialité maths : ensemble de définition, variations, symétries et résolution graphique y figurent presque chaque année. Ces notions structurantes permettent de gagner des points méthodiques et de comprendre les courbes de toutes les fonctions étudiées ensuite (x², 1/x, racine carrée…).
:::

## Notion de fonction

:::definition Fonction
Une fonction $f$ d’un ensemble $D$ dans $\mathbb{R}$ associe à chaque réel $x$ de $D$ une unique image $f(x)$. $D$ est l’**ensemble de définition** de $f$.

On étudie la courbe $y=f(x)$ dans un repère orthonormé : l’ensemble des points $(x\,;f(x))$ avec $x\in D$.
:::

:::exemple Fonction de coût
Le coût $C(x)=500+200x$ d’une livraison pour $x$ kilomètres est défini pour $x\geq0$ (on ne livre pas une distance négative) : $D=[0\,;+\infty[$.
:::

:::erreur Attention
Deux fonctions distinctes peuvent avoir la même formule mais des ensembles de définition différents. Toujours préciser $D$ avant toute étude : $f(x)=\sqrt{x}$ n’est pas définie pour $x<0$, alors que $g(x)=x^2$ est définie partout.
:::

## Ensemble de définition

:::methode Déterminer l’ensemble de définition
1. Repérer les opérations interdites : division par zéro, racine carrée d’un négatif, logarithme (hors programme).
2. Écrire les conditions correspondantes sous forme d’inéquations.
3. Résoudre et donner $D$ sous forme d’union d’intervalles.

Exemples :
- $f(x)=\dfrac{1}{x-3}$ : $x-3\neq0$, donc $D=\mathbb{R}\setminus\{3\}$ ;
- $g(x)=\sqrt{2x+6}$ : $2x+6\geq0$, donc $x\geq-3$, soit $D=[-3\,;+\infty[$ ;
- $h(x)=\dfrac{1}{\sqrt{x}}$ : $x>0$ (le zéro au dénominateur est interdit), donc $D=]0\,;+\infty[$.
:::

## Sens de variation

:::definition Sens de variation
La fonction $f$ est **croissante** sur un intervalle $I$ si $x_1<x_2 \Rightarrow f(x_1)\leq f(x_2)$ ; elle est **décroissante** si $x_1<x_2 \Rightarrow f(x_1)\geq f(x_2)$.

Elle est **strictement** croissante (ou décroissante) si les inégalités sont strictes.
:::

:::methode Étudier les variations d’une fonction affine
Pour $f(x)=ax+b$ :
- $a>0$ : $f$ est strictement croissante sur $\mathbb{R}$ ;
- $a<0$ : $f$ est strictement décroissante sur $\mathbb{R}$ ;
- $a=0$ : $f$ est constante.

La variation est donc entièrement déterminée par le signe de $a$.
:::

:::exemple Variations lues sur une courbe
Si la courbe monte de gauche à droite sur un intervalle, la fonction y est croissante. Entre $x=0$ et $x=4$, si $f(0)=1$ et $f(4)=9$, la fonction augmente de 8 unités sur cet intervalle.
:::

:::remarque Tableau de variations
On le lit de gauche à droite : $x$ croissant, $f(x)$ représenté par une flèche montante ou descendante. Le tableau résume l’étude complète en une ligne.
:::

## Parité et symétries

:::definition Fonction paire et impaire
- $f$ est **paire** si $f(-x)=f(x)$ pour tout $x\in D$ (avec $D$ symétrique) : sa courbe est symétrique par rapport à l’axe des ordonnées.
- $f$ est **impaire** si $f(-x)=-f(x)$ : sa courbe est symétrique par rapport à l’origine.
:::

:::exemple Parité
- $f(x)=x^2$ est paire : $(-x)^2=x^2$. Sa courbe (parabole) est symétrique par rapport à $(Oy)$.
- $g(x)=x^3$ est impaire : $(-x)^3=-x^3$.
- $h(x)=x^2+1$ est paire, $k(x)=x^3+x$ est impaire.
:::

:::formule Symétries d’une courbe
| Transformation de la courbe | Condition |
| --- | --- |
| Symétrie par rapport à $(Oy)$ | $f$ paire : $f(-x)=f(x)$ |
| Symétrie par rapport à l’origine | $f$ impaire : $f(-x)=-f(x)$ |
| Symétrie par rapport à $(Ox)$ | $f$ telle que $f(x)=0$ ou… (fonction non fonction) |
:::

:::erreur Attention
Pour tester la parité, il faut **développer** $f(-x)$ et comparer à $f(x)$ et $-f(x)$. Exemple : $f(x)=x^2+x$ donne $f(-x)=x^2-x$, qui n’est ni $f(x)$ ni $-f(x)$ : la fonction n’est ni paire ni impaire.
:::

## Résolution graphique

:::methode Résoudre $f(x)=k$ graphiquement
1. Tracer l’horizontale $y=k$.
2. Lire l’abscisse du (ou des) point(s) d’intersection avec la courbe : ce sont les solutions.
3. Si la courbe ne coupe pas l’horizontale, l’équation n’a pas de solution dans $D$.
:::

:::methode Résoudre $f(x)>k$ graphiquement
Prendre les abscisses pour lesquelles la courbe est **au-dessus** de l’horizontale $y=k$ ; pour $f(x)<k$, celles où elle est **en dessous**.
:::

:::exemple Résolution graphique
La courbe $y=f(x)$ coupe l’horizontale $y=6$ en $x=2$ et $x=5$. Alors $f(x)=6$ a pour solution $\{2\,;5\}$, et $f(x)>6$ se lit là où la courbe est au-dessus de $y=6$ (par exemple $]2\,;5[$ si la courbe est une parabole tournée vers le bas entre ces points).
:::

:::remarque Deux courbes
Résoudre $f(x)=g(x)$ graphiquement revient à lire les abscisses des intersections des deux courbes : ce sont les solutions de l’équation.
:::

## Vocabulaire du chapitre

- **Fonction** : association donnant une unique image.
- **Ensemble de définition** : valeurs admissibles de $x$.
- **Image** : valeur $f(x)$.
- **Antécédent** : valeur de $x$ telle que $f(x)=k$.
- **Croissante / décroissante** : sens de variation.
- **Fonction paire / impaire** : type de symétrie de la courbe.

## Ce qu’il faut retenir

- Toujours commencer par l’ensemble de définition (zéro au dénominateur, racine $\geq0$).
- Fonction affine : signe de $a$ donne le sens de variation.
- Paire : $f(-x)=f(x)$, symétrie par rapport à $(Oy)$ ; impaire : $f(-x)=-f(x)$, symétrie par rapport à l’origine.
- Résoudre $f(x)=k$ graphiquement : lire les abscisses des intersections avec $y=k$.
- $f(x)>k$ : la courbe est **au-dessus** de l’horizontale.
