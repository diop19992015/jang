---
titre: "Fonctions numériques : étude de fonctions"
accroche: Partie entière · Fonctions x², ax² + bx + c, x³ · Fonctions inverse, homographiques et racine carrée
series: S1, S2, S3, S4, S5, STIDD
ordre: 19
duree: 45
demo: false
statut: publie
objectifs:
  - Partie entière
  - Fonctions x², ax² + bx + c, x³
  - Fonctions inverse, homographiques et racine carrée
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L’étude des fonctions usuelles est le cœur des exercices de spécialité maths au BAC : on demande souvent de « dresser le tableau de variations et représenter la courbe ». Connaître par cœur les six familles du programme (entier, carré, cube, inverse, homographique, racine) permet de gagner du temps et de vérifier ses résultats.
:::

## Partie entière

:::definition Fonction partie entière
Pour tout réel $x$, $[x]$ est la plus grand entier inférieur ou égal à $x$ (la **partie entière** de $x$).

Exemples : $[2{,}7]=2$, $[-1{,}3]=-2$, $[5]=5$, $[-3]=-3$.
:::

:::formule Propriétés
- $[x]\leq x<[x]+1$ ;
- $f(x)=[x]$ est une fonction croissante, constante sur chaque intervalle $[n\,;n+1[$ ;
- sa courbe est un « escalier » (marches).
:::

:::exemple Étude
Sur $[0\,;3[$, la fonction vaut 0 sur $[0\,;1[$, 1 sur $[1\,;2[$, 2 sur $[2\,;3[$. Chaque marche est un segment fermé à gauche, ouvert à droite.
:::

:::erreur Attention
$[x]$ est toujours un **entier**, et $[x]\leq x$ (jamais $>$). Attention aux négatifs : $[-0{,}5]=-1$ et non 0.
:::

## Fonctions x² et ax² + bx + c

:::formule Fonction carré
$f(x)=x^2$ : définie sur $\mathbb{R}$, paire, décroissante sur $]-\infty\,;0[$ et croissante sur $]0\,;+\infty[$, minimum $0$ en $x=0$.
:::

:::formule Trinôme du second degré
Pour $f(x)=ax^2+bx+c$ avec $a\neq0$ :

- discriminant $\Delta=b^2-4ac$ ;
- sommet $S\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$ ;
- si $a>0$ : minimum en $S$ ; si $a<0$ : maximum en $S$ ;
- axe de symétrie : $x=-\dfrac{b}{2a}$.
:::

:::methode Étudier $f(x)=x^2-6x+5$
1. $a=1>0$ : parabole tournée vers le haut.
2. $\Delta=36-20=16$, sommet : $x_S=\dfrac{6}{2}=3$, $y_S=-\dfrac{16}{4}=-4$.
3. Décroissante sur $]-\infty\,;3[$, croissante sur $]3\,;+\infty[$, minimum $-4$.
4. Racines : $x=1$ et $x=5$ (croisements avec $(Ox)$).
:::

## Fonction cube

:::formule Propriétés de $f(x)=x^3$
- ensemble de définition : $\mathbb{R}$ ;
- impaire : $(-x)^3=-x^3$ (symétrie par rapport à l’origine) ;
- strictement croissante sur $\mathbb{R}$ ;
- passage à l’origine, avec un point d’inflexion « à plat » en $0$.
:::

:::exemple Comparaison
$x^3$ croit plus vite que $x$ quand $x$ est grand : $2^3=8$ alors que $2^2=4$. Et pour $x\in[0\,;1]$, $x^3\leq x^2$.
:::

## Fonction inverse

:::formule Étude de $f(x)=\dfrac{1}{x}$
- $D=\mathbb{R}^*$ (jamais $x=0$) ;
- impaire ;
- strictement **décroissante** sur $]0\,;+\infty[$ ET sur $]-\infty\,;0[$ (jamais sur $\mathbb{R}^*$ tout entier !) ;
- asymptotes : $(Oy)$ et $(Ox)$ ;
- n’annule jamais la fonction ($\dfrac{1}{x}\neq0$).
:::

:::piege Le piège classique
Dire que $1/x$ est décroissante « sur $\mathbb{R}^*$ » est **faux** : entre $x=-1$ (image $-1$) et $x=1$ (image $1$), la fonction augmente. On dit : décroissante sur chacun des intervalles $]-\infty\,;0[$ et $]0\,;+\infty[$ séparément.
:::

## Fonctions homographiques

:::formule Forme générale
$$
f(x)=\frac{ax+b}{cx+d} \qquad (c\neq0,\ ad-bc\neq0)
$$
:::

:::methode Étude d’une homographique
1. Ensemble de définition : $cx+d\neq0$, donc $x\neq-\dfrac{d}{c}$ (asymptote verticale).
2. Asymptote horizontale : $y=\dfrac{a}{c}$ (limite quand $x\to\pm\infty$).
3. Dérivée (ou tableau) : $f'(x)=\dfrac{ad-bc}{(cx+d)^2}$ a le signe de $ad-bc$ : la fonction est monotone sur chaque branche.
4. Point d’intersection avec $(Oy)$ : $f(0)=\dfrac{b}{d}$.
:::

:::exemple $f(x)=\dfrac{2x+1}{x-3}$
- $D=\mathbb{R}\setminus\{3\}$, asymptote verticale $x=3$ ;
- asymptote horizontale $y=2$ ;
- $f(0)=-\dfrac{1}{3}$ ;
- $ad-bc=2\times3-1\times1=5>0$ : décroissante sur chaque branche.
:::

## Racine carrée

:::formule Étude de $f(x)=\sqrt{x}$
- $D=[0\,;+\infty[$ ;
- ni paire ni impaire (le domaine n’est pas symétrique) ;
- strictement **croissante** sur $D$ ;
- asymptote ? aucune ; tangente verticale en l’origine ;
- $f(0)=0$, $f(4)=2$, $f(9)=3$.
:::

:::remarque Rappels de calcul
$\sqrt{a}\sqrt{b}=\sqrt{ab}$, $\sqrt{a^2}=|a|$ et $\sqrt{x}$ est croissante : $x_1<x_2\Rightarrow\sqrt{x_1}<\sqrt{x_2}$ (pour $x_i\geq0$).
:::

## Synthèse : les six courbes à connaître

| Fonction | $D$ | Symétrie | Variation | Éléments particuliers |
| --- | --- | --- | --- | --- |
| $[x]$ | $\mathbb{R}$ | — | croissante | escalier, constante sur $[n\,;n+1[$ |
| $x^2$ | $\mathbb{R}$ | paire | déc. puis croiss. | sommet $(0\,;0)$ |
| $ax^2+bx+c$ | $\mathbb{R}$ | axe $x=-b/2a$ | selon $a$ | sommet, $\Delta$ |
| $x^3$ | $\mathbb{R}$ | impaire | croissante | origine |
| $1/x$ | $\mathbb{R}^*$ | impaire | déc. sur chaque branche | asymptotes $x=0$, $y=0$ |
| $\sqrt{x}$ | $[0\,;+\infty[$ | — | croissante | origine |

## Vocabulaire du chapitre

- **Partie entière** : plus grand entier $\leq x$.
- **Sommet** : point extrême d’une parabole.
- **Asymptote** : droite approchée indéfiniment.
- **Homographique** : quotient de deux fonctions affines.
- **Monotone** : croissante ou décroissante sur un intervalle.

## Ce qu’il faut retenir

- $[x]$ est un entier ; attention aux négatifs ($[-0{,}5]=-1$).
- Parabole : sommet $\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$, variations selon le signe de $a$.
- $x^3$ : croissante sur $\mathbb{R}$, impaire.
- $1/x$ : décroissante sur $]-\infty\,;0[$ **et** sur $]0\,;+\infty[$, jamais sur $\mathbb{R}^*$.
- Homographique : asymptotes $x=-d/c$ et $y=a/c$.
- $\sqrt{x}$ : définie sur $[0\,;+\infty[$, strictement croissante.
