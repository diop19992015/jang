---
titre: Réciproque de x² et symétrie par rapport à y = x
difficulte: 1
type: entrainement
indices:
  - Pour que $f^{-1}$ existe sur $I$, il faut que $f$ soit strictement monotone sur $I$ : vérifie le sens de variation de $x^2$ sur $]-\infty\,;0]$.
  - Pour calculer $f^{-1}(9)$, cherche $x \geq 0$ tel que $x^2 = 9$.
  - Le point symétrique s'obtient en échangeant abscisse et ordonnée.
---

## Énoncé

On considère les deux fonctions :
$$
f : [0\,;+\infty[ \to [0\,;+\infty[, \quad f(x) = x^2,
\qquad
h : ]-\infty\,;0] \to [0\,;+\infty[, \quad h(x) = x^2.
$$

1. Justifier que $f$ admet une fonction réciproque $f^{-1}$, puis donner le domaine et l'image de $f^{-1}$.
2. Calculer $f^{-1}(9)$ et $f^{-1}\left(\dfrac{1}{4}\right)$.
3. De même, justifier que $h$ admet une réciproque $h^{-1}$ et donner son expression.
4. Le point $B(9\,;3)$ appartient-il à la courbe de $f^{-1}$ ? Donner son symétrique par rapport à la droite $y = x$ et préciser à quelle courbe il appartient. Même question avec le point $C(9\,;-3)$ et la courbe de $h^{-1}$.
5. Calculer $\sqrt{(-5)^2}$ puis expliquer pourquoi la réciproque de $x \mapsto x^2$ sur $\mathbb{R}$ n'existe pas.

## Solution

**1. Existence de $f^{-1}$.**

La fonction $f(x) = x^2$ est un polynôme du second degré avec $a = 1 > 0$ : elle est décroissante sur $]-\infty\,;0]$ et strictement croissante sur $[0\,;+\infty[$. Restreinte à $I = [0\,;+\infty[$, elle est donc **strictement croissante**, donc **injective** ; de plus son image est bien $[0\,;+\infty[$ (elle vaut $0$ en $0$ et tend vers $+\infty$).

$f$ est donc bijective de $[0\,;+\infty[$ vers $[0\,;+\infty[$ : elle admet une réciproque $f^{-1} : [0\,;+\infty[ \to [0\,;+\infty[$.

- **Domaine de $f^{-1}$** : $\text{Im}(f) = [0\,;+\infty[$ ;
- **Image de $f^{-1}$** : $\text{Dom}(f) = [0\,;+\infty[$.

**2. Calculs d'images réciproques.**

$f^{-1}(9)$ : on cherche $x \geq 0$ tel que $x^2 = 9$. Les solutions de $x^2 = 9$ sont $\pm 3$, mais seules les valeurs du domaine $[0\,;+\infty[$ sont acceptées :
$$
\boxed{f^{-1}(9) = 3}
$$

$f^{-1}\left(\dfrac{1}{4}\right)$ : on cherche $x \geq 0$ tel que $x^2 = \dfrac{1}{4}$, soit $x = \dfrac{1}{2}$ (la valeur négative $-\dfrac{1}{2}$ est exclue du domaine) :
$$
\boxed{f^{-1}\left(\frac{1}{4}\right) = \frac{1}{2}}
$$

**3. Réciproque de $h$.**

Sur $]-\infty\,;0]$, $h(x) = x^2$ est **strictement décroissante** (le polynôme décroît jusqu'au sommet d'abscisse $0$) : elle est donc injective, et son image est $[0\,;+\infty[$ (elle vaut $0$ en $0$ et tend vers $+\infty$ quand $x \to -\infty$).

$h$ est bijective de $]-\infty\,;0]$ vers $[0\,;+\infty[$ : elle admet une réciproque.

Pour calculer : $y = x^2$ avec $x \leq 0$ donne $x = -\sqrt{y}$ (branche négative). Donc
$$
\boxed{h^{-1} : [0\,;+\infty[ \to \,]-\infty\,;0], \quad h^{-1}(x) = -\sqrt{x}}
$$

*Vérification :* $h^{-1}(4) = -2$ et $h(-2) = 4$ $ \checkmark$

**4. Symétrie par rapport à $y = x$.**

$B(9\,;3)$ : sur la courbe de $f^{-1}$, on aurait $f^{-1}(9) = 3$ ce qui est exactement vrai (question 2). Donc **oui**, $B(9\,;3)$ appartient à $\mathcal{C}_{f^{-1}}$.

Le symétrique de $B(9\,;3)$ par rapport à la droite $y = x$ s'obtient en échangeant abscisse et ordonnée :
$$
\boxed{A(3\,;9)}
$$
Il appartient à la courbe de $f$ ($3 \geq 0$ et $3^2 = 9$), ce qui est cohérent puisque $f^{-1}$ est la réciproque de $f$. Attention : il n'est pas sur la courbe de $h$, car $3 \notin \,]-\infty\,;0]$.

De même, $h^{-1}(9) = -\sqrt{9} = -3$ : le point $C(9\,;-3)$ appartient à la courbe de $h^{-1}$. Son symétrique par rapport à $y = x$ est $(-3\,;9)$, qui appartient à la courbe de $h$ puisque $-3 \leq 0$ et $(-3)^2 = 9$.

**5. Pourquoi pas de réciproque sur $\mathbb{R}$.**

$$
\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|
$$

Sur $\mathbb{R}$, la fonction $x \mapsto x^2$ n'est pas injective : $(-5)^2 = 5^2 = 25$, donc la valeur $25$ aurait **deux** antécédents. Or une fonction réciproque doit être une fonction : elle ne peut associer qu'un seul résultat à chaque valeur. $x \mapsto x^2$ n'admet donc **pas** de réciproque sur $\mathbb{R}$ — il faut restreindre le domaine à $[0\,;+\infty[$ (ou à $]-\infty\,;0]$).

:::remarque Le réflexe
Avant de donner $f^{-1}$, toujours vérifier : (1) injectivité (monotonie), (2) domaine et image **échangés**, (3) branche choisie ($+\sqrt{}$ ou $-\sqrt{}$) conforme au domaine de départ.
:::
