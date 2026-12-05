---
titre: Sujet type BAC — Ajustement linéaire et prédiction
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour tracer le nuage, choisis des axes allant de $10$ à $20$ pour $X$ et de $10$ à $60$ pour $Y$.
  - La droite d’ajustement doit passer au milieu du nuage : autant de points au-dessus qu’en dessous.
  - Pour l’équation, prends deux points exacts de la grille sur la droite tracée, puis applique $a = \dfrac{y_B - y_A}{x_B - x_A}$ et $b = y_A - a x_A$.
---

## Énoncé

Une étude porte sur $8$ élèves d’une classe de Première : on note $X$ le nombre d’heures de travail personnel par semaine (en heures) et $Y$ la moyenne générale obtenue au premier trimestre (en points sur 20).

| Élève | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $X$ (h) | 11 | 13 | 14 | 15 | 16 | 17 | 18 | 19 |
| $Y$ (pts) | 11 | 15 | 17 | 19 | 21 | 24 | 26 | 28 |

**Partie A — Représentation**

1. Représenter le nuage de points de cette série dans un repère orthogonal gradué adapté (les axes doivent être clairement identifiés, avec leurs unités).
2. Que vaut la corrélation entre $X$ et $Y$ ? Justifier.

**Partie B — Droite d’ajustement**

3. Tracer à main levée une droite d’ajustement $D$ du nuage de points, en expliquant le critère utilisé.
4. $D$ passe par les points $A(11\,;12)$ et $B(19\,;30)$ (lus sur la droite tracée). Déterminer l’équation de $D$ par la méthode de Mayer.

**Partie C — Modélisation et prédictions**

5. En déduire la moyenne prévue pour un élève qui travaille $12$ heures par semaine.
6. Combien d’heures de travail faut-il pour viser une moyenne de $25$ points ? Arrondir à la demi-heure.
7. Un élève qui travaille $30$ heures par semaine obtiendrait-il $50$ points ? Justifier la réponse en distinguant interpolation et extrapolation.

**Partie D — Traitement statistique**

8. Calculer la moyenne $\overline{X}$ des heures et la moyenne $\overline{Y}$ des moyennes générales, puis vérifier que le point $(\overline{X}\,;\overline{Y})$ appartient approximativement à $D$.

## Solution

**Partie A**

**1.** Repère orthogonal :
- axe des abscisses : $X$ en heures, gradué de $10$ à $20$ (pas de $1$) ;
- axe des ordonnées : $Y$ en points, gradué de $10$ à $30$ (pas de $5$).

On trace les $8$ points :
$$
(11\,;11),\ (13\,;15),\ (14\,;17),\ (15\,;19),\ (16\,;21),\ (17\,;24),\ (18\,;26),\ (19\,;28).
$$

*(1 point)*

**2.** Les points sont regroupés autour d’une droite **montante** : plus le nombre d’heures augmente, plus la moyenne augmente. Il y a donc une **corrélation positive** entre $X$ et $Y$. L’alignement est très marqué (les points s’écartent peu de la droite) : la corrélation est **forte**.

*(1 point)*

**Partie B**

**3.** On trace la droite $D$ avec une règle, en la plaçant **au milieu** du nuage : à peu près autant de points au-dessus qu’en dessous, et aussi près que possible de tous les points. La droite doit montrer la tendance générale (montante).

*(1 point)*

**4.** Points pris sur la droite : $A(11\,;12)$ et $B(19\,;30)$.

Coefficient directeur (méthode de Mayer) :
$$
a = \frac{y_B - y_A}{x_B - x_A} = \frac{30 - 12}{19 - 11} = \frac{18}{8} = 2{,}25.
$$

Ordonnée à l’origine :
$$
b = y_A - a \, x_A = 12 - 2{,}25 \times 11 = 12 - 24{,}75 = -12{,}75.
$$

Équation de la droite d’ajustement :
$$
\boxed{y = 2{,}25 \, x - 12{,}75}
$$

