## Images et antécédents

:::formule Image directe
$$
f(A) = \{f(x) \ ; \ x \in A\}
$$
:::

:::formule Image réciproque
$$
f^{-1}(B) = \{x \in E \ ; \ f(x) \in B\}
$$
:::

:::formule Lien entre les deux
$$
f(x) = b \iff x \in f^{-1}(\{b\}) \qquad b \in f(A) \iff A \cap f^{-1}(\{b\}) \neq \varnothing
$$
:::

:::remarque Propriétés utiles
- $f(f^{-1}(B)) \subset B$ et $f^{-1}(f(A)) \supset A$.
- $f(A \cup B) = f(A) \cup f(B)$ ; $f^{-1}(B_1 \cup B_2) = f^{-1}(B_1) \cup f^{-1}(B_2)$.
:::

## Ensembles de définition

:::formule Règles d’exclusion
| Expression | Condition | Exemple | $D_f$ |
| --- | --- | --- | --- |
| $\dfrac{1}{g(x)}$ | $g(x) \neq 0$ | $\dfrac{1}{x^2 - 4}$ | $\mathbb{R} \setminus \{-2\,;\,2\}$ |
| $\sqrt{g(x)}$ | $g(x) \geq 0$ | $\sqrt{5 - x}$ | $]-\infty\,;\,5]$ |
| $\dfrac{1}{\sqrt{g(x)}}$ | $g(x) > 0$ | $\dfrac{1}{\sqrt{x+1}}$ | $]-1\,;\,+\infty[$ |
| $\ln g(x)$ | $g(x) > 0$ | $\ln(2x - 6)$ | $]3\,;\,+\infty[$ |
:::

:::formule Ensemble de définition d’une fonction définie par morceaux
$D_f$ = réunion des ensembles de définition de chaque morceau ; vérifier qu’il n’y a pas de recouvrement contradictoire.
:::

## Parité

:::formule Conditions
$$
\text{Paire} : f(-x) = f(x) \qquad \text{Impaire} : f(-x) = -f(x)
$$

Préalable : $E$ doit être **symétrique** par rapport à $0$.
:::

:::formule Cas usuels
| Fonction | Domaine | Parité |
| --- | --- | --- |
| $x^2$, $x^4$, $\vert x\vert$, $\cos x$ | $\mathbb{R}$ (symétrique) | paire |
| $x$, $x^3$, $\sin x$, $\dfrac{1}{x}$ | $\mathbb{R}$ ou $\mathbb{R}^*$ | impaire |
| $x^2 + x$, $x + 1$ | $\mathbb{R}$ | ni paire ni impaire |
| $\sqrt{x}$ | $[0\,;\,+\infty[$ | ni paire ni impaire (domaine non symétrique) |
:::

:::remarque Opérations sur la parité
- paire + paire = paire ;
- impaire + impaire = impaire ;
- paire + impaire = ni l’une ni l’autre (sauf cas particulier) ;
- paire $\times$ paire = paire ; impaire $\times$ impaire = paire ; paire $\times$ impaire = impaire.
:::

## Lecture de graphe

:::formule À lire sur le graphe
- $f(a) = b$ : ordonnée du point d’abscisse $a$.
- Nombre de solutions de $f(x) = k$ : nombre d’intersections avec $y = k$.
- $f(x) \leq k$ : abscisses où la courbe est **sous** (ou sur) l’horizontale $y = k$.
- Extrémum local : « vallée » ou « colline » de la courbe.
:::

:::remarque Antécédents et images
Une équation du type $f(x) = k$ peut avoir 0, 1 ou plusieurs solutions : le nombre d’antécédents n’est pas forcément $1$. À l’inverse, $f(A)$ est toujours non vide si $A$ l’est.
:::
