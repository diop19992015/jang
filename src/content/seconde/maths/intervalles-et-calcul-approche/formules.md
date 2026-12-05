## Intervalles

:::formule Tableau de notation
| Notation | Inéquation | Extrémités |
| --- | --- | --- |
| $[a\,;b]$ | $a\leq x\leq b$ | incluses |
| $]a\,;b[$ | $a<x<b$ | exclues |
| $[a\,;b[$ | $a\leq x<b$ | $a$ incluse |
| $]a\,;b]$ | $a<x\leq b$ | $b$ incluse |
| $[a\,;+\infty[$ | $x\geq a$ | infinie |
| $]-\infty\,;b[$ | $x<b$ | infinie |
:::

:::formule Centre et rayon
$$
c=\frac{a+b}{2}, \qquad r=\frac{b-a}{2}
$$

$[a\,;b]=[c-r\,;c+r]$ et $x\in I \iff |x-c|\leq r$.
:::

| Intervalle | Centre | Rayon |
| --- | --- | --- |
| $[3\,;11]$ | $7$ | $4$ |
| $[-2\,;6]$ | $2$ | $4$ |
| $]0\,;1[$ | $0{,}5$ | $0{,}5$ |

:::remarque
Pour $\mathbb{R}$, $]-\infty\,;+\infty[$, aucun centre ni rayon.
:::

## Encadrements

:::formule Propriétés
- $0\leq a<b \Rightarrow \sqrt{a}<\sqrt{b}$ (croissance).
- Si $a\leq x\leq b$ et $k>0$, alors $ka\leq kx\leq kb$.
- Si $a\leq x\leq b$ et $k<0$, le sens s’inverse : $kb\leq kx\leq ka$.
:::

:::formule Encadrement d’un radical
1. Trouver $a$ et $b$ carrés parfaits avec $a<x<b$.
2. Écrire $\sqrt{a}<\sqrt{x}<\sqrt{b}$.
3. Affiner au besoin avec des décimaux : $4{,}4^2=19{,}36$, $4{,}5^2=20{,}25$.
:::

:::remarque Exemples
- $3<\sqrt{11}<4$ (car $9<11<16$)
- $2{,}2<\sqrt{5}<2{,}3$ (car $4{,}84<5<5{,}29$)
- $12<\sqrt{150}<13$ (car $144<150<169$)
:::

## Valeurs approchées

:::formule Arrondis
| Méthode | Principe | Exemple : 4,68 à la décimale |
| --- | --- | --- |
| Plus proche | valeur la plus voisine | $4{,}7$ |
| Supérieur | première valeur au-dessus | $4{,}7$ |
| Inférieur (troncature) | on coupe | $4{,}6$ |
:::

:::formule Erreur
Pour un arrondi à l’unité près, l’erreur maximale vaut $0{,}5$. À la décimale près : $0{,}05$. En général : **la moitié de l’unité de la dernière place conservée**.
:::

:::remarque Chiffres significatifs
$0{,}00452$ : trois chiffres significatifs (4, 5, 2). $1230$ : trois ou quatre selon le contexte — préciser toujours l’unité.
:::

## Dichotomie

:::formule Principe
$f$ continue sur $[a\,;b]$ avec $f(a)\times f(b)<0$ : il existe au moins une solution de $f(x)=0$ dans $[a\,;b]$.

| Étape | Calcul | Choix |
| --- | --- | --- |
| 1 | $m_1=\dfrac{a+b}{2}$ | $f(a)f(m_1)<0 \Rightarrow [a\,;m_1]$ sinon $[m_1\,;b]$ |
| 2 | $m_2=\dfrac{a+b}{2}$ du nouvel intervalle | idem |
| $n$ | — | longueur $=\dfrac{b-a}{2^n}$ |
:::

:::remarque Précision
Après $n$ itérations, l’intervalle a une longueur $\dfrac{b-a}{2^n}$ : pour un encadrement à $0{,}01$ près avec un intervalle de longueur 1, il faut $2^n\geq100$, soit $n=7$ itérations.
:::
