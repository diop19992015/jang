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

## L’essentiel du chapitre

:::formule Les angles remarquables
| $\theta$ | $0$ | $\pi/6$ | $\pi/4$ | $\pi/3$ | $\pi/2$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $1/2$ | $\sqrt{2}/2$ | $\sqrt{3}/2$ | $1$ |
| $\cos\theta$ | $1$ | $\sqrt{3}/2$ | $\sqrt{2}/2$ | $1/2$ | $0$ |
| $\tan\theta$ | $0$ | $\sqrt{3}/3$ | $1$ | $\sqrt{3}$ | indéfini |

:::

:::formule Les 4 formules d’addition
$$
\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta
$$
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta
$$
$$
\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta
$$

**Dans $\cos(\alpha \pm \beta)$, le signe du milieu est l’opposé de celui entre $\alpha$ et $\beta$.**

:::

:::formule Duplication
$$
\sin 2\alpha = 2\sin\alpha\cos\alpha
$$
$$
\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha
$$
$$
\tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha}
$$

:::

:::formule Linéarisation (produit → somme)
$$
2\sin\alpha\cos\beta = \sin(\alpha+\beta) + \sin(\alpha-\beta)
$$
$$
2\cos\alpha\cos\beta = \cos(\alpha+\beta) + \cos(\alpha-\beta)
$$
$$
2\sin\alpha\sin\beta = \cos(\alpha-\beta) - \cos(\alpha+\beta)
$$

:::

:::formule Descente d’ordre et Al-Kashi
$$
\cos^2\alpha = \frac{1 + \cos 2\alpha}{2}
\qquad
\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}
$$
Al-Kashi (généralisation de Pythagore) :
$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

:::

## Méthode express

1. **Calculer une valeur exacte** : décomposer l’angle ($75° = 45° + 30°$) → formule d’addition → tableau des remarquables.
2. **Linéariser** : repérer $\alpha$ et $\beta$ → formule de produit en somme → simplifier.
3. **Descente d’ordre** : $\sin^2$ ou $\cos^2$ s’écrit avec $\cos 2\alpha$.
4. **Résoudre $\sin x = a$** : vérifier $|a| \leq 1$ → une solution dans $[0\,;2\pi[$ → ajouter $2k\pi$ **et** la solution miroir $\pi - x$.
5. **Résoudre $\tan x = a$** : une solution par période $\pi$ → $x_0 + k\pi$.
6. **Démontrer une identité** : transformer le plus compliqué vers le plus simple (développer, factoriser, linéariser).

:::erreur Les erreurs qui coûtent des points
1. Inverser le signe de $\cos(\alpha+\beta)$ : c’est **moins**.
2. Oublier une **seconde solution** pour $\sin x = a$ ou $\cos x = a$.
3. Écrire $x = \arcsin a + 2k\pi$ comme **seule** solution.
4. Oublier la condition $|a| \leq 1$.
5. Calculer $\sin 75°$ « de tête » au lieu d’appliquer la formule.
6. Confondre période de $\tan$ ($\pi$) et période de $\sin$, $\cos$ ($2\pi$).
:::

## Vocabulaire

- **Angle remarquable** : $0$, $\pi/6$, $\pi/4$, $\pi/3$, $\pi/2$ (et leurs multiples).
- **Formule d’addition** : exprimer $\sin(\alpha+\beta)$, $\cos(\alpha-\beta)$… en fonction de $\sin\alpha$, $\cos\alpha$…
- **Duplication** : formule donnant $\sin 2\alpha$, $\cos 2\alpha$ à partir de $\alpha$.
- **Linéarisation** : transformer un **produit** en **somme**.
- **Descente d’ordre** : réduire $\sin^2\alpha$ ou $\cos^2\alpha$ à un angle simple $2\alpha$.
- **Formule d’Al-Kashi** : relation entre les trois côtés et l’un des angles d’un triangle.
- **Solutions générales** : ensemble de toutes les solutions, obtenu en ajoutant $2k\pi$ ou $k\pi$ ($k \in \mathbb{Z}$).
- **Identité trigonométrique** : égalité vraie pour toutes les valeurs admissibles de la variable.
