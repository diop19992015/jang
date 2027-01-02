---
titre: Plan d’étude d’une fonction
accroche: Ensemble de définition, limites, parité · Tableau de variation et tracé
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 7
duree: 45
demo: false
objectifs:
  - Ensemble de définition, limites, parité
  - Tableau de variation et tracé
---

:::remarque À quoi ça sert au BAC ?
Le « plan d’étude » est le squelette de tous les grands exercices d’analyse du BAC : le problème d’analyse est souvent la partie la plus lourde du barème. Un plan d’étude bien exécuté (domaine, limites, parité, dérivée, variations, tracé) fait gagner des points même si le reste du sujet est difficile. C’est aussi la compétence qui permet de résoudre graphiquement des équations et des inéquations.
:::

## Le plan d’étude en 7 étapes

:::methode Le plan type (à apprendre par cœur)
1. **Domaine de définition** $D_f$ : dénominateurs $\neq 0$, racines $\geq 0$ (et logarithmes $> 0$ en Terminale).
2. **Parité et symétries** : $f(-x)$ comparé à $f(x)$ (si le domaine est symétrique).
3. **Limites aux bornes du domaine** et, si nécessaire, limites aux points de discontinuité.
4. **Dérivée** $f'(x)$, factorisée, et **signe** de $f'(x)$ (tableau de signes).
5. **Tableau de variations** : signe de $f'$, valeurs remarquables, limites.
6. **Tracé** : branches, asymptotes, points particuliers (intersections aux axes).
7. **Lecture** : tangentes horizontales, nombre de solutions de $f(x) = k$, inéquations.
:::

:::remarque Ce qu’un correcteur cherche à voir
Un tableau de variations **complet** (limites comprises), un domaine **écrit**, et un tracé **cohérent** avec le tableau : ce sont trois items distincts du barème. Ne jamais sauter une étape « parce qu’elle est facile ».
:::

## Étape 1 : le domaine

:::formule Règles
$$
D_f = \left\{ x \ : \ \text{toutes les conditions d’existence sont vérifiées} \right\}
$$

- $\dfrac{1}{g(x)}$ : exclure les zéros de $g$ ;
- $\sqrt{g(x)}$ : imposer $g(x) \geq 0$ ;
- $\ln g(x)$ (en Terminale) : imposer $g(x) > 0$ ;
- intersection de toutes les conditions.
:::

:::exemple Domaine de $f(x) = \dfrac{\sqrt{x}}{x - 4}$
Il faut $x \geq 0$ (racine) et $x \neq 4$ (dénominateur). Donc
$$
D_f = [0\,;\,4[ \ \cup \ ]4\,;\,+\infty[.
$$
:::

## Étape 2 : parité et symétries

:::formule Test
Si le domaine n’est pas symétrique par rapport à $0$, $f$ n’est ni paire ni impaire. Sinon, on compare $f(-x)$ à $f(x)$ et à $-f(x)$.

Si $f$ est paire, on n’étudie que $x \geq 0$ : le graphe se déduit par symétrie. Si $f$ est impaire, même chose avec la symétrie par rapport à l’origine.
:::

:::remarque Gain de temps au BAC
Détecter la parité permet de réduire l’étude de moitié : c’est un point souvent valorisé (« on exploite la parité »).
:::

## Étape 3 : les limites

:::formule Limites à calculer systématiquement
- aux **bornes du domaine** : $\lim_{x \to a^+}$, $\lim_{x \to b^-}$, $\lim_{x \to \pm\infty}$ ;
- aux **points de discontinuité** (valeurs exclues) ;
- le signe de l’infini ($\pm\infty$) : regarder le terme dominant ou faire un tableau de signes.
:::

:::exemple Limites de $f(x) = \dfrac{2x + 1}{x - 3}$
- $\lim_{x \to 3^+} \dfrac{2x+1}{x-3} = \dfrac{7}{0^+} = +\infty$ (numérateur positif vers $7$) ;
- $\lim_{x \to 3^-} = -\infty$ ;
- $\lim_{x \to \pm\infty} f(x) = 2$ (degrés égaux, rapport $2/1$).

La droite $y = 2$ est une **asymptote horizontale** et $x = 3$ une **asymptote verticale**.
:::

:::methode Calculer $\lim \dfrac{P}{Q}$ à l’infini
Diviser numérateur et dénominateur par la plus grande puissance de $x$, ou comparer les degrés : $\deg P < \deg Q \Rightarrow 0$ ; degrés égaux $\Rightarrow$ rapport des coefficients principaux.
:::

## Étapes 4 et 5 : dérivée et variations

:::formule Ce qu’il faut produire
$f'(x)$ factorisé, tableau de signes de $f'(x)$, puis tableau de variations avec :
- les valeurs de $f$ aux points où $f'(x) = 0$ ;
- les **limites** de $f$ aux bornes du domaine.
:::

:::exemple Tableau complet (extrait)
| $x$ | $0$ | | $2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $4$ | $\searrow$ | $1$ |

Ici la limite en $0^+$ vaut $-\infty$ et la limite en $+\infty$ vaut $1$ (asymptote horizontale).
:::

## Étape 6 : le tracé

:::methode Règles de tracé
1. Reporter le **domaine** (parenthèses exclues, crochets inclus).
2. Placer les **asymptotes** en pointillés (verticales et horizontales).
3. Tracer les **branches** en respectant les limites et les variations.
4. Passer par les **points remarquables** : extrêmes, intersections avec les axes ($f(0)$ si $0 \in D_f$, solutions de $f(x) = 0$).
5. Vérifier la cohérence : parité respectée, croissances/décroissances conformes.
:::

:::erreur Erreurs qui coûtent des points
1. Domaine absent ou incomplet (une condition oubliée).
2. Limites non mises au tableau : le correcteur ne peut pas valider les branches.
3. Asymptotes oubliées alors que les limites les révèlent.
4. Courbe tracée « à la main » sans lien avec le tableau (branche du mauvais côté de l’asymptote).
5. Points de discontinuité dessinés en trait plein (ils doivent être **exclus** : point blanc ou croix).
:::

## Étape 7 : exploiter le plan d’étude

:::formule Équations et inéquations graphiques
- $f(x) = k$ : nombre d’intersections avec l’horizontale $y = k$ ;
- $f(x) > k$ : abscisses où la courbe est au-dessus de $y = k$ ;
- $f(x) > g(x)$ : abscisses où la courbe de $f$ est **au-dessus** de celle de $g$.
:::

:::exemple Lecture de graphe
Reprenons le tableau précédent : $\lim_{x \to 0^+} f = -\infty$, un maximum $4$ en $2$, et $\lim_{x \to +\infty} f = 1$.
- $f(x) = 0$ admet exactement **une** solution, dans $]0\,;\,2[$ : après $2$, $f$ décroît de $4$ vers $1$ et reste donc strictement supérieure à $1$.
- $f(x) = 2$ admet exactement **deux** solutions, une dans $]0\,;\,2[$ et une dans $]2\,;\,+\infty[$, car $1 < 2 < 4$.
- $f(x) > 3$ sur un intervalle ouvert contenant $2$.
:::

## Ce qu’il faut retenir

- Le plan d’étude suit **toujours** le même ordre : domaine → parité → limites → dérivée → variations → tracé → lecture.
- Le domaine est obligatoire : une étude sans domaine est **incomplète**.
- Les limites aux bornes complètent le tableau de variations et révèlent les asymptotes.
- Le tracé doit être **cohérent** avec le tableau : c’est un item de barème distinct.
- Le plan d’étude sert à résoudre graphiquement équations, inéquations et comparaisons de fonctions.
