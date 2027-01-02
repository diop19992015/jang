## Degrés

:::formule Règles de degré
$$
\deg(P+Q)\leq\max(\deg P,\deg Q), \qquad \deg(P\times Q)=\deg P+\deg Q, \qquad \deg(aP)=\deg P \ (a\neq0)
$$
:::

:::remarque Tableau d’exemple
| Polynôme | Degré | Coefficient directeur |
| --- | --- | --- |
| $3x^2-2x+5$ | $2$ | $3$ |
| $-4x^3+x$ | $3$ | $-4$ |
| $7$ | $0$ | $7$ |
| $x^2+x^{10}$ | $10$ | $1$ |
:::

## Zéros et factorisation

:::formule Critère du facteur
$$
P(a)=0 \iff (x-a) \text{ divise } P
$$

Si $P(x)=(x-a)Q(x)$, alors $a$ est une **racine** de $P$.
:::

:::formule Factorisation d’un trinôme
Pour $ax^2+bx+c$ avec $\Delta=b^2-4ac\geq0$ :

$$
ax^2+bx+c=a(x-x_1)(x-x_2), \qquad x_{1{,}2}=\frac{-b\pm\sqrt{\Delta}}{2a}
$$
:::

:::remarque Racine double
Si $\Delta=0$, $x_1=x_2$ et $ax^2+bx+c=a(x-x_1)^2$.
:::

## Division euclidienne

:::formule Formule de la division
$$
P=D\times Q+R, \qquad \deg R<\deg D
$$
:::

:::formule Théorème du reste
Le reste de la division de $P$ par $(x-a)$ vaut :

$$
R=P(a)
$$

$P$ est divisible par $(x-a)$ si et seulement si $P(a)=0$.
:::

:::remarque Exemple numéroté
$P(x)=x^2+3x+1$ divisé par $x-1$ : $Q(x)=x+4$, $R=P(1)=1+3+1=5$, donc :

$$
x^2+3x+1=(x-1)(x+4)+5
$$
:::

## Fractions rationnelles

:::formule Simplification en trois étapes
1. Factoriser $P$ et $Q$.
2. Annuler les facteurs communs.
3. Réécrire avec l’ensemble de définition (zéros de $Q$ exclus).
:::

:::methode Division euclidienne de fractions
Si $\deg P\geq\deg Q$ :

$$
\frac{P(x)}{Q(x)}=Q_{\text{euclid}}(x)+\frac{R(x)}{Q(x)}
$$

Exemple : $\dfrac{x^2+1}{x-1}=x+1+\dfrac{2}{x-1}$, d’où asymptote oblique $y=x+1$.
:::

:::erreur À ne jamais faire
- $\dfrac{x^2+4}{x+4}$ : **aucune simplification** (pas de facteur commun).
- $\dfrac{x+2}{(x+2)^2}=\dfrac{1}{x+2}$ pour $x\neq-2$ : correct, mais $x=-2$ reste exclu.
- $\dfrac{3x}{x}=3$ seulement pour $x\neq0$.
:::
