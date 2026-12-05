## Interférences de Young

:::formule Différence de marche
$$
\boxed{\delta = a\,\sin i}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Écartement des fentes | $a$ | m |
| Angle d’observation | $i$ | rad |
| Différence de marche | $\delta$ | m |
| Longueur d’onde | $\lambda$ | m |

Pour $i$ petit : $\sin i \approx i$ (radians) et $\delta \approx a\,i$.
:::

:::formule Conditions d’interférence
$$
\text{Renforcement (clair) : } \delta = p\,\lambda, \qquad
\text{Extinction (sombre) : } \delta = (2p+1)\,\frac{\lambda}{2}
$$

avec $p = 0, 1, 2, \dots$

| $p$ | $\delta$ | Frange |
| --- | --- | --- |
| 0 | $0$ | centrale, claire |
| 1 | $\lambda$ (ou $3\lambda/2$) | claire (ou sombre) |
| 2 | $2\lambda$ (ou $5\lambda/2$) | claire (ou sombre) |
:::

:::remarque Énergie conservée
Les interférences ne créent ni n’anéantissent l’énergie : elles la **répartissent**. La somme des intensités des franges claires et sombres reste compatible avec l’intensité totale des deux sources.
:::

## Interfrange

:::formule Formule principale
$$
\boxed{e = \frac{\lambda\,D}{a}} \quad (\text{m})
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Interfrange | $e$ | m |
| Distance fentes-écran | $D$ | m |
| Écartement des fentes | $a$ | m |
| Longueur d’onde | $\lambda$ | m |
:::

:::formule Expressions dérivées
$$
\lambda = \frac{e\,a}{D}, \qquad
a = \frac{\lambda D}{e}, \qquad
D = \frac{e\,a}{\lambda}
$$

Écart entre deux franges de rangs $p_1$ et $p_2$ :
$$
\Delta x = |p_2 - p_1| \times e
$$
:::

:::formule Conversions utiles
$$
1\ \text{nm} = 10^{-9}\ \text{m}, \qquad
1\ \text{mm} = 10^{-3}\ \text{m}, \qquad
1\ \mu\text{m} = 10^{-6}\ \text{m}
$$

Spectre visible : $400\ \text{nm}$ (violet) à $700\ \text{nm}$ (rouge).
:::

:::remarque Exemple numérique
$a = 0{,}25$ mm, $D = 2{,}0$ m, $\lambda = 500$ nm :
$$
e = \frac{500 \times 10^{-9} \times 2{,}0}{0{,}25 \times 10^{-3}} = 4{,}0 \times 10^{-3}\ \text{m} = 4{,}0\ \text{mm}
$$
:::

## Dépendances à retenir

:::formule Comment varie $e$ ?
$$
e \propto \lambda \qquad e \propto D \qquad e \propto \frac{1}{a}
$$

| Modification | Effet sur la figure |
| --- | --- |
| $a$ diminue (fentes plus proches) | franges plus écartées |
| $D$ augmente (écran plus loin) | franges plus écartées |
| $\lambda$ augmente (rouge au lieu de vert) | franges plus écartées |
| Lumière blanche | franges colorées (chaque $\lambda$ a son $e$) |
:::

:::remarque Figure avec lumière blanche
La frange centrale est blanche (toutes les longueurs d’onde se renforcent à $\delta = 0$) ; les suivantes sont colorées : le violet ($\lambda$ petit) est plus proche du centre que le rouge. C’est le spectre de Young.
:::

## Diffraction (rappel)

:::formule Diffraction par une fente unique
L’angle d’ouverture du faisceau diffracté est :
$$
\sin i = \frac{\lambda}{a_{\text{fente}}}
$$

Plus la fente est étroite, plus le faisceau s’écarte : la lumière « contourne » l’obstacle, ce qu’un modèle corpusculaire strict ne permet pas.
:::

:::remarque Interférences ou diffraction ?
- **Deux fentes** → interférences (deux ondes, franges régulières).
- **Une fente** → diffraction (une onde étalée, franges avec enveloppe décroissante).
Les deux confirment la nature **ondulatoire** de la lumière.
:::
