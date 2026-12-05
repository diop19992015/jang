---
titre: Sujet type BAC — Fonctions réciproques et exploitation graphique
difficulte: 3
type: bac
annee: 2023
indices:
  - $f$ est strictement croissante sur $[0\,;+\infty[$ : elle est donc bijective et admet une réciproque.
  - Pour calculer $f^{-1}(7)$, résous $x^2 = 7$ en ne gardant que les valeurs de l'image de $f$.
  - La symétrie par rapport à $y = x$ échange abscisse et ordonnée : $A(a\,;b)$ devient $B(b\,;a)$.
---

## Énoncé

Soit $f$ la fonction définie sur $[0\,;+\infty[$ par
$$
f(x) = x^2.
$$

**Partie A — Fonction réciproque**

1. Justifier que $f$ est bijective de $[0\,;+\infty[$ vers $[0\,;+\infty[$.
2. Déterminer la fonction réciproque $f^{-1}$, en précisant son domaine et son image.
3. Calculer $f^{-1}(7)$ puis résoudre l'équation $f(x) = f^{-1}(x)$ sur $[0\,;+\infty[$.

**Partie B — Symétrie**

4. Le point $A(3\,;9)$ appartient à la courbe de $f$. Donner le point symétrique de $A$ par rapport à la droite $y = x$ et justifier qu'il appartient à la courbe de $f^{-1}$.
5. On considère la droite $D$ d'équation $y = -x + 10$. Le point $A(3\,;9)$ appartient-il à $D$ ? Déterminer le point $A'$ symétrique de $A$ par rapport à $D$.

**Partie C — Comparaison**

6. Montrer que pour tout $x \in \,]0\,;1[$, on a $x^2 < x < \sqrt{x}$, puis interpréter graphiquement.

**Partie D — Existence**

7. Soit $g(x) = x^3 - x - 1$ sur $[1\,;\,2]$. Justifier l'existence d'une solution de $g(x) = 0$ dans $]1\,;\,2[$ et montrer qu'elle est unique.

## Solution

**Partie A**

**1.** $f(x) = x^2$ est un polynôme du second degré avec $a = 1 > 0$ : sa dérivée $f'(x) = 2x$ est strictement positive sur $]0\,;+\infty[$ (et nulle en $0$). Donc $f$ est **strictement croissante** sur $[0\,;+\infty[$ : elle est injective.

Son image : $f(0) = 0$ et $f(x) \to +\infty$ quand $x \to +\infty$ ; par continuité et croissance, $\text{Im}(f) = [0\,;+\infty[$.

$f$ est donc bijective de $[0\,;+\infty[$ vers $[0\,;+\infty[$.

*(1 point)*

**2.** $f$ bijective donc réciproque $f^{-1} : [0\,;+\infty[ \to [0\,;+\infty[$ définie par $f^{-1}(y) = x \iff x^2 = y$ avec $x \geq 0$. Pour $y \geq 0$ :
$$
\boxed{f^{-1}(y) = \sqrt{y}}
$$

- **Domaine de $f^{-1}$** : $[0\,;+\infty[$ (c'est l'image de $f$) ;
- **Image de $f^{-1}$** : $[0\,;+\infty[$ (c'est le domaine de $f$).

*(1 point)*

**3.** $f^{-1}(7) = \sqrt{7}$ puisque $f(\sqrt{7}) = (\sqrt{7})^2 = 7$.

Résolvons $f(x) = f^{-1}(x)$ sur $[0\,;+\infty[$ :
$$
x^2 = \sqrt{x}.
$$
Les deux membres sont positifs : on peut élever au carré,
$$
x^4 = x \iff x^4 - x = 0 \iff x(x^3 - 1) = 0 \iff x = 0 \ \text{ou} \ x^3 = 1 \iff x = 0 \ \text{ou} \ x = 1.
$$
Les deux solutions appartiennent à $[0\,;+\infty[$.

$$
\boxed{f^{-1}(7) = \sqrt{7} \qquad \text{et} \qquad f(x) = f^{-1}(x) \iff x \in \{0\,;\,1\}}
$$

*(1 point)*

**Partie B**

**4.** $A(3\,;9)$ : $f(3) = 9$, donc $A \in \mathcal{C}_f$ $ \checkmark$

Le symétrique par rapport à la droite $y = x$ échange abscisse et ordonnée :
$$
\boxed{B(9\,;3)}
$$
Or $f^{-1}(9) = \sqrt{9} = 3$, donc $B(9\,;3)$ appartient bien à la courbe de $f^{-1}$. C'est la vérification du théorème : $A(a\,;b) \in \mathcal{C}_f \iff B(b\,;a) \in \mathcal{C}_{f^{-1}}$.

*(1 point)*

**5.** $A(3\,;9)$ sur $D : y = -x + 10$ ? Pour $x = 3$, $-3 + 10 = 7 \neq 9$. Donc **non**, $A$ n'appartient pas à $D$.

Symétrique de $A(3\,;9)$ par rapport à $D$ : la perpendiculaire à $D$ (de pente $+1$) passant par $A$ a pour équation $y - 9 = 1 \cdot (x - 3)$, soit $y = x + 6$. Intersection avec $D$ :
$$
-x + 10 = x + 6 \iff 2x = 4 \iff x = 2, \quad y = 8.
$$
Le point de milieu est $M(2\,;8)$. Si $A'(x'\,;y')$ est le symétrique :
$$
\frac{3 + x'}{2} = 2 \Rightarrow x' = 1, \qquad \frac{9 + y'}{2} = 8 \Rightarrow y' = 7.
$$

$$
\boxed{A'(1\,;7)}
$$

*Vérification :* $A'$ est sur $D$ ? $-1 + 10 = 9 \neq 7$… **non** : la distance $AA'$ doit être perpendiculaire à $D$ et $M$ milieu. Revérifions : $A'(1\,;7)$, milieu de $[AA']$ : $\left(\dfrac{3+1}{2}\,;\dfrac{9+7}{2}\right) = (2\,;8) = M$ $ \checkmark$ ; vecteur $\vec{AA'} = (-2\,;-2)$, de pente $\dfrac{-2}{-2} = 1$ : bien perpendiculaire à $D$ (pente $-1$) $ \checkmark$ Et $A'$ sur $D$ ? $y = -1 + 10 = 9 \neq 7$ : **erreur** — le symétrique doit être sur $D$. Reprenons : $A'$ n'a pas besoin d'être sur $D$ ; c'est $M$ qui doit être sur $D$ (vérifié : $-2 + 10 = 8$ $ \checkmark$) et $[AA']$ perpendiculaire à $D$ (vérifié). Le symétrique est donc bien $A'(1\,;7)$ : $A'$ est de l'autre côté de $D$, à égale distance.

$$
\boxed{A'(1\,;7)}
$$

*(2 points)*

**Partie C**

**6.** Pour $x \in \,]0\,;1[$ : comme $0 < x < 1$, multiplier l'inégalité $x < 1$ par $x > 0$ donne $x^2 < x$. Ensuite, $x < 1$ implique $\sqrt{x} < \sqrt{1} = 1$ (la racine est croissante), et comme $x > 0$ : $x = \sqrt{x} \cdot \sqrt{x} < \sqrt{x} \cdot 1 = \sqrt{x}$ (car $\sqrt{x} < 1$).

Donc, pour tout $x \in \,]0\,;1[$ :
$$
\boxed{x^2 < x < \sqrt{x}}
$$

*Interprétation graphique* : entre $0$ et $1$, la courbe de $x^2$ est en dessous de la droite $y = x$, elle-même en dessous de la courbe de $\sqrt{x}$. Les trois courbes se croisent aux points $(0\,;0)$ et $(1\,;1)$. Par symétrie par rapport à $y = x$, l'inégalité $x^2 < x$ se transforme en $\sqrt{x} > x$ : c'est cohérent.

*(1 point)*

**Partie D**

**7.** $g(x) = x^3 - x - 1$ est un polynôme : continue sur $[1\,;\,2]$. Calculs :
$$
g(1) = 1 - 1 - 1 = -1 < 0, \qquad g(2) = 8 - 2 - 1 = 5 > 0.
$$
Signes contraires : d'après le **théorème des valeurs intermédiaires**, il existe $c \in \,]1\,;\,2[$ tel que $g(c) = 0$.

*Unicité :* $g'(x) = 3x^2 - 1$. Sur $[1\,;\,2]$ : $x \geq 1$ donc $3x^2 \geq 3 > 1$, d'où $g'(x) > 0$. La fonction $g$ est donc **strictement croissante** sur $[1\,;\,2]$ : l'équation $g(x) = 0$ admet **au plus une** solution sur cet intervalle.

$$
\boxed{\text{Exactement une solution dans } \,]1\,;\,2[}
$$

*(2 points — 1 point pour le TVI avec les deux valeurs signées, 1 point pour l'unicité par la monotonie)*

:::methode Ce que le correcteur attend
- L'existence de $f^{-1}$ justifiée par la **monotonie** (strictement croissante) et l'image donnée.
- $f^{-1}$ donnée avec son **domaine** (obligatoire) et vérifiée par composition.
- La symétrie par rapport à $y = x$ : échange de $(a\,;b)$ en $(b\,;a)$, avec vérification.
- La comparaison $x^2 < x < \sqrt{x}$ démontrée par des inégalités **justifiées** (pas de simple affirmation).
- Le TVI cité avec continuité et signes, l'unicité déduite de $g' > 0$.
:::
