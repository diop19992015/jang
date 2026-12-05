---
titre: "Sujet type BAC — Vecteurs dans l'espace"
description: Sujet d’examen — coordonnées, alignement, coplanarité, base et distance.
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris d'abord les vecteurs $\overrightarrow{AB} = B - A$ avant toute conclusion.
  - Pour l'alignement, prends deux vecteurs partant du même point.
  - Pour une base, montre la non-coplanarité ; pour les coordonnées, résous le système ligne à ligne.
---

## Énoncé

**Partie A — Coordonnées et alignement (5 points)**

On donne les points $A(1\,;\,2\,;\,3)$, $B(3\,;\,4\,;\,5)$, $C(5\,;\,6\,;\,7)$ et $N(2\,;\,-1\,;\,4)$, $P(4\,;\,3\,;\,0)$.

1. Calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis montrer que les points $A$, $B$, $C$ sont alignés. (2 pts)

2. Calculer le vecteur $\overrightarrow{NP}$, le milieu $M$ du segment $[NP]$ et la longueur $\overline{NP}$. (1,5 pts)

3. Déterminer si les points $O(0\,;\,0\,;\,0)$, $Q(1\,;\,0\,;\,0)$, $R(0\,;\,1\,;\,0)$ et $S(1\,;\,1\,;\,1)$ sont coplanaires. (1,5 pts)

**Partie B — Base, coordonnées et distance (5 points)**

4. On considère les vecteurs $\vec{u}(1\,;\,0\,;\,0)$, $\vec{v}(1\,;\,1\,;\,0)$, $\vec{w}(1\,;\,1\,;\,1)$.
   - Montrer que $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ est une base de l'espace.
   - Déterminer les coordonnées du point $M$ tel que $\overrightarrow{OM} = 2\vec{u} - 6\vec{v} + 5\vec{w}$. (2,5 pts)

5. Dans un repère orthonormé, calculer la longueur $\overline{AB}$ avec $A(2\,;\,-1\,;\,1)$ et $B(4\,;\,3\,;\,-1)$. (2,5 pts)

## Solution

**1. Alignement de $A$, $B$, $C$ (2 pts).**

$$
\overrightarrow{AB} = (3 - 1\,;\,4 - 2\,;\,5 - 3) = (2\,;\,2\,;\,2), \qquad \overrightarrow{AC} = (5 - 1\,;\,6 - 2\,;\,7 - 3) = (4\,;\,4\,;\,4).
$$

Or $\overrightarrow{AC} = 2\,\overrightarrow{AB}$ : les coordonnées sont proportionnelles ($\lambda = 2$) et les deux vecteurs ont l'origine commune $A$ (1 pt).

Ils sont donc colinéaires : $\boxed{A, B, C \text{ sont alignés}}$ (1 pt).

**2. Vecteur, milieu et longueur (1,5 pts).**

$$
\overrightarrow{NP} = (4 - 2\,;\,3 - (-1)\,;\,0 - 4) = \boxed{(2\,;\,4\,;\,-4)}
$$

$$
M\left(\frac{2 + 4}{2}\,;\,\frac{-1 + 3}{2}\,;\,\frac{4 + 0}{2}\right) = \boxed{(3\,;\,1\,;\,2)}
$$

$$
\overline{NP} = \sqrt{2^2 + 4^2 + (-4)^2} = \sqrt{4 + 16 + 16} = \sqrt{36} = \boxed{6}
$$

(0,5 pt chaque : vecteur, milieu, longueur.)

**3. Coplanarité de $O$, $Q$, $R$, $S$ (1,5 pts).**

$O$, $Q$, $R$ ne sont pas alignés : $\overrightarrow{OQ} = (1\,;\,0\,;\,0)$ et $\overrightarrow{OR} = (0\,;\,1\,;\,0)$ ne sont pas colinéaires. On cherche $\alpha$, $\beta$ tels que $\overrightarrow{OS} = \alpha\,\overrightarrow{OQ} + \beta\,\overrightarrow{OR}$ :

$$
(1\,;\,1\,;\,1) = (\alpha\,;\,\beta\,;\,0).
$$

En coordonnée $z$ : $1 = 0$, ce qui est impossible (1 pt). Le système n'admet pas de solution : $\boxed{O, Q, R, S \text{ ne sont pas coplanaires}}$ — le plan $(OQR)$ est le plan $z = 0$ et $S$ a pour troisième coordonnée $1$ (0,5 pt).

**4. Base et coordonnées (2,5 pts).**

*Non-coplanarité.* Cherchons $\alpha$, $\beta$, $\gamma$ tels que $\alpha\vec{u} + \beta\vec{v} + \gamma\vec{w} = \vec{0}$ :

$$
\alpha(1\,;\,0\,;\,0) + \beta(1\,;\,1\,;\,0) + \gamma(1\,;\,1\,;\,1) = (\alpha + \beta + \gamma\,;\,\beta + \gamma\,;\,\gamma) = (0\,;\,0\,;\,0).
$$

La coordonnée $z$ donne $\gamma = 0$ ; la coordonnée $y$ donne alors $\beta = 0$ ; la coordonnée $x$ donne $\alpha = 0$. La seule combinaison linéaire nulle est la combinaison triviale : les trois vecteurs sont non coplanaires, donc $(\vec{u}\,;\,\vec{v}\,;\,\vec{w})$ est une **base de l'espace** (1,25 pt).

*Coordonnées.* On développe $\overrightarrow{OM} = 2\vec{u} - 6\vec{v} + 5\vec{w}$ :

$$
\overrightarrow{OM} = 2(1\,;\,0\,;\,0) - 6(1\,;\,1\,;\,0) + 5(1\,;\,1\,;\,1) = (2 - 6 + 5\,;\,0 - 6 + 5\,;\,0 - 0 + 5) = (1\,;\,-1\,;\,5).
$$

Donc $M$ a pour coordonnées $\boxed{(1\,;\,-1\,;\,5)}$ dans ce repère (1,25 pt).

*Vérification.* La décomposition étant unique (base), les coefficients $2$, $-6$, $5$ **sont** les coordonnées de $M$ : aucune résolution de système n'était nécessaire, il suffisait de développer.

**5. Longueur $\overline{AB}$ (2,5 pts).**

$$
\overrightarrow{AB} = (4 - 2\,;\,3 - (-1)\,;\,-1 - 1) = (2\,;\,4\,;\,-2).
$$

Le repère étant **orthonormé**, on applique le théorème de Pythagore sur les coordonnées (1,5 pt) :

$$
\overline{AB} = \sqrt{2^2 + 4^2 + (-2)^2} = \sqrt{4 + 16 + 4} = \sqrt{24} = \boxed{2\sqrt{6}} \approx 4,90 \ (1 \text{ pt}).
$$

:::erreur Les erreurs qui coûtent des points
1. Écrire $\overrightarrow{AB} = A - B$ : l'ordre de la soustraction est inversé.
2. Conclure un alignement en comparant $\overrightarrow{AB}$ et $\overrightarrow{CD}$ (origines différentes).
3. Dans la coplanarité, accepter une solution qui ne vérifie pas **toutes** les coordonnées (ici la coordonnée $z$).
4. Annoncer « c'est une base » sans montrer la non-coplanarité (combinaison linéaire nulle).
5. Oublier un carré ou la racine dans le calcul de longueur : $\sqrt{24}$ et non $24$ ni $\sqrt{40}$.
:::
