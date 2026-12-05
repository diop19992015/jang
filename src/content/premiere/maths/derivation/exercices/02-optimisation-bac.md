---
titre: Sujet type BAC — Dérivation et optimisation d’une aire
difficulte: 3
type: bac
annee: 2023
indices:
  - Exprime $ON$ en fonction de $x$ grâce à l’équation de la droite $(AB)$.
  - Développe le produit pour obtenir un polynôme du second degré, puis dérive.
  - Pense à donner l’intervalle de validité de $x$ avant toute dérivation.
---

## Énoncé

Dans un repère orthonormé $(O\,;\,\vec{i},\,\vec{j})$, on considère le triangle $OAB$ avec $O(0\,;\,0)$, $A(6\,;\,0)$ et $B(0\,;\,4)$. Pour tout $x \in [0\,;\,6]$, on note $M(x\,;\,0)$ le point du segment $[OA]$. La parallèle à $(OB)$ passant par $M$ coupe $(AB)$ en $N$.

**Partie A — Mise en équation**

1. Déterminer une équation de la droite $(AB)$.
2. Justifier que $N$ a pour coordonnées $\left(x\,;\,4 - \dfrac{2}{3}x\right)$.
3. Montrer que l’aire du rectangle de sommets $O$, $M$, $N$ et projeté de $N$ sur $(OB)$ s’écrit
$$
A(x) = 4x - \frac{2}{3}x^2, \qquad x \in [0\,;\,6].
$$

**Partie B — Optimisation**

4. Calculer $A'(x)$ et étudier son signe sur $[0\,;\,6]$.
5. Dresser le tableau de variations de $A$ sur $[0\,;\,6]$.
6. Déterminer la valeur de $x$ qui rend l’aire maximale, puis donner l’aire maximale et les dimensions correspondantes.

## Solution

**Partie A**

**1.** $(AB)$ passe par $A(6\,;\,0)$ et $B(0\,;\,4)$. Son coefficient directeur est
$$
m = \frac{4 - 0}{0 - 6} = -\frac{2}{3}.
$$
L’ordonnée à l’origine est $4$ (le point $B$), donc une équation de $(AB)$ est
$$
\boxed{y = -\frac{2}{3}x + 4}
$$

*(1 point)*

**2.** $N$ appartient à $(AB)$ et a la même abscisse que $M$, c’est-à-dire $x$. Son ordonnée est donc
$$
y_N = -\frac{2}{3}x + 4 = 4 - \frac{2}{3}x.
$$
Vérifications : pour $x = 0$, $N = B(0\,;\,4)$ ; pour $x = 6$, $N = A(6\,;\,0)$. Donc $N\left(x\,;\,4 - \dfrac{2}{3}x\right)$, et $y_N \geq 0$ pour $x \in [0\,;\,6]$ puisque $4 - \dfrac{2}{3} \times 6 = 0$.

*(1 point)*

**3.** Le rectangle a pour largeur $OM = x$ et pour hauteur le segment vertical d’ordonnée $y_N$ :
$$
A(x) = x \times y_N = x\left(4 - \frac{2}{3}x\right) = 4x - \frac{2}{3}x^2.
$$
Pour $x \in [0\,;\,6]$, $x \geq 0$ et $4 - \dfrac{2}{3}x \geq 0$, donc l’aire est bien positive ou nulle.

*(1 point)*

**Partie B**

**4.** $A$ est un polynôme du second degré : dérivable sur $\mathbb{R}$, donc sur $[0\,;\,6]$ :
$$
A'(x) = 4 - \frac{4}{3}x = \frac{4}{3}(3 - x).
$$
Signe sur $[0\,;\,6]$ :
- $A'(x) > 0$ pour $x < 3$ ;
- $A'(3) = 0$ ;
- $A'(x) < 0$ pour $x > 3$.

*(1 point)*

**5.** Tableau de variations :

| $x$ | $0$ | | $3$ | | $6$ |
| --- | --- | --- | --- | --- | --- |
| $A'(x)$ | | $+$ | $0$ | $-$ | |
| $A(x)$ | $0$ | $\nearrow$ | $6$ | $\searrow$ | $0$ |

Valeurs : $A(0) = 0$ ; $A(3) = 12 - \dfrac{2}{3} \times 9 = 12 - 6 = 6$ ; $A(6) = 24 - \dfrac{2}{3} \times 36 = 24 - 24 = 0$.

$A$ est donc strictement croissante sur $[0\,;\,3]$ et strictement décroissante sur $[3\,;\,6]$.

*(1 point)*

**6.** La fonction $A$ atteint son maximum en $x = 3$, seule valeur pour laquelle $A'$ s’annule en changeant de signe ($+ \to -$).

**Conclusion :** l’aire est **maximale pour $x = 3$**, avec
$$
A_{\max} = A(3) = 6 \ \text{unités d'aire}.
$$

Les dimensions du rectangle sont : largeur $OM = 3$ et hauteur $ON = 4 - \dfrac{2}{3} \times 3 = 4 - 2 = 2$.

Donc le rectangle optimal mesure $3$ sur $2$. Vérification : $N(3\,;\,2)$ est bien le milieu de $[AB]$, car $\dfrac{A + B}{2} = \left(\dfrac{6 + 0}{2}\,;\,\dfrac{0 + 4}{2}\right) = (3\,;\,2)$.

*(2 points — 1 point pour le maximum en $x = 3$, 1 point pour l’aire et les dimensions avec la conclusion)*

:::methode Ce que le correcteur attend
- L’équation de droite justifiée par le calcul du coefficient directeur.
- L’expression de l’aire **avec l’intervalle de validité** $[0\,;\,6]$.
- La dérivée, son signe, le tableau complet avec les valeurs aux bornes.
- Une conclusion rédigée en lien avec le contexte géométrique, avec **les dimensions et les unités**.
- Un tableau de variations lisible : lignes $A'(x)$ et $A(x)$, flèches $\nearrow$ et $\searrow$.
:::
