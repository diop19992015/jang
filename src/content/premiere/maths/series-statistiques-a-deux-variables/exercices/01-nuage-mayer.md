---
titre: Nuage de points et méthode de Mayer
difficulte: 1
type: entrainement
indices:
  - Repère deux points exacts de la droite tracée sur la grille, pas des points de données.
  - Calcule $a$ par les variations de $y$ divisées par les variations de $x$.
  - Vérifie l’équation en y réinjectant le second point.
---

## Énoncé

Le tableau ci-dessous donne, pour $6$ logements d’un quartier, la surface $X$ (en m²) et le prix $Y$ (en milliers de francs CFA) :

| Logement | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Surface $X$ (m²) | 30 | 45 | 60 | 75 | 90 | 105 |
| Prix $Y$ (kFCFA) | 12 | 18 | 24 | 30 | 36 | 42 |

1. Représenter le nuage de points de cette série dans un repère adapté (choisir l’échelle : $X$ va de $30$ à $105$, $Y$ de $12$ à $42$).
2. Que peut-on dire de la corrélation entre la surface et le prix ? Justifier par l’observation du nuage.
3. Une droite d’ajustement a été tracée à main levée ; elle passe exactement par les points $A(30\,;12)$ et $B(90\,;36)$. Déterminer l’équation de cette droite par la méthode de Mayer.
4. En déduire le prix prévu pour un logement de $70$ m².
5. Quelle surface faut-il pour qu’un logement coûte $30$ kFCFA ?

## Solution

**1. Nuage de points.**

On choisit un repère avec :
- axe des abscisses : surface $X$, gradué de $20$ à $110$ m² (par tranches de $10$ ou $15$) ;
- axe des ordonnées : prix $Y$, gradué de $10$ à $45$ kFCFA.

On trace les six points :
$$
(30\,;12), \ (45\,;18), \ (60\,;24), \ (75\,;30), \ (90\,;36), \ (105\,;42).
$$

Les points sont **parfaitement alignés** (vérifions : de $30$ à $45$, $X$ augmente de $15$ et $Y$ de $6$ ; rapport $\dfrac{6}{15} = 0{,}4$ constant pour tous les couples consécutifs).

**2. Corrélation.**

Les six points sont alignés sur une droite **montante** : il y a une **corrélation positive** entre la surface et le prix. Plus le logement est grand, plus il est cher, et la relation est ici presque **linéaire** (les points sont exactement alignés).

**3. Équation de la droite d’ajustement (méthode de Mayer).**

Les deux points sont donnés **sur la droite** : $A(30\,;12)$ et $B(90\,;36)$.

Coefficient directeur :
$$
a = \frac{y_B - y_A}{x_B - x_A} = \frac{36 - 12}{90 - 30} = \frac{24}{60} = 0{,}4.
$$

Ordonnée à l’origine :
$$
b = y_A - a \, x_A = 12 - 0{,}4 \times 30 = 12 - 12 = 0.
$$

Équation de la droite :
$$
\boxed{y = 0{,}4 \, x}
$$

*Vérification avec $B$ :* $0{,}4 \times 90 = 36$ $ \checkmark$

*Remarque :* $b = 0$ signifie que la droite passe par l’origine : ici, un logement de $0$ m² coûterait $0$ FCFA, ce qui est cohérent avec le modèle (le prix est proportionnel à la surface).

**4. Prix prévu pour $70$ m².**

On injecte $x = 70$ dans l’équation :
$$
y = 0{,}4 \times 70 = 28.
$$

Le prix prévu est donc $\boxed{28 \ \text{kFCFA}}$, soit $28\,000$ FCFA.

*(Cette valeur est une interpolation : $70$ est bien comprise entre $60$ et $75$, valeurs observées.)*

**5. Surface pour $30$ kFCFA.**

On résout $y = 30$ dans $y = 0{,}4x$ :
$$
30 = 0{,}4 \, x \iff x = \frac{30}{0{,}4} = \frac{300}{4} = 75.
$$

La surface est $\boxed{75 \ \text{m}^2}$.

*Vérification :* $0{,}4 \times 75 = 30$ $ \checkmark$ — ce résultat est cohérent avec les données : le logement n° 4 fait bien $75$ m² et coûte $30$ kFCFA.

:::remarque Le réflexe
Toujours vérifier la cohérence de la réponse avec le tableau de données : si la prédiction contredit les mesures, c’est que le calcul contient une erreur.
:::
