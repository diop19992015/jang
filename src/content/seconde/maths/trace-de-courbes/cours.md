---
titre: Tracé de courbes
accroche: Tableaux de valeurs · Courbes de x², x³, 1/x, √x et |x|
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 8
duree: 45
demo: false
statut: publie
objectifs:
  - Tableaux de valeurs
  - Courbes de x², x³, 1/x, √x et |x|
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le tracé de courbes est une compétence attendue au BAC de série L : on demande souvent de « construire le tableau de valeurs et représenter la courbe ». Connaître les cinq courbes usuelles permet de gagner du temps et de vérifier ses calculs. C’est aussi la base de l’étude de fonctions en Première.
:::

## Tableau de valeurs

:::definition Construire un tableau de valeurs
On choisit des abscisses réparties régulièrement dans l’ensemble de définition, on calcule les images correspondantes, puis on reporte les points sur le repère.
:::

:::methode Choisir les abscisses
1. Déterminer l’**ensemble de définition** (éviter $x=0$ pour $1/x$, $x<0$ pour $\sqrt{x}$…).
2. Choisir des valeurs qui donnent des résultats simples (entiers de préférence).
3. Répartir les points régulièrement pour éviter les angles disgracieux.
4. Relier les points par une courbe **lisse**, sans angles vifs.
:::

:::exemple Tableau pour $f(x)=x^2$
| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x^2$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ |

On repère les points $(-3\,;9)$, $(-2\,;4)$… puis on trace une parabole.
:::

:::erreur Attention
Ne pas confondre la courbe et les points : le tableau ne donne que des points d’appui. De plus, il faut toujours indiquer le titre de la courbe, les axes et le choix d’échelle.
:::

## Les cinq courbes usuelles

:::formule À connaître par cœur
| Fonction | Forme de la courbe | Ensemble de définition | Remarques |
| --- | --- | --- | --- |
| $f(x)=x^2$ | parabole, sommet $(0\,;0)$ | $\mathbb{R}$ | paire, décroissante sur $]-\infty\,;0[$, croissante sur $]0\,;+\infty[$ |
| $f(x)=x^3$ | courbe en S | $\mathbb{R}$ | impaire, strictement croissante |
| $f(x)=1/x$ | hyperbole | $\mathbb{R}^*$ | impaire, décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$, négative si $x<0$ |
| $f(x)=\sqrt{x}$ | racine | $[0\,;+\infty[$ | croissante, $f(0)=0$ |
| $f(x)=\vert x\vert$ | V | $\mathbb{R}$ | paire, $f(0)=0$ |
:::

### La parabole $y=x^2$

:::remarque Symétrie
$x^2=(-x)^2$ : la courbe est symétrique par rapport à l’axe des ordonnées (fonction **paire**). Elle passe par l’origine et ne descend jamais sous l’axe des abscisses.
:::

### La courbe $y=x^3$

:::remarque Propriétés
$(-x)^3=-x^3$ : fonction **impaire**, symétrique par rapport à l’origine. Elle est croissante sur tout $\mathbb{R}$ : presque « à plat » au voisinage de l’origine, elle devient de plus en plus raide quand on s’en éloigne.
:::

### L’hyperbole $y=1/x$

:::erreur Attention
$x=0$ est interdit : la courbe a deux branches séparées par l’axe des ordonnées (asymptote). Ne jamais relier les deux branches par un trait : on dessinerait des points qui n’existent pas, puisque $f(0)$ n’est pas défini.
:::

### La racine carrée $y=\sqrt{x}$

:::remarque Définition
Seule la branche $x\geq0$ existe : la courbe commence à l’origine $(0\,;0)$ et monte en s’aplatissant. $\sqrt{x}$ n’a pas de sens pour $x<0$, et $\sqrt{x}$ est toujours positif ou nul.
:::

### La valeur absolue $y=|x|$

:::remarque Forme en V
$|x|=x$ si $x\geq0$ et $-x$ sinon : la courbe est formée de deux demi-droites se rejoignant en l’origine, avec un angle vif. Le sommet est $(0\,;0)$.
:::

## Lire et utiliser un graphique

:::methode Tracer proprement
1. Dessiner les axes avec flèches et libellés ($Ox$, $Oy$, unités).
2. Choix d’échelle : une graduation régulière, adaptée au tableau.
3. Report précis des points, avec le nom du point si demandé.
4. Courbe lisse (ou angles pour $|x|$), titre de la courbe.
:::

:::methode Résoudre $f(x)=k$ graphiquement
1. Tracer l’horizontale $y=k$.
2. Lire les abscisses des points d’intersection : ce sont les solutions.
3. Exemple : résoudre $x^2=9$ graphiquement revient à lire les abscisses des points d’intersection de la parabole et de $y=9$, soit $-3$ et $3$.
:::

:::exemple Comparer deux courbes
Sur un même graphique, tracer $y=x^2$ et $y=x+2$ : les intersections donnent les solutions de $x^2=x+2$, c’est-à-dire $x=-1$ et $x=2$.
:::

## Vocabulaire du chapitre

- **Ensemble de définition** : valeurs de $x$ pour lesquelles $f(x)$ existe.
- **Tableau de valeurs** : couples $(x\,;f(x))$ calculés avant le tracé.
- **Asymptote** : droite dont la courbe se rapproche indéfiniment sans jamais la toucher.
- **Paire** : symétrie par rapport à l’axe des ordonnées.
- **Impaire** : symétrie par rapport à l’origine.
- **Report** : positionner un point à partir de ses coordonnées.

## Ce qu’il faut retenir

- Toujours commencer par l’ensemble de définition et le tableau de valeurs.
- $x^2$ : parabole paire ; $x^3$ : croissante impaire ; $1/x$ : deux branches ; $\sqrt{x}$ : commence à 0 ; $|x|$ : forme en V.
- Ne jamais relier les branches de $1/x$.
- Un graphique correct a des axes légendés, une échelle régulière et un titre.
- Résoudre $f(x)=k$ graphiquement = lire les abscisses des intersections avec $y=k$.
