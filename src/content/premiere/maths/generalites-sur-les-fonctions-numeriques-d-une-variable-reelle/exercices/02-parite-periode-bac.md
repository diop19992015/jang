---
titre: Sujet type BAC — Parité, périodicité et variations d’une composée
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour $F(x) = |x - 2|$, découpe le domaine selon le signe de $x - 2$.
  - Pour la périodicité, utilise $f(x + T) = f(x)$ avec la période de $\sin(2x)$.
  - Pour $G = f \circ g$, identify $g$ (affine) puis donne le sens de $f$ sur l'image de $g$.
---

## Énoncé

**Partie A — Parité**

On considère la fonction $F$ définie sur $\mathbb{R}$ par
$$
F(x) = |x - 2|.
$$

1. Écrire $F$ sous forme de fonction définie par cas.
2. $F$ est-elle paire, impaire, ou ni l'un ni l'autre ? Justifier.
3. Déterminer le sens de variation de $F$ sur $]-\infty\,;2]$ et sur $[2\,;+\infty[$.

**Partie B — Périodicité**

On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$
f(x) = \sin(2x) + 3.
$$

4. Déterminer la plus petite période positive $T$ de $f$.
5. Vérifier que $f(x + T) = f(x)$ pour tout $x$.

**Partie C — Sens de variation d’une composée**

On considère $g : x \mapsto 3 - x$ et $f : u \mapsto u^2$, et la fonction $G = f \circ g$ définie sur $\mathbb{R}$.

6. Donner l'expression de $G$.
7. Déterminer le sens de variation de $G$ sur $]3\,;+\infty[$ en utilisant la règle de la composée (préciser le sens de $g$ et le sens de $f$ sur l'image de $g$).
8. En déduire une inégalité : pour tout $x > 3$, comparer $G(x)$ et $G(4)$.

## Solution

**Partie A**

**1.** Le module s'annule en $x = 2$ :
$$
\boxed{F(x) = \begin{cases} -(x - 2) = 2 - x & \text{si } x < 2 \\ x - 2 & \text{si } x \geq 2 \end{cases}}
$$

*(1 point)*

**2.** $F$ n'est **ni paire ni impaire**.

*Vérification :* $F(0) = |0 - 2| = 2$ et $F(-0) = F(0)$ ? On a $F(-1) = |-1 - 2| = 3$ or $F(1) = |1 - 2| = 1$. Donc $F(-1) \neq F(1)$ (pas paire) et $F(-1) = 3 \neq -F(1) = -1$ (pas impaire).

Autre argument : $F$ n'est pas symétrique par rapport à l'axe des ordonnées ni par rapport à l'origine — la figure (« V » décalé à droite de 2) n'a aucune de ces symétries.

$$
\boxed{F \text{ est ni paire ni impaire}}
$$

*(1 point)*

**3.** Sur $]-\infty\,;2]$ : $F(x) = 2 - x$ est linéaire de coefficient directeur $-1 < 0$ : **décroissante**.

Sur $[2\,;+\infty[$ : $F(x) = x - 2$ a pour pente $+1 > 0$ : **croissante**.

$$
\boxed{F \text{ décroissante sur } ]-\infty\,;2] \text{ et croissante sur } [2\,;+\infty[}
$$

*Minimum :* $F(2) = 0$, ce qui est cohérent.

*(1 point)*

**Partie B**

**4.** La période de $\sin(u)$ est $2\pi$ : il faut $2T = 2\pi$, donc
$$
\boxed{T = \pi}
$$

*(1 point)*

**5.** Pour tout $x \in \mathbb{R}$ :
$$
f(x + \pi) = \sin(2(x + \pi)) + 3 = \sin(2x + 2\pi) + 3 = \sin(2x) + 3 = f(x) \ \checkmark
$$

$\pi$ est bien une période ; c'est la plus petite car $2T$ doit valoir $2k\pi$ avec $k \geq 1$ entier, donc $T = k\pi \geq \pi$.

*(1 point)*

**Partie C**

**6.**
$$
G(x) = f(g(x)) = f(3 - x) = (3 - x)^2 = x^2 - 6x + 9.
$$
$$
\boxed{G(x) = (3 - x)^2}
$$

*(1 point)*

**7.** Sur $]3\,;+\infty[$ :

- $g(x) = 3 - x$ : coefficient directeur $-1 < 0$, donc $g$ est **décroissante** sur $\mathbb{R}$ ;
- $g(]3\,;+\infty[) = \ ]-\infty\,;0[$ : sur cet intervalle, $f(u) = u^2$ est **décroissante** (parabole tournée vers le haut, à gauche de l'axe) ;
- règle : $(-) \times (-) = (+)$ : donc $G$ est **croissante** sur $]3\,;+\infty[$.

$$
\boxed{G \text{ est croissante sur } ]3\,;+\infty[}
$$

*(2 points — 1 point pour les deux sens, 1 pour la conclusion)*

*Vérification dérivative :* $G'(x) = 2(3 - x)(-1) = 2(x - 3) > 0$ pour $x > 3$ $ \checkmark$

**8.** $G$ est croissante sur $]3\,;+\infty[$ et $4 > 3$ : pour tout $x \in ]3\,;+\infty[$,
$$
x < 4 \Rightarrow G(x) < G(4) \qquad \text{et} \qquad x > 4 \Rightarrow G(x) > G(4)
$$

$$
\boxed{\forall x > 3, \ G(x) \leq G(4) \iff (x - 3)^2 \leq 1 \text{ si } x \leq 4}
$$

Plus simplement : $G(4) = (3 - 4)^2 = 1$ ; la croissance donne la comparaison avec $1$ selon la position de $x$ par rapport à $4$.

*(1 point)*

:::methode Ce que le correcteur attend
- $F$ découpée en **cas** avant tout (le module ne se manipule pas autrement).
- Parité : réponse **justifiée** par un contournement $F(-x)$ (pas par le dessin seul).
- Périodicité : $f(x + T) = f(x)$ **vérifié** pour tout $x$, plus petite période argumentée.
- Composée : **trois** éléments écrits (sens de $g$, sens de $f$ sur $g(I)$, conclusion par le tableau).
- Inégalité déduite de la **monotonie** avec la position de $x$ par rapport à $4$.
:::
