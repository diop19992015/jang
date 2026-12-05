---
titre: Primitives usuelles et condition initiale
difficulte: 1
type: entrainement
indices:
  - Décompose le polynôme en chaque puissance avant d'intégrer.
  - N'oublie pas $+ C$ quand on demande toutes les primitives.
  - Pour la condition initiale, remplace $x$ par la valeur donnée pour déterminer $C$.
---

## Énoncé

On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$
f(x) = 4x^3 - 2x + 5.
$$

1. Déterminer toutes les primitives de $f$ sur $\mathbb{R}$.
2. Déterminer la primitive $F$ de $f$ vérifiant $F(0) = 1$.

On considère ensuite la fonction $g$ définie sur $]0\,;+\infty[$ par
$$
g(x) = \frac{3}{x} + 2e^{2x} - \cos x.
$$

3. Déterminer toutes les primitives de $g$ sur $]0\,;+\infty[$.
4. Vérifier votre résultat en dérivant.

## Solution

**1.** On intégrer terme à terme. La primitive de $4x^3$ est $4 \cdot \dfrac{x^4}{4} = x^4$, celle de $-2x$ est $-2 \cdot \dfrac{x^2}{2} = -x^2$, celle de $5$ est $5x$. Donc
$$
\boxed{F(x) = x^4 - x^2 + 5x + C, \quad C \in \mathbb{R}}
$$
ce sont toutes les primitives de $f$ sur $\mathbb{R}$.

**2.** On cherche $C$ tel que $F(0) = 1$ :
$$
F(0) = 0^4 - 0^2 + 5 \times 0 + C = C = 1.
$$
Donc
$$
\boxed{F(x) = x^4 - x^2 + 5x + 1}
$$

*Vérification :* $F'(x) = 4x^3 - 2x + 5 = f(x)$ $ \checkmark$ et $F(0) = 1$ $ \checkmark$

**3.** Sur $]0\,;+\infty[$ :
- primitive de $\dfrac{3}{x}$ : $3\ln x$ (car $x > 0$, on n'a pas besoin de $|x|$) ;
- primitive de $2e^{2x}$ : $2 \cdot \dfrac{e^{2x}}{2} = e^{2x}$ ;
- primitive de $-\cos x$ : $-\sin x$.

Donc
$$
\boxed{G(x) = 3\ln x + e^{2x} - \sin x + C, \quad C \in \mathbb{R}}
$$

**4. Vérification par dérivation.**
$$
G'(x) = 3 \cdot \frac{1}{x} + 2e^{2x} - \cos x = \frac{3}{x} + 2e^{2x} - \cos x = g(x) \ \checkmark
$$

La dérivée de $3\ln x$ est $\dfrac{3}{x}$ $ \checkmark$, celle de $e^{2x}$ est $2e^{2x}$ $ \checkmark$, celle de $-\sin x$ est $-\cos x$ $ \checkmark$ : tout concorde.

:::remarque Le réflexe « dériver pour vérifier »
Le contrôle par dérivation prend 10 secondes et évite la faute classique de sens (dérivée au lieu de primitive). À systématiser avant de rendre la copie.
:::