*Vérification avec $B$ :* $2{,}25 \times 19 - 12{,}75 = 42{,}75 - 12{,}75 = 30$ $ \checkmark$

*(2 points — 1 point pour le calcul de $a$, 1 point pour $b$ et l’équation avec vérification)*

**Partie C**

**5.** Moyenne prévue pour $x = 12$ :
$$
y = 2{,}25 \times 12 - 12{,}75 = 27 - 12{,}75 = 14{,}25.
$$

$$
\boxed{14{,}25 \ \text{points, soit environ } 14/20}
$$

*(1 point)*

**6.** On résout $y = 25$ :
$$
25 = 2{,}25 \, x - 12{,}75 \iff 2{,}25 \, x = 37{,}75 \iff x = \frac{37{,}75}{2{,}25} \approx 16{,}78.
$$

Arrondi à la demi-heure :
$$
\boxed{x \approx 17 \ \text{heures}}
$$
(soit $16{,}8$ h, arrondi à la demi-heure : $17{,}0$ h).

*(1 point)*

**7.** Pour $x = 30$ :
$$
y = 2{,}25 \times 30 - 12{,}75 = 67{,}5 - 12{,}75 = 54{,}75.
$$

Le modèle donnerait $54{,}75$ points, ce qui est **impossible** sur $20$ ! Cela montre la limite du modèle.

**Réponse : non**, un élève ne peut pas obtenir $50$ points : la moyenne est au maximum $20/20$. De plus, $x = 30$ est **hors des données observées** ($X$ va de $11$ à $19$) : c'est une **extrapolation**, beaucoup moins fiable que l'interpolation. Le modèle linéaire n'est valable que dans le domaine de validité des données (et encore, la note est bornée par $20$, ce qui fait que la droite ne peut pas décrire la réalité au-delà).

*(2 points — 1 point pour le calcul montrant l’impossibilité, 1 point pour la distinction interpolation/extrapolation)*

**Partie D**

**8.** Moyenne de $X$ :
$$
\overline{X} = \frac{11 + 13 + 14 + 15 + 16 + 17 + 18 + 19}{8} = \frac{123}{8} = 15{,}375.
$$

Moyenne de $Y$ :
$$
\overline{Y} = \frac{11 + 15 + 17 + 19 + 21 + 24 + 26 + 28}{8} = \frac{161}{8} = 20{,}125.
$$

Le point $(\overline{X}\,;\overline{Y}) = (15{,}375\,;\,20{,}125)$. Vérifions s'il est sur $D$ :
$$
2{,}25 \times 15{,}375 - 12{,}75 = 34{,}59 - 12{,}75 = 21{,}84.
$$

On obtient $21{,}84$ alors que $\overline{Y} = 20{,}125$ : le point moyen n'est pas exactement sur $D$ mais il s'en écarte d'environ $1{,}7$ point, ce qui est **raisonnable** au vu de la dispersion du nuage. La droite d'ajustement « à main levée » étant subjective, elle ne passe pas forcément exactement par le centre de gravité — c'est la méthode des moindres carrés qui garantirait cela (hors programme).

$$
\overline{X} = 15{,}375 \ \text{h}, \quad \overline{Y} = 20{,}125 \ \text{pts}, \quad \text{écart à } D \approx 1{,}7 \ \text{point (acceptable)}
$$

*(2 points — 1 point pour chaque moyenne correctement calculée)*

:::methode Ce que le correcteur attend
- Un nuage de points avec **axes gradués et unités** (les deux axes identifiés).
- La corrélation **nommée** (positive/négative) et justifiée par l’observation.
- La droite d’ajustement tracée et le critère expliqué (« au milieu du nuage »).
- L’équation obtenue par la méthode de Mayer avec **deux points de la droite** et une vérification.
- Les prédictions **utilisant le modèle**, avec l’unité.
- La distinction **interpolation / extrapolation** explicitée, et le sens physique rappelé (une moyenne ne peut pas dépasser 20).
:::
