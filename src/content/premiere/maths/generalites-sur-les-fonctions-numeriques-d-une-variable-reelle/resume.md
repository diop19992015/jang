---
titre: Généralités sur les fonctions numériques d’une variable réelle
accroche: Fonctions associées · Éléments de symétrie, parité, périodicité · Sens de variation d’une composée
series: S2, S4, S5
ordre: 35
duree: 45
demo: false
objectifs:
  - Fonctions associées
  - Éléments de symétrie, parité, périodicité
  - Sens de variation d’une composée
---

## L’essentiel du chapitre

:::formule Fonctions associées
$$
|x| = \sqrt{x^2} \qquad |x| = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x < 0 \end{cases} \qquad \sqrt{x^2} = |x|
$$

Domaines : $x^2, |x| : \mathbb{R}$ · $\sqrt{x} : [0\,;+\infty[$ · $\dfrac{1}{x} : \mathbb{R}^*$ · $\ln x : ]0\,;+\infty[$.
:::

:::formule Parité
$$
\text{paire} \iff f(-x) = f(x) \ \text{(symétrie axe } y) \qquad \text{impaire} \iff f(-x) = -f(x) \ \text{(origine)}
$$

Prérequis : domaine **symétrique** par rapport à $0$.
:::

:::formule Périodicité
$$
f(x + T) = f(x) \ \forall x \in D \qquad \text{période } T \neq 0
$$

Ex. : $\sin$, $\cos$ : période $2\pi$ ; $\tan$ : période $\pi$. Si $T$ période alors $nT$ l'est aussi.
:::

:::formule Sens de variation d’une composée
| $g$ | $f$ sur $g(I)$ | $f \circ g$ |
| --- | --- | --- |
| $+$ | $+$ | $+$ (croissante) |
| $+$ | $-$ | $-$ (décroissante) |
| $-$ | $+$ | $-$ (décroissante) |
| $-$ | $-$ | $+$ (croissante) |
:::

## Méthode express

1. **Parité** : domaine symétrique ? → calculer $f(-x)$ → comparer à $f(x)$ et $-f(x)$ → conclure.
2. **Périodicité** : chercher $T$ tel que $f(x + T) = f(x)$ **pour tout $x$** ; donner la plus petite période.
3. **Composée** : identifier $f$ et $g$ ; donner le sens de $g$ ; le sens de $f$ **sur $g(I)$** ; appliquer la règle des signes.
4. **Tableau de variation** : combiner les deux règles ligne par ligne.
5. En démonstration : écrire **toutes les hypothèses** (« $g$ croissante sur $I$, $f$ décroissante sur $g(I)$ »).

:::erreur Les erreurs qui coûtent des points
1. Parité affirmée sans vérifier le domaine symétrique.
2. « $f(-x) \neq f(x)$ donc $f$ est impaire » : il faut aussi $f(-x) = -f(x)$, sinon **ni paire ni impaire**.
3. Périodicité conclue à partir d'un seul point.
4. Sens de $f$ pris « en général » au lieu de **sur l'image de $g$**.
5. Signe de la composée : confondre $+ \times - = -$ et $- \times - = +$.
:::

## Vocabulaire

- **Fonction associée** : fonction usuelle utilisée comme composant ($|x|$, $x^2$…).
- **Domaine symétrique** : $x \in D \Rightarrow -x \in D$.
- **Fonction paire / impaire** : $f(-x) = f(x)$ / $f(-x) = -f(x)$.
- **Symétrie** : axe des ordonnées (paire) / origine (impaire).
- **Période** : décalage laissant la fonction invariable ; **plus petite période**.
- **Sens de variation d’une composée** : règle des signes sur le tableau.
- **Image de $g$** : ensemble des valeurs de $g$ sur l'intervalle étudié.
