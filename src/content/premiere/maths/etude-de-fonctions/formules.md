## Les trois asymptotes

:::formule Asymptote verticale
$$
x = a \text{ asymptote verticale} \iff \lim_{x \to a^-} f(x) = \pm\infty \ \text{ou} \ \lim_{x \to a^+} f(x) = \pm\infty
$$
:::

:::formule Asymptote horizontale
$$
y = L \text{ asymptote horizontale} \iff \lim_{x \to +\infty} f(x) = L \ \text{ou} \ \lim_{x \to -\infty} f(x) = L
$$
:::

:::formule Asymptote oblique
$$
y = \alpha x + \beta \text{ asymptote oblique} \iff \lim_{x \to \pm\infty} \big[f(x) - (\alpha x + \beta)\big] = 0
$$

Chez une fonction rationnelle : division euclidienne $p = \alpha q + r$, alors $f(x) = \alpha x + \beta + \dfrac{r(x)}{q(x)}$ et l’asymptote est $y = \alpha x + \beta$.
:::

:::remarque Trou ou asymptote
Racine simple de $q$ sans annulation de $p$ → **asymptote verticale**. Racine annulée aussi par $p$ → **trou** : la courbe est réduite, elle ne s’approche pas de $\pm\infty$.
:::

## Symétries

:::formule Parité
- $f(-x) = f(x)$ → $f$ **paire** → symétrie par rapport à l’axe des ordonnées.
- $f(-x) = -f(x)$ → $f$ **impaire** → symétrie par rapport à l’origine.
:::

:::formule Autres symétries
- Axe $x = a$ : $f(2a - x) = f(x)$.
- Centre $(a\,;\,b)$ : $f(2a - x) = 2b - f(x)$.
:::

:::remarque Condition de domaine
La parité n’a de sens que si $D_f = -D_f$. Sinon, $f$ n’est ni paire ni impaire, quoi que donne le calcul de $f(-x)$.
:::

## Limites usuelles

| Fonction | Limite |
| --- | --- |
| $a_n x^n + \dots + a_0$ ($n \geq 1$) | $\pm\infty$ selon $a_n$ et la parité de $n$ |
| $\dfrac{p(x)}{q(x)}$, $\deg p = \deg q$ | rapport des coefficients dominants |
| $\dfrac{p(x)}{q(x)}$, $\deg p < \deg q$ | $0$ |
| $\dfrac{1}{x^n}$ ($n \geq 1$) | $0$ quand $x \to \pm\infty$ ; $\pm\infty$ en $0^\pm$ |
| $\ln x$ | $-\infty$ en $0^+$, $+\infty$ en $+\infty$ |
| $\sin x$, $\cos x$ | bornés dans $[-1\,;\,1]$ |

:::formule Limites aux bornes d’un domaine rationnel
En un pôle $a$ : $\dfrac{1}{(x - a)}$ change de signe : $x \to a^-$ donne $-\infty$ (ou $+\infty$ si le numérateur est négatif), $x \to a^+$ donne $+\infty$. Toujours tester les **deux côtés**.
:::

## Les quatre familles

:::formule Polynôme
Domaine $\mathbb{R}$ ; pas d’asymptote ; variations données par le tableau de la dérivée ; limites aux infinis dominées par $a_n x^n$.
:::

:::formule Rationnelle
$D_f = \{q \neq 0\}$ ; simplifier les facteurs communs (trous) ; asymptotes verticales = racines restantes de $q$ ; asymptotes obliques/horizontales par division euclidienne ; $f' = \dfrac{p'q - pq'}{q^2}$.
:::

:::formule Irrationnelle
$D_f = \{u \geq 0\}$ avec bornes **incluses** ; $\lim_{x \to a^+} \sqrt{x - a} = 0$ (rencontre la borne) ; $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$.
:::

:::formule Trigonométrique
$\sin$ et $\cos$ : bornées, périodes $2\pi$, $\cos$ paire, $\sin$ impaire. $\tan$ : période $\pi$, asymptotes verticales $x = \dfrac{\pi}{2} + k\pi$, impaire.
:::

## À mémoriser absolument

- Asymptote verticale ⇔ limite **infinie** ; finie → point d’exclusion ou trou.
- Division euclidienne = outil de l’asymptote oblique : $f(x) = \alpha x + \beta + \dfrac{r}{q}$.
- Parité seulement après vérification de la symétrie du domaine.
- Tableau de variations toujours avec **limites aux bornes**.
- Une étude BAC : domaine → limites → asymptotes → dérivée → variations → symétries → tracé.
