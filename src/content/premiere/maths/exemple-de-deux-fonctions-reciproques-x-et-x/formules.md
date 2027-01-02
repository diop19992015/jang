## Définitions

:::formule Bijection et réciproque
$$
f : I \to J \text{ bijective} \quad \Longrightarrow \quad \exists\, f^{-1} : J \to I, \quad f^{-1}(y) = x \iff f(x) = y
$$
:::

:::formule Règles de composition
$$
f^{-1}(f(x)) = x \ \ \forall x \in \text{Dom}(f) \qquad f(f^{-1}(y)) = y \ \ \forall y \in \text{Im}(f)
$$
:::

:::formule Domaines et images échangés
$$
\text{Dom}(f^{-1}) = \text{Im}(f) \qquad \text{Im}(f^{-1}) = \text{Dom}(f)
$$
:::

:::remarque Condition d’existence
- Pour une fonction continue sur un intervalle : $f$ admet une réciproque si et seulement si $f$ est **strictement monotone**.
- Sur $\mathbb{R}$ : $x^2$ n’est pas injective ($(-2)^2 = 2^2$) → **pas de réciproque** sans restreindre le domaine.
:::

## La paire $x^2$ et $\sqrt{x}$

:::formule Sur $[0\,;+\infty[$
$$
f(x) = x^2, \ f : [0\,;+\infty[ \to [0\,;+\infty[ \qquad f^{-1}(x) = \sqrt{x}
$$

$$
(\sqrt{x})^2 = x \ \ (x \geq 0) \qquad \sqrt{x^2} = x \ \ (x \geq 0)
$$
:::

:::formule Attention : $\sqrt{x^2} = |x|$
$$
\forall x \in \mathbb{R}, \quad \sqrt{x^2} = |x| \qquad \text{ex. : } \sqrt{(-3)^2} = 3 \neq -3
$$
:::

:::formule Cas des puissances paires et impaires
| Fonction | Domaine choisi | Réciproque |
| --- | --- | --- |
| $x^2$ | $[0\,;+\infty[$ | $\sqrt{x}$ |
| $x^2$ | $]-\infty\,;0]$ | $-\sqrt{x}$ |
| $x^3$ | $\mathbb{R}$ | $\sqrt[3]{x}$ |
| $\sqrt{x}$ | $[0\,;+\infty[$ | $x^2$ |
:::

:::remarque Réciproque de $x^2$ sur $]-\infty\,;0]$
Sur cet intervalle, $x^2$ décroît de $+\infty$ à $0$ : la réciproque est $x \mapsto -\sqrt{x}$ (la branche négative). Toujours choisir la branche conforme au sens de variation.
:::

## Symétrie par rapport à $y = x$

:::formule Théorème
$$
A(a\,;b) \in \mathcal{C}_f \iff B(b\,;a) \in \mathcal{C}_{f^{-1}}
$$

Les courbes de $f$ et $f^{-1}$ sont symétriques par rapport à la droite $y = x$.
:::

:::formule Exemples pour $x^2$ et $\sqrt{x}$
| $\mathcal{C}_{x^2}$ | $\mathcal{C}_{\sqrt{x}}$ (symétrique) |
| --- | --- |
| $(0\,;0)$ | $(0\,;0)$ |
| $(1\,;1)$ | $(1\,;1)$ |
| $(2\,;4)$ | $(4\,;2)$ |
| $(3\,;9)$ | $(9\,;3)$ |
:::

:::remarque Conséquences
- $f$ et $f^{-1}$ ont le **même sens de variation** (la symétrie par rapport à $y = x$ conserve la croissance).
- Si $f$ croît rapidement, $f^{-1}$ croît lentement : $x^2$ part vers $+\infty$, $\sqrt{x}$ s’y approche doucement.
- Résoudre $f(x) = k$ revient, graphiquement, à lire le point symétrique pour $f^{-1}$.
:::

## Comparaison sur $[0\,;1[$ et $]1\,;+\infty[$

:::formule Inégalités utiles
$$
x \in \,]0\,;1[ \ : \ x^2 < x < \sqrt{x} \qquad x > 1 \ : \ \sqrt{x} < x < x^2
$$
:::

:::remarque Lecture
Entre $0$ et $1$, « élever au carré rapproche de $0$ », « extraire la racine rapproche de $1$ ». Au-delà de $1$, c’est l’inverse. Les deux courbes se croisent en $0$ et en $1$.
:::

:::formule Comparaison avec $y = x$
- $x^2 = x \iff x = 0$ ou $x = 1$ ;
- $\sqrt{x} = x \iff x = 0$ ou $x = 1$ (mêmes solutions, par symétrie).
:::
