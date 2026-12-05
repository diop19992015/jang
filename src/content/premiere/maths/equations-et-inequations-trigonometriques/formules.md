## Équations fondamentales

:::formule Cosinus
$$
\cos x = \cos a \iff x = \pm a + 2k\pi, \quad k \in \mathbb{Z}
$$
:::

:::formule Sinus
$$
\sin x = \sin a \iff x = a + 2k\pi \ \text{ ou } \ x = \pi - a + 2k\pi, \quad k \in \mathbb{Z}
$$
:::

:::formule Tangente
$$
\tan x = \tan a \iff x = a + k\pi, \quad k \in \mathbb{Z}
$$

La tangente n’est pas définie en $\dfrac{\pi}{2} + k\pi$.
:::

:::remarque Périodes
Cosinus et sinus : période $2\pi$. Tangente : période $\pi$. Toute famille de solutions se généralise avec le bon entier $k$.
:::

## Valeurs remarquables

| $a$ | $\cos a$ | $\sin a$ | $\tan a$ |
| --- | --- | --- | --- |
| $0$ | $1$ | $0$ | $0$ |
| $\dfrac{\pi}{6}$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $\sqrt{3}$ |
| $\dfrac{\pi}{2}$ | $0$ | $1$ | non définie |
| $\pi$ | $-1$ | $0$ | $0$ |
| $\dfrac{3\pi}{2}$ | $0$ | $-1$ | non définie |
| $2\pi$ | $1$ | $0$ | $0$ |

:::formule Formules de réduction
$$
\cos(-x) = \cos x \qquad \sin(-x) = -\sin x
$$
$$
\cos(\pi - x) = -\cos x \qquad \sin(\pi - x) = \sin x
$$
$$
\cos(\pi + x) = -\cos x \qquad \sin(\pi + x) = -\sin x \qquad \tan(\pi + x) = \tan x
$$
:::

:::remarque Bornes
Pour tout $x \in \mathbb{R}$ : $-1 \leq \cos x \leq 1$ et $-1 \leq \sin x \leq 1$. Si $|\alpha| > 1$, les équations $\cos x = \alpha$ et $\sin x = \alpha$ n’ont **aucune solution**.
:::

## Inéquations trigonométriques

:::formule Méthode du cercle
Isoler $\cos x$, $\sin x$ ou $\tan x$ → repérer l’arc où l’inégalité est vraie sur une période → généraliser en ajoutant $2k\pi$ (ou $k\pi$) à chaque borne → intersecter avec l’intervalle imposé.
:::

:::formule Exemple : $\cos x \geq \dfrac{1}{2}$
Sur une période : $x \in \left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$, donc sur $\mathbb{R}$ :
$$
x \in \bigcup_{k \in \mathbb{Z}} \left[ -\frac{\pi}{3} + 2k\pi\,;\,\frac{\pi}{3} + 2k\pi \right]
$$
:::

:::remarque Bornes ouvertes ou fermées
Un $<$ (ou $>$) donne des bornes **ouvertes** ; un $\leq$ (ou $\geq$) les ferme. Le point de période $2\pi$ n’est pas ajouté si l’intervalle est de la forme $[0\,;\,2\pi[$.
:::

## Équations réductibles

:::formule Second degré en $\cos x$ ou $\sin x$
Exemple : $2\cos^2 x - 3\cos x + 1 = 0$ se factorise :
$$
(2\cos x - 1)(\cos x - 1) = 0 \iff \cos x = \frac{1}{2} \ \text{ou} \ \cos x = 1
$$

On résout ensuite chaque équation simple avec les formules fondamentales, en vérifiant $|\cos x| \leq 1$.
:::

:::remarque Équation composée
Pour $\cos\!\left(2x - \dfrac{\pi}{3}\right) = \dfrac{1}{2}$, on pose $X = 2x - \dfrac{\pi}{3}$, on résout $\cos X = \cos\dfrac{\pi}{3}$ puis on revient à $x$ en résolvant les deux équations linéaires.
:::

## À mémoriser absolument

- Les trois formules : $\pm a + 2k\pi$, $a + 2k\pi$ / $\pi - a + 2k\pi$, $a + k\pi$.
- Toujours écrire $k \in \mathbb{Z}$ et donner l’ensemble des solutions dans les accolades.
- Sur $[0\,;\,2\pi[$, tester $k = 0$ puis $k = 1$ (et $k = -1$ si besoin).
- $\sin x = \sin a$ admet **deux** familles ; $\cos x = \cos a$ s’écrit $\pm a + 2k\pi$.
- Pour la tangente, période $\pi$ et pas de solution en $\dfrac{\pi}{2} + k\pi$.
