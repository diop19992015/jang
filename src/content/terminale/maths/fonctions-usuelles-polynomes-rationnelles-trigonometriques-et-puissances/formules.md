## Polynômes

:::formule Dérivée d'un polynôme
$$
\left(\sum_{k=0}^{n} a_k x^k\right)' = \sum_{k=1}^{n} k\,a_k x^{k-1}
$$
:::

:::formule Trinôme du second degré
$$
\Delta = b^2 - 4ac
$$

- $\Delta > 0$ : $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ et $ax^2+bx+c = a(x-x_1)(x-x_2)$ ;
- $\Delta = 0$ : racine double $x = -\dfrac{b}{2a}$ ;
- $\Delta < 0$ : aucune racine réelle, signe constant égal à $\operatorname{sgn}(a)$.
:::

:::remarque Racine et facteur
$P(\alpha) = 0 \iff (x - \alpha)$ divise $P$. Pour un polynôme à coefficients **réels**, les racines non réelles viennent par paires conjuguées.
:::

## Fonctions rationnelles

:::formule Dérivée d'un quotient
$$
\left(\frac{P}{Q}\right)' = \frac{P'Q - P Q'}{Q^2}
$$
:::

:::formule Asymptotes
- Verticale $x = \alpha$ : $\alpha$ racine de $Q$ et $P(\alpha) \neq 0$.
- Horizontale : $y = 0$ si $\deg P < \deg Q$ ; $y = \dfrac{a}{b}$ si $\deg P = \deg Q$ ($a$, $b$ coefficients du plus haut degré).
- Si $\deg P = \deg Q + 1$ : asymptote oblique $y = ax+b$ par division euclidienne.
:::

:::remarque Domaine
Le domaine exclut **toutes** les racines du dénominateur, y compris celles annulant aussi le numérateur (même si la limite peut y être finie, le point reste exclu tant qu'il n'est pas défini).
:::

## Trigonométrie

:::formule Identités
$$
\sin^2 x + \cos^2 x = 1, \qquad \tan x = \frac{\sin x}{\cos x}, \qquad 1 + \tan^2 x = \frac{1}{\cos^2 x}
$$

$$
\cos 2x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \qquad \sin 2x = 2\sin x \cos x
$$
:::

:::formule Parités et périodes
$$
\sin(-x) = -\sin x, \qquad \cos(-x) = \cos x, \qquad \text{période } 2\pi \ (\pi \text{ pour } \tan)
$$
:::

:::formule Dérivées
$$
(\sin x)' = \cos x, \qquad (\cos x)' = -\sin x, \qquad (\tan x)' = \frac{1}{\cos^2 x}
$$
:::

:::formule Variations
| Fonction | Intervalle | Sens | Extrêmes |
| --- | --- | --- | --- |
| $\sin x$ | $\left[-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right]$ | $\nearrow$ | $-1 \to 1$ |
| $\cos x$ | $\left[0\,;\,\pi\right]$ | $\searrow$ | $1 \to -1$ |
| $\tan x$ | $\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$ | $\nearrow$ | $-\infty \to +\infty$ |
:::

:::formule Valeurs remarquables
| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $0$ |
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ |
:::

:::remarque Équations trigonométriques
$\sin x = \sin x_0 \iff x = x_0 + 2k\pi$ ou $x = \pi - x_0 + 2k\pi$ ; $\cos x = \cos x_0 \iff x = \pm x_0 + 2k\pi$ ; $\tan x = \tan x_0 \iff x = x_0 + k\pi$ ($k \in \mathbb{Z}$).
:::

## Puissances, limites

:::formule Dérivées des puissances
$$
(x^n)' = n x^{n-1} \ (n \in \mathbb{Z}^*,\ x \neq 0 \text{ si } n < 0), \qquad (x^\alpha)' = \alpha x^{\alpha-1} \ (x > 0)
$$
:::

:::formule Croissances comparées en $+\infty$
$$
e^x \gg x^n \gg \ln x \qquad \left(\frac{x^n}{e^x} \to 0, \ \frac{\ln x}{x^n} \to 0\right)
$$
:::

:::formule Quotient de polynômes en $\pm\infty$
$$
\deg P < \deg Q \Rightarrow 0; \qquad \deg P = \deg Q \Rightarrow \frac{a}{b}; \qquad \deg P > \deg Q \Rightarrow \pm\infty
$$
:::

:::remarque Comportements aux bornes fréquents
$e^x \to 0$ en $-\infty$, $\ln x \to -\infty$ en $0^+$, $\tan x \to +\infty$ en $\left(\dfrac{\pi}{2}\right)^-$, $\dfrac{1}{\sqrt{x}} \to +\infty$ en $0^+$.
:::

## À mémoriser absolument

- Toujours écrire le **domaine** avant toute étude.
- Dérivée quotient : $\dfrac{P'Q - PQ'}{Q^2}$ (et non l'inverse des dérivées).
- Les identités trigonométriques, les formules de duplication et le tableau des valeurs remarquables.
- Solutions trigonométriques : **deux** familles dans $[0\,;\,2\pi[$, puis périodicité $2k\pi$.
- En $+\infty$ : $e^x$ gagne toujours, $\ln x$ perd toujours.
