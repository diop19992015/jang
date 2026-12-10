## Fonctions associées

:::formule Définitions et domaines
| Fonction | Formule | Domaine | Parité (si domaine symétrique) |
| --- | --- | --- | --- |
| Carré | $x^2$ | $\mathbb{R}$ | paire |
| Valeur absolue | $\vert x\vert$ | $\mathbb{R}$ | paire |
| Racine carrée | $\sqrt{x}$ | $[0\,;+\infty[$ | — (domaine non symétrique) |
| Inverse | $\dfrac{1}{x}$ | $\mathbb{R} \setminus \{0\}$ | impaire |
| Exponentielle | $e^x$ | $\mathbb{R}$ | ni paire ni impaire |
| Logarithme | $\ln x$ | $]0\,;+\infty[$ | — |
:::

:::formule Formules
$$
|x| = \sqrt{x^2} \qquad \sqrt{x^2} = |x| \qquad |x| \geq 0 \qquad |x| = 0 \iff x = 0
$$

$$
|x \cdot y| = |x| \cdot |y| \qquad \left|\frac{x}{y}\right| = \frac{|x|}{|y|} \ (y \neq 0) \qquad |x + y| \leq |x| + |y|
$$
:::

:::remarque Décomposition du module
$$
|x| = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x < 0 \end{cases}
$$

Utilisée pour étudier le signe de $f(x) = |x - a| + \dots$ ou pour simplifier $\sqrt{x^2}$.
:::

## Parité

:::formule Définitions
$$
\boxed{f \text{ paire} \iff \forall x \in D, \ f(-x) = f(x)} \qquad \boxed{f \text{ impaire} \iff \forall x \in D, \ f(-x) = -f(x)}
$$

Prérequis : $D$ **symétrique** ($x \in D \Rightarrow -x \in D$).
:::

:::formule Exemples
| Fonction | Nature | Symétrie |
| --- | --- | --- |
| $x^2$, $\vert x\vert$, $\cos x$ | paire | axe des ordonnées |
| $x$, $x^3$, $\dfrac{1}{x}$, $\sin x$, $\tan x$ | impaire | origine |
| $e^x$, $\ln x$, $x + 1$ | ni paire ni impaire | — |
:::

:::methode Démonstration de parité
1. Domaine symétrique ? (si non : s'arrêter, « la parité n'est pas définie ») ;
2. calcul de $f(-x)$ ;
3. comparaison : $f(-x) = f(x)$ ? $f(-x) = -f(x)$ ? sinon : **ni paire ni impaire**.
:::

## Périodicité

:::formule Définition
$$
\boxed{f \text{ périodique de période } T \neq 0 \iff \forall x \in D, \ x + T \in D \ \text{et} \ f(x + T) = f(x)}
$$

Si $T$ période $\Rightarrow nT$ période pour tout entier $n$ : on retient la **plus petite période positive**.
:::

:::formule Exemples
| Fonction | Plus petite période |
| --- | --- |
| $\sin x$, $\cos x$ | $2\pi$ |
| $\tan x$ | $\pi$ |
| $f(x + T) = f(x)$ avec $f(x) = \cos(2x)$ | $\pi$ (car $\cos(2(x+\pi)) = \cos(2x + 2\pi) = \cos 2x$) |
:::

:::remarque Propriétés
- $\sin(ax)$ : période $\dfrac{2\pi}{|a|}$ ; $\tan(ax)$ : $\dfrac{\pi}{|a|}$ ;
- si $f$ est paire et $f(x+T) = f(x)$, alors $f(-x) = f(x) = f(x - T)$ : les périodes apparaissent symétriquement.
:::

## Sens de variation d’une composée

:::formule Tableau de synthèse
Soient $g$ sur $I$ et $f$ sur $g(I)$ :

| $g$ sur $I$ | $f$ sur $g(I)$ | $f \circ g$ sur $I$ |
| --- | --- | --- |
| croissante | croissante | croissante |
| croissante | décroissante | **décroissante** |
| décroissante | croissante | **décroissante** |
| décroissante | décroissante | croissante |
:::

:::methode Rédaction type
« $g$ est croissante sur $I$ et $f$ est décroissante sur $g(I)$ : d'après le tableau de variation des composées, $f \circ g$ est **décroissante** sur $I$. »
:::

:::exemple $h(x) = \sqrt{2x + 1}$ sur $]-\frac{1}{2}\,;+\infty[$
- $g(x) = 2x + 1$ : **croissante** sur $\mathbb{R}$ ;
- $f(u) = \sqrt{u}$ : **croissante** sur $[0\,;+\infty[ = g(I)$ ;
- $+ \times +$ : $h$ est **croissante** sur $]-\frac{1}{2}\,;+\infty[$.
:::

:::piege Pièges
- Oublier de préciser **l'image de $g$** : le sens de $f$ en dépend.
- Utiliser le sens de $f$ « sur $\mathbb{R}$ » alors que $f$ n'est même pas définie partout (ex. $\sqrt{u}$).
- Inverser la règle : $- \times -$ donne **croissante**, pas décroissante.
:::
