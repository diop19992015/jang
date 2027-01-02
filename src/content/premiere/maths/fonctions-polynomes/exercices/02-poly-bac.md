---
titre: Sujet type BAC — Second degré, tangente et optimisation
difficulte: 3
type: bac
indices:
  - Reconnais la structure $ax^2 + bx + c$ avec $a = -1$ : parabole orientée vers le bas.
  - Le sommet se calcule avec $x_S = -\dfrac{b}{2a}$ et $f(x_S) = -\dfrac{\Delta}{4a}$.
  - Pour le rectangle, paramètre la demi-largeur $u$ par rapport à l’axe de symétrie $x = 2$ : les sommets sont en $2 \pm u$.
  - Pour le dernier point, utilise le TVI sur un intervalle où les valeurs changent de signe par rapport à la cible, puis la monotonie pour l’unicité.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = -x^2 + 4x - 1.
$$

**Partie A — Second degré**

1. Calculer $\Delta$ et donner le nombre de racines de l’équation $f(x) = 0$.
2. Déterminer le sommet de la parabole et donner le maximum de $f$.
3. Résoudre l’inéquation $f(x) \geq 3$.

**Partie B — Tangente**

4. Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $1$.

**Partie C — Optimisation**

5. On considère un rectangle dont les deux sommets supérieurs sont sur la courbe de $f$, dont la base est portée par l’axe des abscisses et qui est symétrique par rapport à l’axe de symétrie de la parabole. On note $u > 0$ la demi-largeur de ce rectangle.
   - Montrer que l’aire du rectangle s’écrit $A(u) = 2u(3 - u^2)$.
   - Déterminer l’intervalle de validité de $u$.
   - Calculer $A'(u)$, dresser le tableau de variations de $A$ et donner l’aire maximale, avec les dimensions du rectangle correspondant.

**Partie D — Troisième degré**

6. Soit $g(x) = x^3 - 3x$ sur $[0\,;\,2]$.
   - Montrer que l’équation $g(x) = 0$ admet exactement deux solutions dans $[0\,;\,2]$.
   - Déterminer le nombre de solutions de $g(x) = -5$ dans $[0\,;\,2]$.

## Solution

**Partie A**

**1.** $a = -1$, $b = 4$, $c = -1$ :
$$
\Delta = b^2 - 4ac = 16 - 4 = 12 > 0.
$$
Comme $\Delta > 0$, l’équation $f(x) = 0$ admet **deux racines réelles distinctes** :
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} = \frac{-4 \pm 2\sqrt{3}}{-2} = 2 \mp \sqrt{3},
$$
soit $x_1 = 2 - \sqrt{3} \approx 0{,}27$ et $x_2 = 2 + \sqrt{3} \approx 3{,}73$.

*(1 point)*

**2.** Sommet : $x_S = -\dfrac{b}{2a} = -\dfrac{4}{-2} = 2$ et
$$
f(2) = -4 + 8 - 1 = 3.
$$
Sommet $S(2\,;\,3)$. Comme $a = -1 < 0$, la parabole est orientée vers le bas : le sommet est un **maximum**.

$$
\boxed{\max f = 3 \ \text{atteint en} \ x = 2}
$$

*(1 point)*

**3.** Résolvons $f(x) \geq 3$ :
$$
-x^2 + 4x - 1 \geq 3 \iff -x^2 + 4x - 4 \geq 0 \iff -(x^2 - 4x + 4) \geq 0 \iff -(x - 2)^2 \geq 0.
$$
Or pour tout réel $x$, $(x - 2)^2 \geq 0$, donc $-(x - 2)^2 \leq 0$. L’inégalité $-(x - 2)^2 \geq 0$ n’est donc vérifiée que lorsque $-(x - 2)^2 = 0$, c’est-à-dire $x = 2$.

$$
\boxed{f(x) \geq 3 \iff x = 2}
$$

*(1 point)*

**Partie B**

**4.** $f'(x) = -2x + 4$, donc $f'(1) = -2 + 4 = 2$. De plus $f(1) = -1 + 4 - 1 = 2$ : le point de tangence est $A(1\,;\,2)$.

Équation de $T$ :
$$
y = f'(1)(x - 1) + f(1) = 2(x - 1) + 2,
$$
soit
$$
\boxed{T:\ y = 2x}
$$

*(1 point)*

**Partie C**

**5.** *Expression de l’aire :* l’axe de symétrie de la parabole est $x = 2$. Par symétrie, les sommets supérieurs gauche et droit du rectangle ont pour abscisses $2 - u$ et $2 + u$ (avec $u > 0$), et sa largeur est $(2 + u) - (2 - u) = 2u$.

La hauteur du rectangle vaut la valeur de $f$ en $2 + u$ :
$$
f(2 + u) = -(2 + u)^2 + 4(2 + u) - 1 = -(4 + 4u + u^2) + 8 + 4u - 1 = 3 - u^2.
$$

(Vérification alternative : $f(2 + u) = f(2) - u^2 = 3 - u^2$ grâce à la forme canonique $f(x) = -(x - 2)^2 + 3$.)

