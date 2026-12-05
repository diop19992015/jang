---
titre: Étude et représentation graphique de fonctions
accroche: Fonctions polynômes, rationnelles, irrationnelles, trigonométriques · Asymptotes et branches · Résolution graphique avec paramètre
series: S2, S4, S5
ordre: 39
duree: 45
demo: false
objectifs:
  - Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
  - Asymptotes et branches
  - Résolution graphique avec paramètre
---

:::remarque À quoi ça sert au BAC ?
Deux compétences reviennent au BAC (S2, S4, S5) : **tracer** une courbe à partir de son étude (asymptotes en pointillé, limites aux bornes, points remarquables) et **résoudre graphiquement une équation contenant un paramètre** : « Déterminer le nombre de solutions de $f(x) = a$ selon la valeur de $a$ ». La seconde question, purement graphique, se traite sans calcul supplémentaire si le tracé est juste : c’est un point « méthode » que l’on ne doit jamais laisser filer.
:::

## Rappel : l’étude qui précède le tracé

Avant de dessiner, on dispose toujours de : le **domaine**, les **limites** aux bornes et aux infinis, les **asymptotes**, le **tableau de variations**. Le tracé n’est que la lecture de ces éléments.

:::formule Ce que chaque donnée devient sur le graphique
| Donnée de l’étude | Conséquence sur la courbe |
| --- | --- |
| $\lim_{x \to a^+} f = +\infty$ | la courbe part vers le haut au voisinage de $a$ |
| $\lim_{x \to a^-} f = -\infty$ | la courbe part vers le bas |
| $\lim_{x \to +\infty} f = L$ | la courbe s’approche de l’horizontale $y = L$ |
| $f'(x) > 0$ sur $I$ | la courbe **monte** sur $I$ |
| extremum en $a$ | la courbe « tourne » au point $(a\,;\,f(a))$ |
| $f(a) = 0$ | la courbe **coupe** l’axe des abscisses en $a$ |
:::

## Asymptotes et branches

:::formule Rappel des trois asymptotes
- **Verticale** $x = a$ : $\lim_{x \to a^-} f = \pm\infty$ ou $\lim_{x \to a^+} f = \pm\infty$.
- **Horizontale** $y = L$ : $\lim_{x \to \pm\infty} f = L$.
- **Oblique** $y = \alpha x + \beta$ : $f(x) - (\alpha x + \beta) \to 0$ aux infinis (division euclidienne).
:::

:::definition Branche de courbe
Une **branche** est une portion de courbe qui se prolonge indéfiniment, soit jusqu’à une asymptote, soit vers $\pm\infty$. Une fonction rationnelle à deux pôles a par exemple **trois branches** : l’une pour $x < a$, une entre $a$ et $b$, une pour $x > b$.

Pour chaque branche, on précise : les **bornes** du domaine qu’elle rejoint, la **limite** en ces bornes, et la **direction** (montée/descendue, asymptote suivie).
:::

