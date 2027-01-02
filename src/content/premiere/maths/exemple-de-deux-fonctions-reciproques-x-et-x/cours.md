---
titre: "Exemple de deux fonctions réciproques : x² et √x"
accroche: Courbes symétriques par rapport à la droite y = x
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 10
duree: 45
demo: false
objectifs:
  - Courbes symétriques par rapport à la droite y = x
---

:::remarque À quoi ça sert au BAC ?
La paire $x \mapsto x^2$ (sur $[0\,;+\infty[$) et $x \mapsto \sqrt{x}$ est l'exemple canonique de fonctions réciproques : elle permet de comprendre d'un coup les notions de **bijection**, de **fonction réciproque**, de **symétrie par rapport à la droite $y = x$** et de **composition** ($\sqrt{x^2} = x$ seulement si $x \geq 0$). Ces notions reviennent dans les sujets de BAC pour justifier une résolution d'équation, exploiter une symétrie de courbe ou définir une fonction réciproque. Comprendre cet exemple, c'est maîtriser tout le chapitre « fonction réciproque ».
:::

## Rappel : bijection et fonction réciproque

:::definition Fonction réciproque
Soit $f : I \to J$ une **bijection** de l'intervalle $I$ vers l'intervalle $J$ (strictement monotone donc injective, et son image est exactement $J$). Pour tout $y \in J$, il existe un **unique** $x \in I$ tel que $f(x) = y$. La **fonction réciproque** $f^{-1} : J \to I$ est définie par
$$
f^{-1}(y) = x \iff f(x) = y.
$$
:::

:::formule Propriétés fondamentales
$$
f : I \xrightarrow{\ \sim\ } J \quad \Longrightarrow \quad f^{-1} : J \xrightarrow{\ \sim\ } I
$$

- $\text{Dom}(f^{-1}) = \text{Im}(f)$ et $\text{Im}(f^{-1}) = \text{Dom}(f)$ : **les rôles des domaines s'échangent** ;
- $(f^{-1})^{-1} = f$ ;
- $f^{-1}(y) = x \iff f(x) = y$ (c'est la seule définition à utiliser) ;
- $f$ et $f^{-1}$ ont le **même sens de variation** (toutes deux croissantes ou toutes deux décroissantes).
:::

:::erreur Erreurs classiques
1. Écrire $f^{-1}(x) = \dfrac{1}{f(x)}$ : **faux** ! Le « $-1$ » est un exposant de fonction, pas une puissance : $f^{-1}$ n'est pas l'inverse multiplicatif.
2. Oublier de préciser le **domaine** de $f^{-1}$ : c'est l'image de $f$, pas forcément $\mathbb{R}$.
3. Composer dans le mauvais sens : $f(f^{-1}(y)) = y$ pour $y \in J$ et $f^{-1}(f(x)) = x$ pour $x \in I$ **uniquement**.
:::

## L'exemple $x^2$ et $\sqrt{x}$

:::definition Les deux fonctions
- $f : [0\,;+\infty[ \to [0\,;+\infty[$ défini par $f(x) = x^2$ ;
- $g : [0\,;+\infty[ \to [0\,;+\infty[$ défini par $g(x) = \sqrt{x}$.

$f$ est strictement croissante sur $[0\,;+\infty[$ : elle est bijective de $[0\,;+\infty[$ vers $[0\,;+\infty[$, donc elle admet une réciproque, qui est exactement $g$.
:::

:::formule Vérification de la réciprocité
Pour tout $x \geq 0$ :
$$
f(\sqrt{x}) = (\sqrt{x})^2 = x \qquad \text{et} \qquad \sqrt{f(x)} = \sqrt{x^2} = x \ (\text{car } x \geq 0).
$$

Donc bien $g = f^{-1}$, c'est-à-dire
$$
\boxed{\text{sur } [0\,;+\infty[,\ \text{la réciproque de } x \mapsto x^2 \text{ est } x \mapsto \sqrt{x}}
$$
:::

:::piege Le piège $\sqrt{x^2} = |x|$
Pour tout réel $x$, $\sqrt{x^2} = |x|$ (valeur absolue) et **non** $x$. C'est seulement sur $[0\,;+\infty[$ que $\sqrt{x^2} = x$. Ainsi, poser $f(x) = x^2$ sur $\mathbb{R}$ ne permet **pas** de dire que sa réciproque est $\sqrt{x}$ : $f$ n'est pas injective sur $\mathbb{R}$ ($f(-2) = f(2) = 4$).
:::

:::remarque Pourquoi restreindre le domaine ?
La fonction $x \mapsto x^2$ sur $\mathbb{R}$ n'est pas injective (deux antécédents $\pm\sqrt{y}$ pour chaque $y > 0$) : elle n'admet pas de réciproque. En la restreignant à $[0\,;+\infty[$, elle devient strictement croissante, donc bijective sur son image $[0\,;+\infty[$, et la réciproque existe. **Toujours préciser le domaine quand on définit une réciproque.**
:::

## Symétrie par rapport à la droite $y = x$

:::formule Théorème de symétrie
Si $f$ est définie sur $I$ et $f^{-1}$ sur $J$, alors les points $A(a\,;b)$ de la courbe de $f$ et $B(b\,;a)$ de la courbe de $f^{-1}$ sont **symétriques par rapport à la droite $y = x$** : les deux courbes sont symétriques par rapport à cette droite.
:::

:::exemple Application à $x^2$ et $\sqrt{x}$
- $A(2\,;4)$ appartient à $\mathcal{C}_{x^2}$ : le point symétrique $B(4\,;2)$ appartient à $\mathcal{C}_{\sqrt{x}}$ ;
- $A(9\,;81) \in \mathcal{C}_{x^2} \Rightarrow B(81\,;9) \in \mathcal{C}_{\sqrt{x}}$ ;
- le point $(1\,;1)$ est sur la droite $y = x$ : il est son propre symétrique, les deux courbes s'y croisent.

Vérification immédiate : $4 = 2^2$ et $2 = \sqrt{4}$.
:::

:::methode Passer d'une équation à l'autre grâce à la symétrie
L'équation $x^2 = a$ (avec $a \geq 0$) et l'équation $\sqrt{x} = a$ (avec $a \geq 0$) ont des solutions « échangées » :

- $x^2 = 4$ sur $[0\,;+\infty[$ donne $x = 2$ : le point $(2\,;4)$ est sur la courbe de $x^2$ ;
- $\sqrt{x} = 2$ donne $x = 4$ : le point $(4\,;2)$ est sur la courbe de $\sqrt{x}$.

Plus utile : si $x_0$ est solution de $f(x) = y_0$, alors $y_0$ est solution de $f^{-1}(y) = x_0$. La symétrie transforme un couple $(a\,;b)$ en $(b\,;a)$.
:::

:::remarque Lecture graphique
Si la courbe de $f$ coupe l'horizontale $y = k$ au point $(a\,;k)$, alors, par symétrie par rapport à $y = x$, la courbe de $f^{-1}$ coupe la verticale $x = k$ au point $(k\,;a)$ : $f(a) = k$ équivaut à $f^{-1}(k) = a$.
:::

## Comparaison des deux courbes

:::formule Tableau comparatif
| | $f(x) = x^2$ sur $[0\,;+\infty[$ | $g(x) = \sqrt{x}$ sur $[0\,;+\infty[$ |
| --- | --- | --- |
| Domaine | $[0\,;+\infty[$ | $[0\,;+\infty[$ |
| Image | $[0\,;+\infty[$ | $[0\,;+\infty[$ |
| Sens de variation | strictement croissante | strictement croissante |
| Point particulier | $O(0\,;0)$, $A(1\,;1)$ | $O(0\,;0)$, $A(1\,;1)$ |
| Dérivée | $f'(x) = 2x$ ($f'(0) = 0$) | $g'(x) = \dfrac{1}{2\sqrt{x}}$ sur $]0\,;+\infty[$ (pas en $0$) |
| Asymptote | aucune | aucune |
:::

:::remarque Comportement aux bornes
- Les deux courbes passent par l'origine et par $(1\,;1)$, et $x^2 < x$ sur $]0\,;1[$ tandis que $x^2 > x$ sur $]1\,;+\infty[$ ; par symétrie, $\sqrt{x} > x$ sur $]0\,;1[$ et $\sqrt{x} < x$ sur $]1\,;+\infty[$.
- $x^2$ part vers $+\infty$ rapidement, $\sqrt{x}$ y va lentement : c'est la traduction graphique du fait que $f^{-1}$ « ralentit » ce que $f$ « accélère ».
:::

## Ce qu'il faut retenir

- Une fonction admet une réciproque **si et seulement si** elle est bijective : sur un intervalle, c'est-à-dire strictement monotone, et il faut toujours **préciser le domaine et l'image**.
- Sur $[0\,;+\infty[$, la réciproque de $x \mapsto x^2$ est $x \mapsto \sqrt{x}$, et réciproquement.
- $\sqrt{x^2} = |x|$ : la réciproque de $x^2$ sur $\mathbb{R}$ n'existe pas (fonction non injective).
- Les courbes de $f$ et $f^{-1}$ sont **symétriques par rapport à la droite $y = x$** : $A(a\,;b) \in \mathcal{C}_f \iff B(b\,;a) \in \mathcal{C}_{f^{-1}}$.
- $f$ et $f^{-1}$ ont le **même sens de variation**, des domaines/images échangés, et $f(f^{-1}(y)) = y$, $f^{-1}(f(x)) = x$.
- $f^{-1}$ n'est **jamais** l'inverse multiplicatif $\dfrac{1}{f(x)}$.