L’aire est donc
$$
\boxed{A(u) = 2u(3 - u^2)}
$$

*Intervalle de validité :* la demi-largeur doit être positive ($u > 0$) et la hauteur aussi ($3 - u^2 > 0$, sinon le rectangle se réduit ou sort du demi-plan $y \geq 0$) :
$$
u^2 < 3 \iff 0 < u < \sqrt{3}.
$$

$$
\boxed{u \in \,]0\,;\,\sqrt{3}\,[}
$$

*Dérivée :* $A(u) = 6u - 2u^3$, donc
$$
A'(u) = 6 - 6u^2 = 6(1 - u)(1 + u).
$$

Sur $]0\,;\,\sqrt{3}[$ : $1 + u > 0$ toujours, donc le signe est celui de $1 - u$ :
- $A'(u) > 0$ pour $0 < u < 1$ ;
- $A'(1) = 0$ ;
- $A'(u) < 0$ pour $1 < u < \sqrt{3}$.

*Tableau de variations :*

| $u$ | $0$ | | $1$ | | $\sqrt{3}$ |
| --- | --- | --- | --- | --- | --- |
| $A'(u)$ | | $+$ | $0$ | $-$ | |
| $A(u)$ | $0$ | $\nearrow$ | $4$ | $\searrow$ | $0$ |

Calculs : $A(1) = 2(3 - 1) = 4$ ; aux bornes (exclues), $A(u)$ tend vers $0$, car $A(0) = 0$ et $A(\sqrt{3}) = 2\sqrt{3}(3 - 3) = 0$.

**Conclusion :** l’aire est **maximale pour $u = 1$**, avec
$$
A_{\max} = 4 \ \text{unités d'aire}.
$$
Les dimensions sont : largeur $2u = 2$ et hauteur $3 - u^2 = 2$. Le rectangle optimal est donc un **carré de côté $2$**, dont les sommets sont en $x = 1$ et $x = 3$.

*(3 points — 1 point pour l’expression et l’intervalle, 1 point pour la dérivée et le signe, 1 point pour le maximum et la conclusion avec les dimensions)*

**Partie D**

**6.** $g(x) = x^3 - 3x = x(x^2 - 3) = x(x - \sqrt{3})(x + \sqrt{3})$ est un polynôme : continue sur $[0\,;\,2]$.

*Solutions de $g(x) = 0$ :* le produit est nul si et seulement si $x = 0$ ou $x = \sqrt{3}$ ou $x = -\sqrt{3}$. Parmi ces valeurs, $0$ et $\sqrt{3} \approx 1{,}73$ appartiennent à $[0\,;\,2]$, tandis que $-\sqrt{3} \notin [0\,;\,2]$.

Donc $g(x) = 0$ admet **exactement deux solutions** dans $[0\,;\,2]$ : $x = 0$ et $x = \sqrt{3}$.

*Justification par le TVI (méthode attendue) :* $g(0) = 0$ : $x = 0$ est une solution. De plus $g(1) = 1 - 3 = -2 < 0$ et $g(2) = 8 - 6 = 2 > 0$ : signes contraires et continuité sur $[1\,;\,2]$ donnent, d’après le TVI, une solution dans $]1\,;\,2[$. L’unicité se déduit de la monotonie : $g'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$ est négatif sur $]0\,;\,1[$ (où $g$ descend de $0$ à $-2$, donc ne s’annule pas une seconde fois) et positif sur $]1\,;\,2[$ (où $g$ croît strictement, donc s’annule au plus une fois). Total : exactement deux solutions.

*Nombre de solutions de $g(x) = -5$ :* sur $[0\,;\,2]$, le minimum de $g$ vaut $g(1) = -2$ (point où $g'$ change de signe de $-$ à $+$). Comme $-5 < -2 \leq g(x)$ pour tout $x \in [0\,;\,2]$, la valeur $-5$ n’est jamais atteinte.

$$
\boxed{g(x) = -5 \ \text{n'admet aucune solution dans} \ [0\,;\,2]}
$$

*(2 points — 1 point pour le TVI et la factorisation, 1 point pour la comparaison avec le minimum $-2$)*

:::methode Ce que le correcteur attend
- Le discriminant calculé et **interprété** en nombre de racines.
- Le sommet obtenu par $x_S = -\dfrac{b}{2a}$, avec l’**orientation** de la parabole ($a < 0 \Rightarrow$ maximum).
- L’inéquation résolue par le **carré complet** (ou par lecture du tableau de signes), avec la conclusion $x = 2$ seule.
- La tangente : $f'(a)$ et $f(a)$, puis $y = f'(a)(x - a) + f(a)$ **développée**.
- En optimisation : intervalle de validité, dérivée factorisée, tableau complet, et **conclusion interprétée** (aire + dimensions + nature du rectangle).
- Au dernier point : TVI avec continuité et signes, unicité par la **monotonie**, et surtout la comparaison avec le **minimum** pour traiter $g(x) = -5$.
:::
