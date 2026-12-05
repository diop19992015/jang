---
titre: Compléments de géométrie dans l’espace
accroche: Vecteurs et repérage · Plans, droites et sphère
series: S2, S4, S5
ordre: 50
duree: 45
demo: false
objectifs:
  - Vecteurs et repérage
  - Plans, droites et sphère
---

## L’essentiel du chapitre

:::formule Coordonnées d’un vecteur
$$
\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)
$$

Norme : $\left\|\overrightarrow{AB}\right\| = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$.
:::

:::formule Alignement et coplanarité
- $A$, $B$, $C$ alignés $\iff \overrightarrow{AC} = k\,\overrightarrow{AB}$ (même $k$ pour les 3 coordonnées).
- $A$, $B$, $C$, $D$ coplanaires $\iff \exists\, \alpha, \beta \in \mathbb{R}$ : $\overrightarrow{AD} = \alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC}$.
:::

:::formule Droite
Point $A$, vecteur directeur $\vec{u}(a\,;\,b\,;\,c)$ :
$$
\left\{\begin{aligned} x &= x_A + at \\ y &= y_A + bt \\ z &= z_A + ct \end{aligned}\right.
\qquad \text{ou} \qquad
\frac{x - x_A}{a} = \frac{y - y_A}{b} = \frac{z - z_A}{c}
$$

Une droite s’écrit aussi avec **deux** équations (intersection de deux plans).
:::

:::formule Plan
$$
ax + by + cz + d = 0
$$

$(a\,;\,b\,;\,c)$ est une normale. Par $A$ et normale $\vec{n}$ : $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$.

Plans parallèles $\iff$ normales proportionnelles.
:::

:::formule Sphère
$$
(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2
$$

Forme développée $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0$ :
$$
S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t.
$$
:::

## Méthode express

1. **Coordonnées** : calculer les vecteurs utiles ($\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$).
2. **Alignement** : chercher le rapport $k$ ; s’il diffère d’une coordonnée à l’autre, pas d’alignement.
3. **Coplanarité** : résoudre $\alpha\,\overrightarrow{AB} + \beta\,\overrightarrow{AC} = \overrightarrow{AD}$ avec les trois coordonnées, puis **contrôler** la troisième.
4. **Droite** : donner le vecteur directeur, puis l’écriture paramétrique ; compléter par deux équations cartésiennes si demandé.
5. **Plan** : trouver un vecteur normal (perpendiculaire à deux vecteurs du plan), écrire l’équation et **vérifier** avec les trois points.
6. **Sphère** : identifier $2u$, $2v$, $2w$, $t$ par identification, calculer $R^2$ et vérifier $R^2 \geq 0$.

:::erreur Les erreurs qui coûtent des points
1. Écrire **une seule** équation pour une droite : il en faut **deux**.
2. Utiliser deux $k$ différents dans le test d’alignement et conclure à tort.
3. Vérifier seulement deux coordonnées dans la coplanarité : la troisième décide.
4. Oublier le signe dans $S(-u\,;\,-v\,;\,-w)$ : avec $2u = -4$, le centre vaut $-u = 2$ et non $-4$.
5. Conclure « plan de normale $(a\,;\,b\,;\,c)$ » sans montrer que $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$.
:::

## Vocabulaire

- **Base** : trois vecteurs non coplanaires ; toute combinaison linéaire est unique.
- **Repère** : $(O\,;\,\vec{u},\vec{v},\vec{w})$ — origine et base.
- **Vecteur normal** : vecteur perpendiculaire à un plan ; ses coordonnées sont les coefficients de $x$, $y$, $z$.
- **Vecteur directeur** : vecteur colinéaire à une droite.
- **Paramètre** : réel $t$ qui parcourt $\mathbb{R}$ dans les équations d’une droite.
- **Coplanarité** : appartenance de quatre points à un même plan.
- **Sphère** : ensemble des points à distance constante d’un centre ; rayon $R \geq 0$.
