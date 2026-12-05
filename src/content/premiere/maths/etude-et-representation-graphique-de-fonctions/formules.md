## Asymptotes et branches

:::formule Les trois asymptotes
- Verticale $x = a$ : $\lim_{x \to a^-} f = \pm\infty$ ou $\lim_{x \to a^+} f = \pm\infty$.
- Horizontale $y = L$ : $\lim_{x \to +\infty} f = L$ ou $\lim_{x \to -\infty} f = L$.
- Oblique $y = \alpha x + \beta$ : $f(x) - (\alpha x + \beta) \to 0$ aux infinis (division euclidienne).
:::

:::formule Branches d’une rationnelle
$p$ de degré $q + 1$ → division euclidienne $p = \alpha q + r$ → asymptote oblique $y = \alpha x + \beta$ **et** asymptotes verticales en chaque racine simple de $q$ (après simplification : les racines communes donnent des **trous**).

Chaque intervalle du domaine donne une branche, décrite par ses limites aux deux bornes.
:::

:::remarque Limites utiles pour les branches
En un pôle $a$ : la limite est $\pm\infty$ selon le signe du numérateur en $a$ **et** du côté d’approche. Aux infinis : terme dominant (ou rapport des coefficients dominants pour deux degrés égaux).
:::

## Règles de tracé

:::formule Check-list du tracé
1. Axes et asymptotes en **pointillé**, avec leurs équations écrites.
2. Points remarquables : extrema, zéros, trou (en croix), entrée de domaine.
3. Trait **plein** : la courbe suit les limites, sans jamais traverser une asymptote verticale.
4. Flèches aux extrémités pour indiquer le prolongement ($\pm\infty$ ou asymptote).
:::

:::formule Courbes modèles
| Fonction | Forme | Points clés |
| --- | --- | --- |
| $x^2$ | parabole | sommet $(0\,;\,0)$ |
| $\dfrac{1}{x}$ | hyperbole | asymptotes $x = 0$, $y = 0$ |
| $\sqrt{x}$ | naissance en $0$ | borne incluse, tangente horizontale |
| $\sin x$, $\cos x$ | vague | entre $-1$ et $1$, période $2\pi$ |
| $\tan x$ | branches | asymptotes $\dfrac{\pi}{2} + k\pi$, période $\pi$ |
| $\dfrac{ax + b}{cx + d}$ | hyperbole | asymptotes $x = -\dfrac{d}{c}$, $y = \dfrac{a}{c}$ |
:::

## Résolution graphique avec paramètre

:::formule Principe
$$
\text{solutions de } f(x) = k \iff \text{intersections de } \mathcal{C}_f \text{ avec } y = k
$$

Le nombre de solutions est le nombre d’intersections, cas de **tangence** compris (1 intersection, pas 2).
:::

:::formule Méthode du classement
1. Écrire le **range** (ensemble des valeurs prises) de chaque branche : limites aux bornes + extremum de la branche.
2. Situer $k$ par rapport aux valeurs remarquables.
3. Dresser le tableau : « valeur de $k$ → nombre de solutions » avec **tous** les cas d’égalité.
4. Conclure en phrase complète (« l’équation admet deux solutions pour $k > 4$ »).
:::

:::remarque Équation $f(x) = g(x)$
Deux stratégies : tracer les deux courbes et compter les intersections, ou étudier les variations de $h = f - g$ (les zéros de $h$ sont les solutions). Les deux méthodes doivent donner le même résultat : c’est un contrôle.
:::

:::formule Paramètre dans l’équation
Pour $x^2 - 2x + a = 0$ : $\Delta = 4 - 4a$ — deux solutions si $a < 1$, une si $a = 1$, aucune si $a > 1$.

Pour $f(x) = a$ avec $f$ étudiée : utiliser directement le range des branches (méthode graphique ci-dessus).
:::

## À mémoriser absolument

- Tracé = lecture du tableau de variations + limites + asymptotes (rien d’inventé).
- Asymptotes en pointillé, trous en croix, équations écrites, trait plein ailleurs.
- $f(x) = k$ → intersections avec $y = k$ ; tangence = 1 solution.
- Classement du paramètre **complet**, cas d’égalité compris.
- Connaître par cœur : $x^2$, $\dfrac{1}{x}$, $\sqrt{x}$, $\sin$, $\cos$, $\tan$, $\dfrac{ax + b}{cx + d}$.
