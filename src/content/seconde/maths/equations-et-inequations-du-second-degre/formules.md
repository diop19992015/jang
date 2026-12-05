## Équations du second degré

:::formule Forme générale et discriminant
$$
ax^2+bx+c=0 \ (a\neq0), \qquad \Delta=b^2-4ac
$$
:::

| Signe de $\Delta$ | Solutions |
| --- | --- |
| $\Delta>0$ | $x_1=\dfrac{-b-\sqrt{\Delta}}{2a}$, $x_2=\dfrac{-b+\sqrt{\Delta}}{2a}$ |
| $\Delta=0$ | $x_0=-\dfrac{b}{2a}$ (racine double) |
| $\Delta<0$ | aucune solution réelle |

:::remarque Résolution par factorisation
Quand $\Delta$ est un carré parfait, on factorise directement :
$x^2-5x+6=(x-2)(x-3)$, donc $x=2$ ou $x=3$.
:::

## Somme et produit des racines

:::formule Relations de Viète
$$
x_1+x_2=-\frac{b}{a}, \qquad x_1\times x_2=\frac{c}{a}
$$
:::

:::formule Identités utiles
$$
x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2, \qquad \frac{1}{x_1}+\frac{1}{x_2}=\frac{x_1+x_2}{x_1x_2}
$$
:::

:::remarque Équation à racines données
Pour $x_1$ et $x_2$ :

$$
x^2-(x_1+x_2)x+x_1x_2=0
$$
:::

## Forme canonique

:::formule Complétion du carré
$$
ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}
$$
:::

| Élément | Coordonnées |
| --- | --- |
| Sommet $S$ | $\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$ |
| Axe de symétrie | $x=-\dfrac{b}{2a}$ |
| Point de croisement $y$ | $c$ (si $b$ et $c$ dans $ax^2+bx+c$) |

:::remarque Orientation
Si $a>0$, la parabole est tournée vers le haut (sommet = minimum). Si $a<0$, elle est tournée vers le bas (sommet = maximum).
:::

## Signe d’un trinôme

:::formule Cas $\Delta>0$
Pour $P(x)=a(x-x_1)(x-x_2)$ avec $x_1<x_2$ :

| $x$ | $x<x_1$ | $x=x_1$ | $x_1<x<x_2$ | $x=x_2$ | $x>x_2$ |
| --- | --- | --- | --- | --- | --- |
| $P(x)$, $a>0$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $P(x)$, $a<0$ | $-$ | $0$ | $+$ | $0$ | $-$ |
:::

:::formule Cas $\Delta\leq0$
- $\Delta=0$ : $P(x)=a(x-x_0)^2$, même signe que $a$ partout (nul en $x_0$).
- $\Delta<0$ : $P(x)$ a toujours le signe de $a$.
:::

## Résolution d’inéquations du second degré

:::formule Méthode
1. Mettre tout à gauche : $ax^2+bx+c>0$ (ou $<0$, $\geq0$, $\leq0$).
2. Calculer $\Delta$ et les racines.
3. Tableau de signes.
4. Lire la solution en intervalles.
:::

:::remarque Bornes
Pour $<$ ou $>$ strict : bornes **ouvertes**. Pour $\leq$ ou $\geq$ : bornes **fermées**. Si $\Delta<0$ et $a>0$, alors $P(x)>0$ pour tout $x$ (solution $\mathbb{R}$) et $P(x)<0$ n’a aucune solution.
:::
