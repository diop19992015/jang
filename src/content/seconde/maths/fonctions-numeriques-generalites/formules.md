## Ensemble de définition

:::formule Cas classiques
| Fonction | Condition | Ensemble de définition |
| --- | --- | --- |
| $\dfrac{1}{g(x)}$ | $g(x)\neq0$ | $\mathbb{R}\setminus\{\text{zéros de }g\}$ |
| $\sqrt{g(x)}$ | $g(x)\geq0$ | résolution de l’inéquation |
| $\sqrt{\dfrac{1}{g(x)}}$ | $g(x)>0$ | racine et dénominateur : strict |
| $\dfrac{1}{\sqrt{g(x)}}$ | $g(x)>0$ | strict |
:::

:::remarque Exemples résolus
- $\dfrac{1}{x^2-4}$ : $x^2-4\neq0 \iff x\neq\pm2$, donc $D=]-\infty\,;-2[\cup]-2\,;2[\cup]2\,;+\infty[$.
- $\sqrt{3x-6}$ : $3x-6\geq0 \iff x\geq2$, donc $D=[2\,;+\infty[$.
:::

## Sens de variation

:::formule Fonction affine
$f(x)=ax+b$ : sens donné par le signe de $a$.
:::

:::formule Lecture graphique
| Courbe | Variation |
| --- | --- |
| monte de gauche à droite | croissante |
| descend | décroissante |
| horizontale | constante |
:::

:::remarque Précision
Sur un intervalle donné, une fonction peut être croissante puis décroissante (parabole). Toujours préciser **sur quel intervalle** porte la variation.
:::

## Parité

:::formule Définitions
$$
f \text{ paire} \iff f(-x)=f(x), \qquad f \text{ impaire} \iff f(-x)=-f(x)
$$

Conditions : $D$ doit être **symétrique** par rapport à 0 (si $x\in D$ alors $-x\in D$).
:::

| Fonction | $f(-x)$ | Nature | Symétrie |
| --- | --- | --- | --- |
| $x^2$ | $x^2$ | paire | axe $(Oy)$ |
| $x^3$ | $-x^3$ | impaire | origine |
| $x^2+1$ | $x^2+1$ | paire | axe $(Oy)$ |
| $x^3+x$ | $-x^3-x$ | impaire | origine |
| $x^2+x$ | $x^2-x$ | ni l’un ni l’autre | — |

:::remarque Opérations
- Somme de deux fonctions paires : paire.
- Produit de deux fonctions paires ou de deux impaires : paire.
- Produit d’une paire et d’une impaire : impaire.
:::

## Résolution graphique

:::formule Problèmes types
| Équation / inéquation | Lecture graphique |
| --- | --- |
| $f(x)=k$ | abscisses des intersections avec $y=k$ |
| $f(x)>k$ | $x$ où la courbe est au-dessus de $y=k$ |
| $f(x)<k$ | $x$ où la courbe est en dessous |
| $f(x)=g(x)$ | intersections des deux courbes |
| $f(x)=0$ | abscisses des points où la courbe coupe $(Ox)$ |
:::

:::remarque Nombre de solutions
Si l’horizontale $y=k$ ne coupe pas la courbe, $f(x)=k$ n’a aucune solution. Si elle la touche en un sommet, une seule solution. Si elle la coupe en deux points, deux solutions (cas de la parabole).
:::
