---
titre: Applications
accroche: Image directe, image réciproque · Injection, surjection, bijection · Application réciproque et composition
series: S1, S2, S3, S4, S5, STIDD
ordre: 43
duree: 45
demo: false
objectifs:
  - Image directe, image réciproque
  - Injection, surjection, bijection
  - Application réciproque et composition
---

## L’essentiel du chapitre

:::formule Images et images réciproques
$$
f(A) = \{f(x) \mid x \in A\} \qquad f^{-1}(y) = \{x \mid f(x) = y\} \qquad f^{-1}(B) = \{x \mid f(x) \in B\}
$$

$f^{-1}(y)$ est **toujours un ensemble** (vide, singleton ou plusieurs éléments).
:::

:::formule Injection, surjection, bijection
| | Antécédents de $y$ | Écriture |
| --- | --- | --- |
| Injection | **au plus un** | $f(x) = f(x') \Rightarrow x = x'$ |
| Surjection | **au moins un** | $\forall y, \exists x : f(x) = y$ |
| Bijection | **exactement un** | les deux |
:::

:::formule Application réciproque
$f$ bijection $E \to F$ $\Rightarrow \exists\, f^{-1} : F \to E$ avec
$$
f^{-1}(f(x)) = x \ \ (x \in E) \qquad f(f^{-1}(y)) = y \ \ (y \in F)
$$

Calcul : $y = f(x)$ → isoler $x$ → permuter les lettres ; domaine de $f^{-1}$ = **image de $f$**.
:::

:::formule Composition
$$
(g \circ f)(x) = g(f(x)) \quad (\text{on applique } f \text{ d'abord})
$$

$$
(g \circ f)^{-1} = f^{-1} \circ g^{-1} \quad (\text{sens inversé})
$$
:::

## Méthode express

1. **Image** $f(A)$ : calculer $f$ sur les éléments (ou les bornes, en étudiant la variation).
2. **Antécédents** $f^{-1}(y)$ : résoudre $f(x) = y$ et **donner l'ensemble** des solutions.
3. **Injection** : poser $f(x) = f(x')$, factoriser, conclure $x = x'$.
4. **Surjection** : prendre $y$ quelconque, résoudre $f(x) = y$, vérifier $x \in E$.
5. **Réciproque** : isoler $x$ dans $y = f(x)$, permuter, préciser le domaine.
6. **Composition** : remplacer $x$ par $f(x)$ dans $g$, puis simplifier.

:::erreur Les erreurs qui coûtent des points
1. $f^{-1}(4) = 2$ au lieu de $f^{-1}(4) = \{-2\,;2\}$ (oubli de l'ensemble).
2. Prouver la surjection avec un seul exemple.
3. Écrire $f^{-1}(x) = \dfrac{1}{f(x)}$.
4. Composition dans le mauvais sens ($g(f(x))$ vs $f(g(x))$).
5. Oublier de donner le **domaine** de $f^{-1}$ (image de $f$).
:::

## Vocabulaire

- **Image directe** $f(A)$ : ensemble des images des éléments de $A$.
- **Image réciproque** $f^{-1}(B)$ : ensemble des antécédents des éléments de $B$.
- **Antécédent** : $x$ tel que $f(x) = y$.
- **Injection / surjection / bijection** : au plus un / au moins un / exactement un antécédent.
- **Application réciproque** $f^{-1}$ : bijection inverse, uniquement si $f$ est bijective.
- **Composition** $g \circ f$ : $x \mapsto g(f(x))$.
- **Codomaine** : ensemble d'arrivée $F$ (distinct de l'image $f(E)$).
