## Les angles remarquables

:::formule Tableau à mémoriser absolument
| $\theta$ | $0$ | $\dfrac{\pi}{6}$ ($30°$) | $\dfrac{\pi}{4}$ ($45°$) | $\dfrac{\pi}{3}$ ($60°$) | $\dfrac{\pi}{2}$ ($90°$) |
| --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | indéfini |

:::

:::remarque Comment relire le tableau
$\sin$ **croît** de $0$ à $1$ sur $[0\,;\,\pi/2]$ ; $\cos$ **décroît** de $1$ à $0$. La valeur de $\cos$ est la valeur de $\sin$ « à l’envers » dans le tableau, et $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$. $\tan(\pi/2)$ est indéfini car $\cos(\pi/2) = 0$.

:::

## Les formules d’addition

:::formule Les quatre formules
$$
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta
$$
$$
\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta
$$
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta
$$
$$
\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta
$$
:::

:::formule Tangente
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}
\qquad
\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}
$$
:::

:::remarque Valeurs exactes à connaître
| Valeur | Résultat |
| --- | --- |
| $\sin 75°$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ |
| $\cos 15°$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ |
| $\sin 15°$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ |
| $\tan 75°$ | $2 + \sqrt{3}$ |
| $\sin 105°$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ (car $\sin 105° = \sin 75°$) |

:::

## Les formules de duplication

:::formule Duplication
$$
\sin(2\alpha) = 2\sin\alpha\cos\alpha
$$
$$
\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha
$$
$$
\tan(2\alpha) = \frac{2\tan\alpha}{1 - \tan^2\alpha}
$$
:::

:::formule Les deux corollaires de $\cos(2\alpha)$
$$
\cos(2\alpha) = 2\cos^2\alpha - 1
\qquad
\cos(2\alpha) = 1 - 2\sin^2\alpha
$$

Ce sont les formules qui permettent de **descendre d’ordre** : en les inversant, on obtient $\cos^2\alpha$ et $\sin^2\alpha$.

:::

:::formule Descente d’ordre
$$
\cos^2\alpha = \frac{1 + \cos(2\alpha)}{2}
\qquad
\sin^2\alpha = \frac{1 - \cos(2\alpha)}{2}
$$
:::

:::remarque Utilité
$\cos^2(3x)$ devient $\dfrac{1 + \cos 6x}{2}$ : une puissance disparaît, l’angle double apparaît. On peut alors étudier les variations, calculer des limites ou résoudre une équation.

:::

## La linéarisation

:::formule Les quatre formules de linéarisation
$$
2\sin\alpha\cos\beta = \sin(\alpha + \beta) + \sin(\alpha - \beta)
$$
$$
2\cos\alpha\sin\beta = \sin(\alpha + \beta) - \sin(\alpha - \beta)
$$
$$
2\cos\alpha\cos\beta = \cos(\alpha + \beta) + \cos(\alpha - \beta)
$$
$$
2\sin\alpha\sin\beta = \cos(\alpha - \beta) - \cos(\alpha + \beta)
$$
:::

:::remarque Astuce : elles viennent des additions
Additionne $\sin(\alpha+\beta) + \sin(\alpha-\beta)$ : les termes en $\cos\alpha\sin\beta$ se simplifient et il reste $2\sin\alpha\cos\beta$. Retranche-les pour obtenir $2\cos\alpha\sin\beta$. Même mécanisme pour $\cos$ : additionne pour le produit de cosinus, retranche pour le produit de sinus.

:::

:::formule Tableau récapitulatif du sens d’usage
| Formule | Sert à | Exemple |
| --- | --- | --- |
| Addition | calculer une valeur exacte | $\sin 75°$, $\cos 15°$ |
| Duplication | passer de $\alpha$ à $2\alpha$ | $2\sin x\cos x = \sin 2x$ |
| Linéarisation | **produit → somme** | $\sin 3x\cos x$ |
| Descente d’ordre | **puissance → angle simple** | $\sin^2 x$ |
| Al-Kashi | côté et angle d’un triangle | $a^2 = b^2 + c^2 - 2bc\cos A$ |

:::

## La formule d’Al-Kashi

:::formule Dans un triangle $ABC$
$$
a^2 = b^2 + c^2 - 2bc\cos A
$$
$$
b^2 = a^2 + c^2 - 2ac\cos B
$$
$$
c^2 = a^2 + b^2 - 2ab\cos C
$$
:::

:::remarque Cas particulier et usages
- $A = 90°$ : $\cos A = 0$ → **Pythagore** ($a^2 = b^2 + c^2$).
- Sert à calculer un **côté** ou un **angle**, à classer un triangle (acutangle, rectangle, obtusangle) et à calculer une **distance** entre deux points du plan.

:::

## Résoudre une équation trigonométrique

:::formule Solutions générales
| Équation | Condition | Solutions |
| --- | --- | --- |
| $\sin x = a$ | $\vert a\vert \leq 1$ | $x_0 + 2k\pi$ **et** $(\pi - x_0) + 2k\pi$ |
| $\cos x = a$ | $\vert a\vert \leq 1$ | $x_0 + 2k\pi$ **et** $(-x_0) + 2k\pi$ |
| $\tan x = a$ | $a \in \mathbb{R}$ | $x_0 + k\pi$ |

où $x_0$ est une solution particulière dans $[0\,;2\pi[$ et $k \in \mathbb{Z}$.

:::

:::remarque Méthode en 5 étapes
1. Ramener en une seule fonction.
2. Isoler : $\sin x = a$.
3. Vérifier $|a| \leq 1$ (sinon : **aucune solution**).
4. Trouver $x_0$ dans $[0\,;2\pi[$ (angles remarquables + quadrant).
5. Écrire **toutes** les solutions avec la périodicité.

:::

:::erreur Les erreurs qui coûtent des points
1. $\cos(\alpha + \beta)$ avec le **même signe** que dans l’angle : c’est l’inverse.
2. Oublier la **seconde famille** de solutions pour $\sin$ et $\cos$.
3. Donner $x = \arcsin a + 2k\pi$ comme unique solution.
4. Oublier $|a| \leq 1$ (sinon aucune solution).
5. Utiliser la période $\pi$ pour $\sin$ ou $\cos$ (c’est $2\pi$).
6. Confondre linéarisation (produit → somme) et duplication ($2\alpha$).
:::
