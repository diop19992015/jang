---
titre: Formules trigonométriques
accroche: Formules d’addition · Duplication et linéarisation
series: S1, S3, STIDD
ordre: 24
duree: 45
demo: false
statut: publie
objectifs:
  - Formules d’addition
  - Duplication et linéarisation
partie: Trigonométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les formules trigonométriques sont l’**outil de calcul** de toute l’analyse : elles permettent de calculer $\sin(75°)$, de linéariser un produit $\sin x \cos x$, de résoudre une équation du type $2\sin x \cos x = \dfrac{\sqrt{3}}{2}$ et de prouver des identités. Au BAC S1 et S3, elles apparaissent presque toujours dans la **résolution d’équations trigonométriques** et dans les **démonstrations** : une identité mal connue fait perdre tout le exercice. Apprends-les par cœur, mais surtout **comprends d’où elles viennent**.

:::

## Les angles remarquables

:::formule Tableau des angles remarquables
| $\theta$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | indéfini |

:::

:::remarque Le tableau à connaître par cœur
Observe le **sens de croissance** : $\sin$ croît de $0$ à $1$ sur $[0\,;\,\pi/2]$ ; $\cos$ décroît de $1$ à $0$. En remontant le tableau de $\sin$ on lit $\cos$, et $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$. Inutile de réciter trois fois : **un seul tableau**.

:::

## Les formules d’addition

:::formule Formules d’addition (les 4 incontournables)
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

:::erreur Attention au signe de la formule de cosinus
Pour $\cos(\alpha + \beta)$, le signe est **opposé** à celui de l’angle : $+$ dans l’angle donne $-$ dans la formule. C’est l’erreur n°1 : $\cos(\alpha+\beta) = \cos\alpha\cos\beta \mathbf{-} \sin\alpha\sin\beta$.

:::

:::methode Calculer une valeur exacte avec les additions
1. Décomposer l’angle en une **somme ou une différence** d’angles remarquables.
2. Appliquer la formule.
3. Remplacer par les valeurs du tableau, puis simplifier (rationaliser si besoin).

Exemple : $\sin 75° = \sin(45° + 30°)$.
$$
= \sin 45°\cos 30° + \cos 45°\sin 30° = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4}.
$$
:::

:::exemple Autres valeurs utiles
- $\cos 15° = \cos(45° - 30°) = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.
- $\sin 15° = \sin(45° - 30°) = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.
- $\tan 75° = \dfrac{\sin 75°}{\cos 75°} = 2 + \sqrt{3}$.

:::

:::formule Tangente de la somme
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}
\qquad
\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}
$$

:::

:::remarque Cas particuliers à reconnaître
En $\beta = \alpha$ : $\sin(2\alpha)$… c’est la duplication. En $\beta = \pi$ : $\cos(\alpha + \pi) = -\cos\alpha$ et $\sin(\alpha + \pi) = -\sin\alpha$ (changement de demi-période). Ces formules raccourcissent beaucoup les démonstrations.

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

:::formule Les deux formules corollaires de $\cos(2\alpha)$
Remplaçant $\sin^2\alpha = 1 - \cos^2\alpha$ puis $\cos^2\alpha = 1 - \sin^2\alpha$ :

$$
\cos(2\alpha) = 2\cos^2\alpha - 1
\qquad
\cos(2\alpha) = 1 - 2\sin^2\alpha
$$

Celles-ci servent à **calculer $\sin^2$ et $\cos^2$** à partir d’un angle double.

:::

:::exemple Application : calculer $\sin 15° \cos 15°$
$$
\sin 15°\cos 15° = \frac{1}{2}\sin(2 \times 15°) = \frac{1}{2}\sin 30° = \frac{1}{2}\times\frac{1}{2} = \frac{1}{4}.
$$
Le produit devient un seul terme : c’est tout l’intérêt de la duplication.

:::

## La linéarisation : transformer un produit en somme

:::formule Formules de linéarisation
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

:::remarque Comment les retenir
Ce sont exactement les **formules d’addition** additionnées ou retranchées. Au lieu de les apprendre séparément, additionne $\sin(\alpha+\beta) + \sin(\alpha-\beta)$ : les termes $\cos\alpha\sin\beta$ se cancelent et tu obtiens $2\sin\alpha\cos\beta$. Tu ne peux plus te tromper.

:::

:::methode Linéariser un produit
1. Identifier $\alpha$ et $\beta$ (souvent $\alpha = x$, $\beta = 3x$, ou un produit en $2x$).
2. Appliquer la bonne formule de linéarisation.
3. Tu obtiens une **somme de fonctions** : variations, limites et équations deviennent faciles.

Exemple : $\sin 3x \cos x = \dfrac{1}{2}\big[\sin(4x) + \sin(2x)\big]$.

