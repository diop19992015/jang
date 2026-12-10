## Définitions

:::formule Continuité en un point
$$
\boxed{f \text{ continue en } a \iff \lim_{x \to a} f(x) = f(a)}
$$

Les trois conditions : $f(a)$ défini · $\lim\limits_{x \to a} f(x)$ existe (latérales égales) · égalité.
:::

:::formule Continuité sur un intervalle
- $f$ continue sur $[a\,;b]$ : continue sur $]a\,;b[$ et $\lim\limits_{x \to a^+} f = f(a)$, $\lim\limits_{x \to b^-} f = f(b)$ ;
- sur $]a\,;b[$ : continue en tout point de l'intervalle.
:::

## Fonctions continues

:::formule Résultats de base
| Fonction | Domaine de continuité |
| --- | --- |
| Polynôme $P(x)$ | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $\mathbb{R} \setminus \{0\}$ |
| $\sqrt{x}$ | $[0\,;+\infty[$ |
| $\ln x$ | $]0\,;+\infty[$ |
| $e^x$ | $\mathbb{R}$ |
| $\vert x\vert$ | $\mathbb{R}$ |
:::

:::formule Stabilité
Si $f$ et $g$ sont continues en $a$ :
$$
f + g,\ f \times g,\ \frac{f}{g} \ (g(a) \neq 0),\ f \circ g \ \text{sont continues en } a
$$
:::

:::remarque Attention aux pièges
- $f(x) = \dfrac{1}{x}$ **n'est pas continue en $0$** (non définie) ;
- $f(x) = \dfrac{x^2 - 1}{x - 1}$ : continue partout **sauf en $1$** (trou) ;
- une fonction dérivable en $a$ est continue en $a$, mais $|x|$ est continue en $0$ sans y être dérivable.
:::

## Prolongement par continuité

:::formule Principe
$$
\text{Si } \lim_{x \to a} f(x) = \ell \text{ existe, poser } f(a) = \ell \text{ rend } f \text{ continue en } a.
$$
:::

:::formule Exemples
$$
f(x) = \frac{\sin 3x}{x} \ (x \neq 0) \ \xrightarrow{\text{poser } f(0) = 3} \ \text{continue en } 0
$$

$$
f(x) = \frac{x^2 - 1}{x - 1} \ (x \neq 1) \ \xrightarrow{\text{poser } f(1) = 2} \ \text{continue en } 1
$$
:::

## Théorème des valeurs intermédiaires

:::formule TVI
$f$ continue sur $[a\,;b]$ et $k$ compris entre $f(a)$ et $f(b)$ :
$$
\boxed{\exists\, c \in [a\,;b] : f(c) = k}
$$
:::

:::formule Cas des signes contraires
$g$ continue sur $[a\,;b]$ avec $g(a) \, g(b) < 0$ :
$$
\exists\, c \in [a\,;b] : g(c) = 0
$$
:::

:::methode Démonstration type (5 étapes)
1. Définir $g$ (souvent $g(x) = f(x) - k$) et dire qu'elle est **continue** (polynomiale, composée…) ;
2. préciser l'**intervalle** $[a\,;b]$ ;
3. calculer $g(a)$ et $g(b)$ ;
4. montrer les **signes contraires** ;
5. appliquer le TVI et **conclure** dans le langage de l'énoncé.
:::

:::piege Ce que le TVI ne dit pas
- **Pas d'unicité** : plusieurs $c$ possibles (il faut la monotonie pour cela) ;
- **Intervalle obligatoire** : la conclusion « il existe $c \in [a\,;b]$ » fait partie de la réponse ;
- $f$ doit être continue sur **tout** l'intervalle.
:::
