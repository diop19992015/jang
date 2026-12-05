---
titre: Sujet type BAC — Bijections, réciproque et composition
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour l'injection, pose $f(x) = f(x')$ et factorise en $(x - x')$.
  - Pour la surjection, résous $f(x) = y$ et vérifie que $x$ appartient bien au domaine.
  - Pour la réciproque, isole $x$ dans $y = f(x)$ puis permute les lettres ; pour la composition, applique $f$ d'abord.
---

## Énoncé

On considère la fonction $f$ définie sur $]1\,;+\infty[$ par
$$
f(x) = \frac{3x}{x - 1}.
$$

**Partie A — Nature de $f$**

1. Démontrer que $f$ est injective sur $]1\,;+\infty[$.
2. Démontrer que $f$ est surjective de $]1\,;+\infty[$ vers $]3\,;+\infty[$.
3. En déduire que $f$ est une bijection de $]1\,;+\infty[$ vers $]3\,;+\infty[$.

**Partie B — Application réciproque**

4. Déterminer $f^{-1}$.
5. Calculer $f^{-1}(6)$ puis vérifier.

**Partie C — Composition**

Soient $g : x \mapsto x + 2$ définie sur $\mathbb{R}$, et $h = f \circ g$.

6. Déterminer l'ensemble de définition de $h$ et donner son expression.
7. Calculer $h(2)$.

**Partie D — Images et images réciproques**

8. Calculer $f(]1\,;3])$.
9. Calculer $f^{-1}([6\,;+\infty[)$.

## Solution

**Partie A**

**1. Injection.** Soient $x$ et $x'$ de $]1\,;+\infty[$ tels que $f(x) = f(x')$ :
$$
\frac{3x}{x - 1} = \frac{3x'}{x' - 1} \iff 3x(x' - 1) = 3x'(x - 1) \iff xx' - x = xx' - x' \iff -x = -x' \iff x = x'.
$$
(On peut simplifier par $3$ car $3 \neq 0$, et multiplier par $(x-1)(x'-1) > 0$ car $x, x' > 1$.) Donc $f$ est **injective**.

*(2 points)*

**2. Surjection.** Soit $y \in ]3\,;+\infty[$. Résolvons $f(x) = y$ :
$$
\frac{3x}{x - 1} = y \iff 3x = y(x - 1) = yx - y \iff 3x - yx = -y \iff x(3 - y) = -y.
$$
Comme $y > 3$ : $3 - y \neq 0$ et
$$
x = \frac{-y}{3 - y} = \frac{y}{y - 3}.
$$
Vérifions que $x > 1$ : $y > 3$ donc $y - 3 > 0$ et $y = (y - 3) + 3 > y - 3$, d'où $\dfrac{y}{y - 3} > 1$ $ \checkmark$

Tout $y \in ]3\,;+\infty[$ admet donc l'antécédent $\dfrac{y}{y - 3} \in ]1\,;+\infty[$ : $f$ est **surjective** vers $]3\,;+\infty[$.

*(2 points)*

**3.** $f$ est à la fois injective et surjection : c'est une **bijection** de $]1\,;+\infty[$ vers $]3\,;+\infty[$. En particulier, $f^{-1}$ existe.

*(1 point)*

**Partie B**

**4.** De $y = \dfrac{3x}{x - 1}$ (avec $x > 1$), on a isolé : $x = \dfrac{y}{y - 3}$. En permutant les lettres :
$$
\boxed{f^{-1}(x) = \frac{x}{x - 3}, \quad x \in ]3\,;+\infty[}
$$

*(2 points)*

**5.**
$$
f^{-1}(6) = \frac{6}{6 - 3} = \frac{6}{3} = 2.
$$
$$
\boxed{f^{-1}(6) = \{2\} \ \text{(et } f(2) = \frac{6}{1} = 6 \text{ : vérifié} \ \checkmark)}
$$

*(1 point)*

**Partie C**

**6.** $h = f \circ g$ : on applique $g$ d'abord. $g(\mathbb{R}) = \mathbb{R}$, donc il faut $g(x) = x + 2 \in ]1\,;+\infty[$ :
$$
x + 2 > 1 \iff x > -1.
$$
$$
\boxed{\text{Domaine de } h : \ ]-1\,;+\infty[ \qquad h(x) = f(x + 2) = \frac{3(x + 2)}{(x + 2) - 1} = \frac{3x + 6}{x + 1}}
$$

*(2 points)*

**7.**
$$
h(2) = \frac{3 \times 2 + 6}{2 + 1} = \frac{12}{3} = \boxed{4}
$$

*Vérification :* $g(2) = 4$, $f(4) = \dfrac{12}{3} = 4$ $ \checkmark$

*(1 point)*

**Partie D**

**8.** $f$ est croissante ou décroissante sur $]1\,;+\infty[$ ? Calculons : $f(x) = \dfrac{3x}{x-1} = \dfrac{3(x-1) + 3}{x - 1} = 3 + \dfrac{3}{x - 1}$. Comme $\dfrac{3}{x-1}$ est **décroissante** sur $]1\,;+\infty[$, $f$ est décroissante.

Donc $f(]1\,;3]) = [f(3)\,;+\infty[$ (borne gauche exclue → image bornée par $f(3)$ incluse car $3$ est atteint).
$$
f(3) = \frac{9}{2} = 4{,}5.
$$
$$
\boxed{f(]1\,;3]) = \left[\frac{9}{2}\,;+\infty\right[}
$$

*(2 points)*

**9.** $f^{-1}([6\,;+\infty[) = \{x > 1 \mid f(x) \geq 6\}$. Résolvons $f(x) \geq 6$ :
$$
3 + \frac{3}{x - 1} \geq 6 \iff \frac{3}{x - 1} \geq 3 \iff \frac{1}{x - 1} \geq 1 \iff 1 \geq x - 1 \iff x \leq 2
$$
(possible car $x - 1 > 0$ : on multiplie par $x - 1 > 0$ sans changer le sens).

En tenant compte de $x > 1$ :
$$
\boxed{f^{-1}([6\,;+\infty[) = \ ]1\,;2]}
$$

*Vérification :* $f(2) = 6$ $ \checkmark$ et $f$ décroissante : pour $x \leq 2$, $f(x) \geq 6$ $ \checkmark$

*(2 points)*

:::methode Ce que le correcteur attend
- Injection et surjection **démontrées séparément** (deux paragraphes), avec la résolution $f(x) = y$ pour la surjection.
- $f^{-1}$ donnée **avec son domaine** ($]3\,;+\infty[$ = image de $f$).
- Composition : domaine calculé **avant** l'expression, $g$ appliquée **en premier**.
- Images : sens de variation **déterminé** (méthode $3 + \dfrac{3}{x-1}$) avant de donner l'image d'un intervalle.
- L'image d'un intervalle ouvert à gauche : la borne $f(1^+)$ est une limite, d'où l'interval ouvert côté $+\infty$.
:::
