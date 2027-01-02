---
titre: Nuage de points et méthode de Mayer
difficulte: 1
type: entrainement
indices:
  - Les valeurs de $X$ sont déjà rangées dans l’ordre croissant : le premier groupe contient les trois premiers logements.
  - Le point moyen d’un groupe a pour coordonnées la moyenne des $x$ et la moyenne des $y$ du groupe.
  - Vérifie l’équation en y réinjectant le second point moyen.
---

## Énoncé

Le tableau ci-dessous donne, pour $6$ logements d’un quartier, la surface $X$ (en m²) et le prix $Y$ (en millions de francs CFA) :

| Logement | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Surface $X$ (m²) | 30 | 45 | 60 | 75 | 90 | 105 |
| Prix $Y$ (millions de FCFA) | 12 | 18 | 24 | 30 | 36 | 42 |

1. Représenter le nuage de points de cette série dans un repère adapté (choisir l’échelle : $X$ va de $30$ à $105$, $Y$ de $12$ à $42$).
2. Que peut-on dire de la corrélation entre la surface et le prix ? Justifier par l’observation du nuage.
3. On partage la série en deux groupes : les logements 1 à 3 et les logements 4 à 6. Calculer les points moyens $G_1$ et $G_2$ de ces deux groupes, puis l’équation de la droite de Mayer $(G_1G_2)$.
4. En déduire le prix prévu pour un logement de $70$ m².
5. Quelle surface faut-il pour qu’un logement coûte $30$ millions de FCFA ?

## Solution

**1. Nuage de points.**

On choisit un repère avec :
- axe des abscisses : surface $X$, gradué de $20$ à $110$ m² (par exemple $1$ cm pour $10$ m²) ;
- axe des ordonnées : prix $Y$, gradué de $10$ à $45$ millions de FCFA.

On place les six points :
$$
(30\,;12), \ (45\,;18), \ (60\,;24), \ (75\,;30), \ (90\,;36), \ (105\,;42).
$$

Les points sont **parfaitement alignés** : quand $X$ augmente de $15$, $Y$ augmente toujours de $6$, et le rapport $\dfrac{6}{15} = 0{,}4$ est le même pour tous les couples consécutifs.

**2. Corrélation.**

Les six points sont alignés sur une droite **montante** : il y a une **corrélation positive** entre la surface et le prix. Plus le logement est grand, plus il est cher ; ici la relation est même exactement affine (les points sont alignés).

**3. Méthode de Mayer.**

Premier groupe (logements 1 à 3) :
$$
\overline{x}_1 = \frac{30 + 45 + 60}{3} = 45, \qquad \overline{y}_1 = \frac{12 + 18 + 24}{3} = 18, \qquad G_1(45\,;\,18).
$$

Second groupe (logements 4 à 6) :
$$
\overline{x}_2 = \frac{75 + 90 + 105}{3} = 90, \qquad \overline{y}_2 = \frac{30 + 36 + 42}{3} = 36, \qquad G_2(90\,;\,36).
$$

Coefficient directeur :
$$
a = \frac{\overline{y}_2 - \overline{y}_1}{\overline{x}_2 - \overline{x}_1} = \frac{36 - 18}{90 - 45} = \frac{18}{45} = 0{,}4.
$$

Ordonnée à l’origine :
$$
b = \overline{y}_1 - a \, \overline{x}_1 = 18 - 0{,}4 \times 45 = 18 - 18 = 0.
$$

Équation de la droite de Mayer :
$$
\boxed{y = 0{,}4 \, x}
$$

*Vérification avec $G_2$ :* $0{,}4 \times 90 = 36$ $\checkmark$

*Remarque :* $b = 0$ signifie que la droite passe par l’origine : dans ce modèle, le prix est proportionnel à la surface ($0{,}4$ million de FCFA, soit $400\,000$ FCFA, par m²).

**4. Prix prévu pour $70$ m².**

On remplace $x$ par $70$ dans l’équation :
$$
y = 0{,}4 \times 70 = 28.
$$

Le prix prévu est $\boxed{28 \ \text{millions de FCFA}}$.

*(C’est une interpolation : $70$ est compris entre $60$ et $75$, valeurs observées.)*

**5. Surface pour $30$ millions de FCFA.**

On résout $0{,}4\,x = 30$ :
$$
x = \frac{30}{0{,}4} = \frac{300}{4} = 75.
$$

La surface est $\boxed{75 \ \text{m}^2}$.

*Vérification :* le logement n° 4 fait bien $75$ m² et coûte $30$ millions de FCFA $\checkmark$

:::remarque Le réflexe
Toujours vérifier la cohérence de la réponse avec le tableau de données : si la prédiction contredit les mesures, c’est que le calcul contient une erreur.
:::
