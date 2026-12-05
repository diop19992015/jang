## Définition

:::formule Primitive
$$
F \text{ primitive de } f \text{ sur } I \iff \forall x \in I, \ F'(x) = f(x)
$$
:::

:::formule Ensemble des primitives
$$
\int f(x)\, dx = F(x) + C, \quad C \in \mathbb{R}
$$

Si $F_1' = F_2' = f$ alors $F_1 - F_2$ est constante : $F_1 = F_2 + C$.
:::

## Tableau des primitives

:::formule Cas $x^n$ et usuelles
Pour $n \in \mathbb{N}$, $a \neq 0$, $x > 0$ sauf mention :

| $f(x)$ | $F(x)$ | Commentaire |
| --- | --- | --- |
| $c$ (constante) | $cx + C$ | |
| $x^n$ | $\dfrac{x^{n+1}}{n+1} + C$ | $n \neq -1$ |
| $\dfrac{1}{x}$ | $\ln x + C$ | cas $n = -1$ |
| $\sqrt{x}$ | $\dfrac{2}{3}x\sqrt{x} + C$ | $= \dfrac{2}{3}x^{3/2}$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x} + C$ | $x^{-1/2}$ |
| $\dfrac{1}{x^2}$ | $-\dfrac{1}{x} + C$ | $x^{-2}$ |
:::

:::formule Exponentielle et trigonométrie
| $f(x)$ | $F(x)$ |
| --- | --- |
| $e^x$ | $e^x + C$ |
| $e^{ax}$ | $\dfrac{e^{ax}}{a} + C$ |
| $a^x$ ($a > 0,\ a \neq 1$) | $\dfrac{a^x}{\ln a} + C$ |
| $\sin x$ | $-\cos x + C$ |
| $\cos x$ | $\sin x + C$ |
| $\sin(ax)$ | $-\dfrac{\cos ax}{a} + C$ |
| $\cos(ax)$ | $\dfrac{\sin ax}{a} + C$ |
:::

:::remarque Règles de calcul
- $\displaystyle\int (f + g) = \int f + \int g$ ;
- $\displaystyle\int \lambda f = \lambda \int f$ ($\lambda$ constante) ;
- on traite **chaque terme séparément**.
:::

## Méthodes

:::formule Méthode générale
1. Décomposer $f$ en somme de termes du tableau ;
2. écrire la primitive de chaque terme ;
3. ajouter **$+ C$** ;
4. **vérifier en dérivant**.
:::

:::formule Condition initiale
$$
F'(x) = f(x), \ F(a) = b \ \Rightarrow \ F(x) = \int f(x)\,dx + C \text{ avec } C = b - F_0(a)
$$

où $F_0$ est une primitive particulière choisie.
:::

:::exemple Exemple complet
$F'(x) = 3x^2 + \dfrac{1}{x} - 2$ ($x > 0$) :
$$
F(x) = x^3 + \ln x - 2x + C
$$
Condition $F(1) = 5$ : $1 + 0 - 2 + C = 5 \Rightarrow C = 6$, donc $F(x) = x^3 + \ln x - 2x + 6$.
:::

:::piege Pièges fréquents
- Oublier $+ C$ quand on demande « **toutes** les primitives » ;
- $\displaystyle\int \frac{1}{x} dx = \ln|x| + C$ (pas $\dfrac{x^0}{0}$) ;
- Oublier $\dfrac{1}{a}$ devant $\sin(ax)$ ou $e^{ax}$ ;
- Vérifier toujours : $(F' = f)$ avant de rendre la copie.
:::
