## Image directe et image réciproque

:::formule Définitions
$$
f(A) = \{\, f(x) \mid x \in A \,\}
$$
$$
f^{-1}(B) = \{\, x \in D_f \mid f(x) \in B \,\}
$$
:::

:::remarque Sens de la flèche
$f(A)$ est un ensemble de **valeurs** ($y$) ; $f^{-1}(B)$ est un ensemble d’**abscisses** ($x$) obtenu en résolvant $f(x) \in B$ dans $D_f$.
:::

:::formule Cas particuliers
- $f$ croissante sur $[\alpha\,;\,\beta]$ : $f([\alpha\,;\,\beta]) = [f(\alpha)\,;\,f(\beta)]$.
- $f$ décroissante sur $[\alpha\,;\,\beta]$ : $f([\alpha\,;\,\beta]) = [f(\beta)\,;\,f(\alpha)]$.
- $f^{-1}(f(A)) = A$ si $f$ est injective sur $A$.
:::

## Fonctions bornées

:::formule Définitions
- Minorée par $m$ : $f(x) \geq m$ pour tout $x \in D_f$.
- Majorée par $M$ : $f(x) \leq M$ pour tout $x \in D_f$.
- **Bornée** : minorée et majorée.
:::

:::formule Bornes usuelles
$$
-1 \leq \sin x \leq 1, \qquad -1 \leq \cos x \leq 1
$$

Sur un intervalle fermé $[\alpha\,;\,\beta]$, une fonction continue y est bornée (maximum et minimum atteints) : les bornes se lisent sur le tableau de variations.
:::

## Parité

:::formule Conditions
Domaine symétrique ($x \in D_f \Rightarrow -x \in D_f$) **et** :
$$
f(-x) = f(x) \ \text{(paire)} \qquad f(-x) = -f(x) \ \text{(impaire)}
$$
:::

:::remarque Effets graphiques
- Paire : symétrie par rapport à l’axe des ordonnées.
- Impaire : symétrie par rapport à l’origine.
- $f(-x) \neq \pm f(x)$ : ni paire ni impaire.
:::

## Périodicité

:::formule Définition et périodes usuelles
$$
f(x + T) = f(x) \quad \text{pour tout } x \in D_f, \quad T \neq 0
$$

| Fonction | Période fondamentale |
| --- | --- |
| $\sin x$, $\cos x$ | $2\pi$ |
| $\tan x$ | $\pi$ |
| $\sin(2x)$, $\cos(2x)$ | $\pi$ |
| $\sin\!\left(\dfrac{x}{2}\right)$, $\cos\!\left(\dfrac{x}{2}\right)$ | $4\pi$ |
| $\sin(x + \varphi)$, $\cos(x + \varphi)$ | $2\pi$ (déphasage sans effet) |
:::

:::remarque Multiples d’une période
Si $T$ est une période, alors $2T$, $3T$, $\dfrac{T}{2}$… (tout multiple non nul admissible) en est aussi une. Étudier une fonction périodique sur **une seule période** suffit.
:::

## Fonctions associées

:::formule Effets sur la courbe
| Associée | Effet |
| --- | --- |
| $-f(x)$ | symétrie / axe des abscisses |
| $f(-x)$ | symétrie / axe des ordonnées |
| $\vert f(x)\vert$ | repli des portions sous l’axe |
| $f(\vert x\vert)$ | recopie symétrique de la partie droite |
| $\dfrac{1}{f(x)}$ | zéros de $f$ → asymptotes verticales |
:::

## Fonctions composées

:::formule Définition et domaine
$$
(g \circ f)(x) = g\big(f(x)\big)
$$
$$
D_{g \circ f} = \{\, x \in D_f \mid f(x) \in D_g \,\}
$$
:::

:::remarque Ordre
En général $(g \circ f) \neq (f \circ g)$ : on applique **d’abord $f$**, puis $g$.
:::

:::formule Exemple
$f(x) = x^2 + 1$ sur $\mathbb{R}$ et $g(x) = \sqrt{x}$ sur $[0\,;\,+\infty[$ :
$$
(g \circ f)(x) = \sqrt{x^2 + 1}, \qquad D_{g \circ f} = \mathbb{R}
$$
:::

## À mémoriser absolument

- $f(A)$ = valeurs $y$ ; $f^{-1}(B)$ = abscisses $x$ (résoudre $f(x) \in B$).
- Bornée = minorée **et** majorée ; bornes usuelles de $\sin$ et $\cos$ : $[-1\,;\,1]$.
- Parité : domaine symétrique **puis** $f(-x) = \pm f(x)$.
- Périodes : $\sin$, $\cos$ → $2\pi$ ; $\tan$ → $\pi$ ; $\sin(2x)$ → $\pi$ ; $\sin(x/2)$ → $4\pi$.
- Composée : $(g \circ f)(x) = g(f(x))$ avec $x \in D_f$ **et** $f(x) \in D_g$.