:::

:::exemple Prouver une identité
Montrer que $2\cos x \cos 2x = \cos 3x + \cos x$.
D’après la formule avec $\alpha = 2x$, $\beta = x$ :
$$
2\cos 2x\cos x = \cos(2x + x) + \cos(2x - x) = \cos 3x + \cos x. \qquad \blacksquare
$$
:::

## Descente d’ordre : écrire tout en $\sin x$ ou en $\cos x$

:::formule Les deux directions de descente d’ordre
- En $\cos^2$ : $\cos^2\alpha = \dfrac{1 + \cos(2\alpha)}{2}$
- En $\sin^2$ : $\sin^2\alpha = \dfrac{1 - \cos(2\alpha)}{2}$

Elles viennent des formules de duplication en les résolvant par rapport à $\cos^2\alpha$ et $\sin^2\alpha$.

:::

:::exemple Calculer $\sin^2(15°)$ sans calculer $\sin 15°$
$$
\sin^2 15° = \frac{1 - \cos 30°}{2} = \frac{1 - \frac{\sqrt{3}}{2}}{2} = \frac{2 - \sqrt{3}}{4}.
$$
Aucun calcul de $\sin 15°$ ni de racine carrée compliquée : la descente d’ordre suffit.

:::

## La formule d’Al-Kashi (cosinus dans un triangle)

:::formule Formule d’Al-Kashi
Dans un triangle $ABC$, de côtés $a$, $b$, $c$ opposés aux angles $A$, $B$, $C$ :

$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

:::

:::remarque Ce que dit la formule
- Si $A = 90°$, $\cos A = 0$ et on retombe sur **Pythagore** : c’est donc sa généralisation.
- $\cos A > 0$ (angle aigu) : $a^2 < b^2 + c^2$ ; $\cos A < 0$ (angle obtus) : $a^2 > b^2 + c^2$. Elle sert à **classer un triangle** et à calculer une distance dans le plan.

:::

## Résoudre une équation trigonométrique

:::methode La méthode en 5 étapes
1. **Ramener** tout en une seule fonction ($\sin$ ou $\cos$) si possible.
2. Isoler la fonction : $\sin x = a$.
3. Vérifier que $|a| \leq 1$ (sinon, aucune solution).
4. Trouver **une solution particulière** dans $[0\,;2\pi[$ avec les angles remarquables.
5. Écrire la **généralité** en ajoutant $2k\pi$ ($\sin$ et $\cos$) ou $k\pi$ ($\tan$).

:::

:::exemple Résoudre $\sin x = \dfrac{\sqrt{3}}{2}$
$|\sqrt{3}/2| \leq 1$ : ok. Dans $[0\,;2\pi[$, $\sin x = \dfrac{\sqrt{3}}{2}$ donne $x = \dfrac{\pi}{3}$ et $x = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$ (le sinus est positif dans le 1ᵉʳ et le 2ᵉ quadrant).
$$
\boxed{x = \frac{\pi}{3} + 2k\pi \quad \text{ou} \quad x = \frac{2\pi}{3} + 2k\pi, \quad k \in \mathbb{Z}}
$$
:::

:::piege Les pièges classiques
- **Oublier un quadrant** : $\sin x = a$ a **deux** solutions par période dans $[0\,;2\pi[$ (sauf $a = \pm 1$), alors que $\tan x = a$ n’en a qu’**une** par période $\pi$.
- **Écrire $x = \arcsin a + 2k\pi$ sans la seconde solution**.
- **Oublier la condition $|a| \leq 1$** pour $\sin$ et $\cos$.
- Résoudre $\sin x = \sin y$ en écrivant $x = y$ : c’est **faux**, il faut écrire $x = y + 2k\pi$ ou $x = \pi - y + 2k\pi$.

:::

## Ce qu’il faut retenir

- Le tableau des **angles remarquables** : $\sin$ et $\cos$ en $\pi/6$, $\pi/4$, $\pi/3$.
- **4 formules d’addition** : $\sin(\alpha\pm\beta)$ et $\cos(\alpha\pm\beta)$ ; pour $\cos$, le signe est **inversé**.
- **Duplication** : $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$ (et ses deux formes corollaires).
- **Linéarisation** : un produit se transforme en somme — déduites des additions.
- **Descente d’ordre** : $\cos^2\alpha = \dfrac{1+\cos 2\alpha}{2}$, $\sin^2\alpha = \dfrac{1-\cos 2\alpha}{2}$.
- **Al-Kashi** : $a^2 = b^2 + c^2 - 2bc\cos A$ (généralisation de Pythagore).
- **Équations** : une solution particulière + la périodicité ($2k\pi$ ou $k\pi$), et surtout **toutes les solutions**.
