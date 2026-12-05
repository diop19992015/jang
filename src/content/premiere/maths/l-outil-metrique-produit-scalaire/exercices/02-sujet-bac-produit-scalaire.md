---
titre: "Sujet type BAC — Produit scalaire, cercle et lignes de niveau"
description: Sujet d’examen — distance, angle, équation de cercle et lignes de niveau.
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris d'abord les formules : produit scalaire en coordonnées, distance point-droite, centre et rayon.
  - Pour le cercle, complète le carré et vérifie que $r^2 > 0$.
  - Pour une ligne de niveau, pose $f(x\,;\,y) = c$ puis reconnais la courbe obtenue.
---

## Énoncé

**Partie A — Produit scalaire et distance (5 points)**

Soient $\vec{u}(1\,;\,2)$ et $\vec{v}(3\,;\,-1)$.

1. Calculer $\vec{u} \cdot \vec{v}$, $\lVert\vec{u}\rVert$ et $\lVert\vec{v}\rVert$. (1 pt)
2. En déduire $\cos\theta$, où $\theta = \widehat{(\vec{u}\,;\,\vec{v})}$, puis conclure sur la nature de l'angle. (1 pt)

3. Calculer la distance du point $M(5\,;\,5)$ à la droite $(\Delta)$ d'équation $4x + 3y - 20 = 0$. (3 pts)

**Partie B — Cercle et lignes de niveau (5 points)**

4. Donner le centre et le rayon du cercle d'équation $x^2 + y^2 + 6x - 8y - 11 = 0$. (2,5 pts)

5. Soit $f(x\,;\,y) = x^2 + y^2 + 2x - 4y + 1$.
   - Décrire la ligne de niveau de valeur $0$ (nature, centre, rayon).
   - Décrire ensuite la ligne de niveau de valeur $5$. (2,5 pts)

## Solution

**1. Produit scalaire et normes (1 pt).**

$$
\vec{u} \cdot \vec{v} = 1 \times 3 + 2 \times (-1) = 3 - 2 = \boxed{1}
$$
$$
\lVert\vec{u}\rVert = \sqrt{1^2 + 2^2} = \boxed{\sqrt{5}}, \qquad \lVert\vec{v}\rVert = \sqrt{3^2 + (-1)^2} = \boxed{\sqrt{10}}.
$$

**2. Cosinus de l'angle (1 pt).**

$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\lVert\vec{u}\rVert\,\lVert\vec{v}\rVert} = \frac{1}{\sqrt{5} \times \sqrt{10}} = \frac{1}{\sqrt{50}} = \boxed{\frac{\sqrt{2}}{10}}.
$$

Comme $\cos\theta > 0$ et $\cos\theta \neq 0$, l'angle $\theta$ est **aigu** (et non droit) : les vecteurs ne sont pas orthogonaux.

**3. Distance point-droite (3 pts).**

La droite est sous la forme $ax + by + c = 0$ avec $a = 4$, $b = 3$, $c = -20$. On applique la formule :
$$
d\big(M\,;\,(\Delta)\big) = \frac{\lvert 4 \times 5 + 3 \times 5 - 20 \rvert}{\sqrt{4^2 + 3^2}} = \frac{\lvert 20 + 15 - 20 \rvert}{\sqrt{25}} = \frac{15}{5} = \boxed{3}.
$$

Justification : le numérateur est en valeur absolue (une distance est positive) et le dénominateur est la norme du vecteur directeur $(4\,;\,3)$, soit $5$.

**4. Centre et rayon du cercle (2,5 pts).**

On complète le carré :
$$
(x^2 + 6x) + (y^2 - 8y) = 11, \qquad (x + 3)^2 - 9 + (y - 4)^2 - 16 = 11.
$$
$$
(x + 3)^2 + (y - 4)^2 = 36 = 6^2.
$$

Le centre est $C(\boxed{-3\,;\,4})$ et le rayon est $r = \boxed{6}$.

Vérification par la formule : centre $\left(-\dfrac{6}{2}\,;\,-\dfrac{-8}{2}\right) = (-3\,;\,4)$ et $r = \sqrt{9 + 16 + 11} = \sqrt{36} = 6$ ✓.

**5. Lignes de niveau (2,5 pts).**

On factorise $f$ en complétant les carrés :
$$
f(x\,;\,y) = (x^2 + 2x) + (y^2 - 4y) + 1 = (x + 1)^2 - 1 + (y - 2)^2 - 4 + 1,
$$
soit
$$
f(x\,;\,y) = (x + 1)^2 + (y - 2)^2 - 4.
$$

- **Niveau de valeur $0$** : $(x + 1)^2 + (y - 2)^2 - 4 = 0$, c'est-à-dire $(x + 1)^2 + (y - 2)^2 = 4 = 2^2$. C'est le **cercle de centre $(-1\,;\,2)$ et de rayon $2$** (1,25 pt).
- **Niveau de valeur $5$** : $(x + 1)^2 + (y - 2)^2 - 4 = 5$, soit $(x + 1)^2 + (y - 2)^2 = 9 = 3^2$. C'est le **cercle de centre $(-1\,;\,2)$ et de rayon $3$** : les deux niveaux sont des cercles concentriques (1,25 pt).

:::remarque Remarque de fin
Les deux lignes de niveau, de rayons différents, ne se coupent jamais : c'est la propriété générale (un point du plan ne peut avoir qu'une seule valeur de $f$).
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $d = \dfrac{ax_0+by_0+c}{\sqrt{a^2+b^2}}$ **sans valeur absolue**.
2. Lire le centre du cercle avec le mauvais signe : $(x + 3)^2$ donne $-3$, pas $+3$.
3. Donner $r = 36$ au lieu de $r = 6$ (oublier la racine).
4. Oublier d'isoler la constante quand on décrit une ligne de niveau : $(x+1)^2 + (y-2)^2 = 9$ et non $= 5$.
:::
