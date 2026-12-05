---
titre: Sujet type BAC — Primitives, équation différentielle et étude
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour $f(x) = (2x + 1)^3$, utilise le changement d'écriture ou la dérivation d'une puissance.
  - Pour l'équation $F'(x) = f(x)$ avec condition, calcule d'abord la primitive générale puis $C$.
  - Pour comparer $F$ et une fonction donnée, construis une fonction auxiliaire et étudie son signe.
---

## Énoncé

On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$
f(x) = (2x + 1)^3.
$$

**Partie A — Calcul de primitives**

1. Développer $(2x + 1)^3$ puis déterminer toutes les primitives de $f$ sur $\mathbb{R}$.
2. Déterminer la primitive $F$ de $f$ vérifiant $F(0) = 0$.

**Partie B — Équation différentielle**

3. Soit $G$ une fonction dérivable sur $\mathbb{R}$ telle que $G'(x) = 3x^2 e^{x^3}$. Déterminer toutes les primitives de $g(x) = 3x^2 e^{x^3}$.
4. Déterminer la solution de l'équation différentielle $G'(x) = 3x^2 e^{x^3}$ vérifiant $G(0) = 2$.

**Partie C — Comparaison**

5. Soit $H(x) = F(x) - \dfrac{(2x+1)^4}{8}$. Calculer $H'(x)$, puis conclure sur la nature de $H$.
6. En déduire une inégalité entre $F(x)$ et $\dfrac{(2x+1)^4}{8}$ pour tout $x \in \mathbb{R}$.

## Solution

**Partie A**

**1.** Développons $(2x + 1)^3$ (formule du binôme) :
$$
(2x + 1)^3 = (2x)^3 + 3(2x)^2 + 3(2x) + 1 = 8x^3 + 12x^2 + 6x + 1.
$$
On détermine une primitive terme à terme :
- de $8x^3$ : $8 \cdot \dfrac{x^4}{4} = 2x^4$ ;
- de $12x^2$ : $12 \cdot \dfrac{x^3}{3} = 4x^3$ ;
- de $6x$ : $6 \cdot \dfrac{x^2}{2} = 3x^2$ ;
- de $1$ : $x$.

$$
\boxed{\int (2x+1)^3 dx = 2x^4 + 4x^3 + 3x^2 + x + C, \quad C \in \mathbb{R}}
$$

*(1 point)*

*Vérification :* $(2x^4 + 4x^3 + 3x^2 + x)' = 8x^3 + 12x^2 + 6x + 1 = (2x+1)^3$ $ \checkmark$

**2.** La condition $F(0) = 0$ donne $0 + 0 + 0 + 0 + C = 0$, donc $C = 0$ :
$$
\boxed{F(x) = 2x^4 + 4x^3 + 3x^2 + x}
$$

*(1 point)*

**Partie B**

**3.** On reconnaît la dérivée d'une composée : posons $u(x) = x^3$, alors $u'(x) = 3x^2$ et
$$
g(x) = 3x^2 e^{x^3} = u'(x) e^{u(x)} = \big(e^{u(x)}\big)' = \big(e^{x^3}\big)'.
$$
Donc toutes les primitives de $g$ sont
$$
\boxed{G(x) = e^{x^3} + C, \quad C \in \mathbb{R}}
$$

*(2 points — 1 point pour identifier $e^{x^3}$, 1 pour la constante)*

*Vérification :* $(e^{x^3})' = e^{x^3} \times 3x^2 = 3x^2 e^{x^3}$ $ \checkmark$

**4.** $G(x) = e^{x^3} + C$ et $G(0) = 2$ :
$$
G(0) = e^0 + C = 1 + C = 2 \quad \Rightarrow \quad C = 1.
$$
$$
\boxed{G(x) = e^{x^3} + 1}
$$

*(1 point)*

**Partie C**

**5.** $H(x) = F(x) - \dfrac{(2x+1)^4}{8}$. Dérivons :
$$
H'(x) = F'(x) - \frac{4(2x+1)^3 \times 2}{8} = f(x) - (2x+1)^3 = (2x+1)^3 - (2x+1)^3 = 0.
$$
(dérivée de $(2x+1)^4$ : $4(2x+1)^3 \times 2$ par la formule de dérivation d'une puissance.)

$H'(x) = 0$ pour tout $x \in \mathbb{R}$ : donc $H$ est **constante** sur $\mathbb{R}$.

*(2 points — 1 point pour le calcul de la dérivée, 1 pour la conclusion « constante »)*

**6.** Calculons cette constante en $x = 0$ :
$$
H(0) = F(0) - \frac{(2 \times 0 + 1)^4}{8} = 0 - \frac{1}{8} = -\frac{1}{8}.
$$
Donc pour tout $x \in \mathbb{R}$ :
$$
F(x) - \frac{(2x+1)^4}{8} = -\frac{1}{8},
$$
soit
$$
\boxed{F(x) = \frac{(2x+1)^4}{8} - \frac{1}{8} \quad \text{et donc} \quad F(x) \leq \frac{(2x+1)^4}{8} \ \text{pour tout } x \in \mathbb{R}}
$$

*Vérification :* $\dfrac{(2x+1)^4}{8} - \dfrac{1}{8} = \dfrac{16x^4 + 32x^3 + 24x^2 + 8x + 1 - 1}{8} = 2x^4 + 4x^3 + 3x^2 + x = F(x)$ $ \checkmark$

*(2 points — 1 point pour la constante, 1 pour l'inégalité)*

:::methode Ce que le correcteur attend
- Le développement du binôme **écrit** avant l'intégration (ou la méthode par composée avec vérification).
- La **constante $C$** présente à chaque « toutes les primitives », puis déterminée par la condition.
- La reconnaissance d'une dérivée composée ($3x^2 e^{x^3}$) : $(e^{x^3})' = 3x^2 e^{x^3}$.
- $H' = 0 \Rightarrow H$ **constante**, constante calculée en un point : méthode de démonstration classique au BAC.
- La vérification par dérivation systématique (gain de sécurité).
:::
