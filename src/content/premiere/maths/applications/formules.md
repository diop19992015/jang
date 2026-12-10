## Images et images réciproques

:::formule Définitions
$$
f(A) = \{f(x) \mid x \in A\} \subseteq F \qquad f^{-1}(y) = \{x \in E \mid f(x) = y\} \subseteq E
$$

$$
f^{-1}(B) = \{x \in E \mid f(x) \in B\} \subseteq E
$$
:::

:::formule Propriétés
$$
f(f^{-1}(B)) \subseteq B \qquad f^{-1}(f(A)) \supseteq A
$$

(inégalités en général **strictes** si $f$ n'est pas bijective)

$$
f(A \cup B) = f(A) \cup f(B) \qquad f^{-1}(B \cup C) = f^{-1}(B) \cup f^{-1}(C)
$$
:::

:::remarque Exemple — $f(x) = x^2$ sur $\mathbb{R}$
$$
f([-1\,;2]) = [0\,;4] \qquad f^{-1}(4) = \{-2\,;2\} \qquad f^{-1}([-1\,;4]) = [-2\,;2] \qquad f^{-1}(-4) = \varnothing
$$
:::

## Injection, surjection, bijection

:::formule Définitions (à écrire telles quelles)
| | Condition | Équivalent ensembles |
| --- | --- | --- |
| Injection | $f(x) = f(x') \Rightarrow x = x'$ | $\forall y, \ \vert f^{-1}(y)\vert \leq 1$ |
| Surjection | $\forall y \in F, \ \exists x \in E : f(x) = y$ | $\forall y, \ f^{-1}(y) \neq \varnothing$ |
| Bijection | injection + surjection | $\forall y, \ \vert f^{-1}(y)\vert = 1$ |
:::

:::methode Démonstration d'injection
1. « Soient $x$ et $x'$ de $E$ tels que $f(x) = f(x')$ » ;
2. développer et **factoriser** : $g(x)(x - x') = 0$ ;
3. dire que $g(x) \neq 0$ (ou $g(x) \neq g(x')$) ;
4. conclure $x = x'$.
:::

:::methode Démonstration de surjection
1. « Soit $y \in F$ » ;
2. résoudre $f(x) = y$ : $x = h(y)$ ;
3. vérifier $h(y) \in E$ (domaine respecté) ;
4. conclure : $y$ admet l'antécédent $h(y)$.
:::

:::formule Exemples
| Fonction | Domaine | Nature |
| --- | --- | --- |
| $3x + 2$ | $\mathbb{R}$ | bijection |
| $x^2$ | $\mathbb{R}$ | ni injection (ni sur : $-1$ sans antécédent réel) |
| $x^2$ | $[0\,;+\infty[$ | bijection vers $[0\,;+\infty[$ |
| $e^x$ | $\mathbb{R}$ | injection (pas surjection : $> 0$) |
| $\sin x$ | $\mathbb{R}$ | ni injection ni surjection |
:::

## Application réciproque

:::formule Théorème
$f : E \to F$ **bijection** $\Rightarrow \exists! \ f^{-1} : F \to E$ :
$$
f^{-1}(f(x)) = x \ \ \forall x \in E \qquad f(f^{-1}(y)) = y \ \ \forall y \in F
$$

Domaine de $f^{-1}$ : **image de $f$** (si codomaine plus grand que l'image, restreindre).
:::

:::methode Calculer $f^{-1}$
1. $y = \dfrac{ax + b}{cx + d}$ ;
2. $y(cx + d) = ax + b \Rightarrow x(yc - a) = b - yd$ ;
3. $x = \dfrac{b - yd}{yc - a}$ ;
4. $f^{-1}(x) = \dfrac{b - dx}{cx - a}$.

*Exemple :* $f(x) = \dfrac{2x + 1}{x - 3}$ : $f^{-1}(x) = \dfrac{3x + 1}{x - 2}$.
:::

## Composition

:::formule Règles
$$
(g \circ f)(x) = g(f(x)) \qquad (f \text{ d'abord})
$$

$$
(g \circ f)^{-1} = f^{-1} \circ g^{-1} \qquad \text{non commutative}
$$

$g \circ f$ définie quand **l'image de $f$ est incluse dans le domaine de $g$** ($f(E) \subseteq \text{Dom}(g)$).
:::

:::remarque Propriétés de stabilité
- $f$ et $g$ bijections $\Rightarrow g \circ f$ bijection ;
- injection $\circ$ injection = injection ; surjection $\circ$ surjection = surjection ;
- bijection $\circ$ bijection = bijection.
:::