:::exemple Les branches de $g(x) = \dfrac{x^2 + 1}{x - 3}$
- Branche gauche : $x \in ]-\infty\,;\,3[$, de $\lim_{x \to -\infty} g = -\infty$ jusqu’à $\lim_{x \to 3^-} g = -\infty$ — elle passe par un maximum local avant de redescendre vers le bas.
- Branche droite : $x \in ]3\,;\,+\infty[$, de $\lim_{x \to 3^+} g = +\infty$ jusqu’à $\lim_{x \to +\infty} g = +\infty$ — elle passe par un minimum local.
- Chaque branche suit l’asymptote verticale $x = 3$ et s’approche de l’oblique $y = x + 3$.
:::

:::methode Règles du tracé soigné
1. Tracer d’abord les **asymptotes** en trait pointillé et les axes.
2. Marquer les **points remarquables** : extremums, zéros, point du domaine (trou en croix).
3. Relier en trait **plein** en respectant les limites (les flèches partent vers l’asymptote ou vers $\pm\infty$).
4. Écrire les équations des asymptotes à côté de leur droite.
5. La courbe ne doit **jamais** traverser une asymptote verticale.
:::

## Résolution graphique avec paramètre

:::formule Équation $f(x) = k$
Les solutions de $f(x) = k$ sont les **abscisses des points d’intersection** de la courbe $\mathcal{C}_f$ avec l’horizontale $y = k$.

Autant de solutions que d’intersections.
:::

:::methode Nombre de solutions selon $k$
1. Repérer sur le tableau de variations les **valeurs extrêmes locales** (maxima et minima) et les **limites** aux bornes.
2. Tracer mentalement (ou réellement) les horizontales $y = k$.
3. Classer : selon la position de $k$ par rapport aux extremums, compter les intersections branche par branche.
4. Cas d’égalité ($k$ = valeur d’un extremum) : **tangence**, donc une solution en moins sur cette branche.
:::

:::exemple Classification pour $f(x) = \dfrac{x^2 - 2x + 5}{x - 1}$
Division euclidienne : $x^2 - 2x + 5 = (x - 1)(x - 1) + 4$, donc $f(x) = (x - 1) + \dfrac{4}{x - 1}$.

Avec $t = x - 1$, on reconnaît $t + \dfrac{4}{t}$ : maximum local $-4$ en $x = -1$, minimum local $4$ en $x = 3$, asymptotes $x = 1$ et $y = x - 1$.

Le tableau de variations donne les deux ensembles parcourus : $]−\infty\,;\,-4]$ (branche de gauche) et $[4\,;\,+\infty[$ (branche de droite). Donc :

| Paramètre $k$ | Intersections | Solutions |
| --- | --- | --- |
| $k < -4$ | 2 sur la branche gauche | $2$ |
| $k = -4$ | tangence en $x = -1$ | $1$ |
| $-4 < k < 4$ | aucune | $0$ |
| $k = 4$ | tangence en $x = 3$ | $1$ |
| $k > 4$ | 2 sur la branche droite | $2$ |
:::

:::remarque Équations du type $f(x) = g(x)$
On trace les deux courbes et on compte les intersections, **ou** on étudie les variations de $h = f - g$ (zéros de $h$). La lecture graphique est acceptée si le tracé est justifié par un tableau de variations.
:::

:::piege Le paramètre peut aussi être dans la fonction
Si l’équation s’écrit $f(x, a) = 0$ avec un paramètre $a$ (par exemple $x^2 - 2x + a = 0$ ou $x + \dfrac{a}{x} = 2$), on peut : soit isoler $a$ et étudier une fonction de $x$, soit raisonner sur le discriminant, soit comparer les courbes $y = f_a(x)$ selon $a$. L’énoncé « selon la valeur de $a$ » impose toujours un **classement** complet : les cas d’égalité sont des solutions à part entière.
:::

## Les courbes modèles à connaître par cœur

:::formule Bibliothèque de courbes
| Fonction | Forme de la courbe | Points clés |
| --- | --- | --- |
| $x \mapsto x^2$ | parabole tournée vers le haut | sommet $(0\,;\,0)$ |
| $x \mapsto \dfrac{1}{x}$ | hyperbole, 2 branches | asymptotes $x = 0$ et $y = 0$ |
| $x \mapsto x^3 - x$ | trilobe | 3 zéros, 2 extrema |
| $x \mapsto \sqrt{x}$ | courbe montante née en $0$ | borne $0$ incluse, tangente horizontale |
| $x \mapsto \sin x$, $\cos x$ | vague bornée entre $-1$ et $1$ | période $2\pi$ |
| $x \mapsto \tan x$ | branches entre deux asymptotes | période $\pi$, asymptotes $\dfrac{\pi}{2} + k\pi$ |
| $x \mapsto \dfrac{ax + b}{cx + d}$ | hyperbole | asymptotes $x = -\dfrac{d}{c}$ et $y = \dfrac{a}{c}$ |
:::

:::erreur Les erreurs qui coûtent des points
1. Tracer une branche **à travers** une asymptote verticale.
2. Oublier les **limites aux bornes** : une courbe qui « s’arrête » en un point sans raison (racine de $\sqrt{\phantom{x}}$) ou sans flèche est fautive.
3. Dessiner une branche qui suit une asymptote du **mauvais côté** (reprendre la limite $x \to 3^-$ et non $3^+$).
4. Compter mal les solutions en oubliant les cas $k$ = valeur d’extrémum (tangence = une solution, pas deux).
5. Ne pas indiquer les équations des asymptotes ni marquer les points remarquables.
:::

## Méthode type d’exercice de BAC

:::methode Le réflexe en cinq étapes
1. **Étudier** : domaine, dérivée, variations, limites, asymptotes (le classique).
2. **Tracer** : asymptotes pointillé → points remarquables → trait plein.
3. **Paramètre** : situer $y = k$ (ou $y = a$) par rapport aux extremums et aux asymptotes.
4. **Classer** : tableau « valeur du paramètre → nombre de solutions » avec les cas d’égalité.
5. **Conclure** : phrase entière, par exemple « l’équation admet deux solutions pour $a > 4$ et aucune pour $-4 < a < 4$ ».
:::

## Ce qu’il faut retenir

- Le tracé est la **lecture** du tableau de variations et des limites : rien n’est inventé.
- Asymptotes en pointillé, courbe en trait plein, trous en croix, équations écrites à côté.
- Une **branche** : intervalle du domaine + limites aux deux extrémités + asymptote suivie.
- $f(x) = k$ : solutions = intersections avec $y = k$ ; toujours traiter les cas d’égalité (tangence).
- Cas d’égalité et classement complet du paramètre : c’est ce que le correcteur cherche en question finale.
- Connaître les **courbes modèles** permet de tracer une fonction rationnelle ou trigonométrique en quelques minutes.
