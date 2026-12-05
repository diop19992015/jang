## Partie entière

:::formule Propriétés de $[x]$
$$
[x]=\max\{n\in\mathbb{Z}\,;\,n\leq x\}, \qquad [x]\leq x<[x]+1
$$

| $x$ | $-2{,}3$ | $-0{,}5$ | $0$ | $1{,}99$ | $7$ |
| --- | --- | --- | --- | --- | --- |
| $[x]$ | $-3$ | $-1$ | $0$ | $1$ | $7$ |
:::

:::remarque Courbe
Un « escalier » : chaque marche vaut $n$ sur $[n\,;n+1[$, fermée à gauche et ouverte à droite. Fonction croissante sur $\mathbb{R}$.
:::

## Paraboles

:::formule Éléments de $f(x)=ax^2+bx+c$
$$
\Delta=b^2-4ac, \qquad x_S=-\frac{b}{2a}, \qquad y_S=-\frac{\Delta}{4a}
$$
:::

| Élément | Formule / règle |
| --- | --- |
| Orientation | $a>0$ : vers le haut ; $a<0$ : vers le bas |
| Axe de symétrie | $x=-\dfrac{b}{2a}$ |
| Racines | $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$ si $\Delta\geq0$ |
| Intersection $(Oy)$ | $f(0)=c$ |

:::remarque Cas particuliers
- $f(x)=x^2$ : sommet $(0\,;0)$, paire.
- $f(x)=x^2+k$ : sommet $(0\,;k)$ (translation verticale).
- $f(x)=(x-a)^2$ : sommet $(a\,;0)$, racine double en $a$.
:::

## Fonction cube

:::formule Propriétés de $x^3$
- $D=\mathbb{R}$, impaire, strictement croissante sur $\mathbb{R}$.
- $x^3>0 \iff x>0$ ; $x^3=0 \iff x=0$.
:::

:::remarque Comparaisons
Sur $[0\,;+\infty[$ : $x^3\geq x^2 \iff x\geq1$. Sur $]-\infty\,;0[$ : $x^3\leq x^2$ toujours.
:::

## Fonction inverse

:::formule Étude de $\dfrac{1}{x}$
| Élément | Valeur |
| --- | --- |
| Ensemble de définition | $\mathbb{R}^*$ |
| Symétrie | impaire |
| Variation | décroissante sur $]-\infty\,;0[$ **et** sur $]0\,;+\infty[$ |
| Asymptotes | $x=0$ (verticale), $y=0$ (horizontale) |
| Zéro | aucun : $\dfrac{1}{x}\neq0$ |
:::

:::remarque Formes dérivées
- $\dfrac{k}{x}$ ($k>0$) : même étude, décroissante sur chaque branche.
- $-\dfrac{1}{x}$ : croissante sur chaque branche.
:::

## Fonctions homographiques

:::formule Forme et éléments clés
$$
f(x)=\frac{ax+b}{cx+d}, \qquad c\neq0,\ ad-bc\neq0
$$

| Élément | Formule |
| --- | --- |
| Asymptote verticale | $x=-\dfrac{d}{c}$ |
| Asymptote horizontale | $y=\dfrac{a}{c}$ |
| Intersection $(Oy)$ | $f(0)=\dfrac{b}{d}$ (si $d\neq0$) |
| Variation | monotone sur chaque branche : signe de $ad-bc$ |
:::

:::remarque Étude pas à pas
1. $D$ : exclusion de $-d/c$.
2. Asymptotes.
3. $ad-bc$ : si $>0$, décroissante sur chaque branche ; si $<0$, croissante.
4. Point sur l’axe des ordonnées, puis tracé.
:::

## Racine carrée

:::formule Étude de $\sqrt{x}$
| Élément | Valeur |
| --- | --- |
| Ensemble de définition | $[0\,;+\infty[$ |
| Symétrie | ni paire ni impaire |
| Variation | strictement croissante |
| Valeurs | $\sqrt{0}=0$, $\sqrt{1}=1$, $\sqrt{4}=2$, $\sqrt{9}=3$ |
| Asymptote | aucune (tangente verticale en $0$) |
:::

:::remarque Propriétés utiles
$\sqrt{a}\sqrt{b}=\sqrt{ab}$ ($a,b\geq0$), $\sqrt{a^2}=|a|$, et $\sqrt{\cdot}$ croissante : $0\leq a<b\Rightarrow\sqrt{a}<\sqrt{b}$.
:::

## Tableau récapitulatif

| Fonction | $D$ | Parité | Variation | Points clés |
| --- | --- | --- | --- | --- |
| $[x]$ | $\mathbb{R}$ | — | croissante | escalier |
| $x^2$ | $\mathbb{R}$ | paire | déc. sur $]-\infty\,;0[$, croiss. sur $]0\,;+\infty[$ | sommet $(0\,;0)$ |
| $ax^2+bx+c$ | $\mathbb{R}$ | — | selon $a$ | sommet $S$ |
| $x^3$ | $\mathbb{R}$ | impaire | croissante | origine |
| $1/x$ | $\mathbb{R}^*$ | impaire | déc. sur chaque branche | asymptotes |
| $\sqrt{x}$ | $[0\,;+\infty[$ | — | croissante | origine |
