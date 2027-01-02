---
titre: Sujet type BAC — Ajustement affine et prédiction
difficulte: 3
type: bac
indices:
  - Pour le nuage, gradue l’axe des abscisses de $0$ à $20$ heures et l’axe des ordonnées de $4$ à $16$ points.
  - Les valeurs de $X$ sont rangées dans l’ordre croissant : le premier groupe contient les quatre premiers élèves.
  - Avec deux groupes de même effectif, le point moyen $G$ est le milieu de $[G_1G_2]$ : il est donc sur la droite de Mayer.
  - Une prédiction hors de l’intervalle des données observées est une extrapolation.
---

## Énoncé

Une étude porte sur $8$ élèves d’une classe de Première. On note $X$ le nombre d’heures de travail personnel par semaine et $Y$ la moyenne générale obtenue au premier trimestre (sur $20$).

| Élève | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $X$ (h) | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 |
| $Y$ (sur 20) | 6 | 7 | 9 | 10 | 10 | 12 | 13 | 13 |

**Partie A — Représentation**

1. Représenter le nuage de points de cette série dans un repère orthogonal adapté (axes identifiés, avec leurs unités).
2. Calculer les coordonnées du point moyen $G$ du nuage et le placer.
3. Que peut-on dire de la corrélation entre $X$ et $Y$ ? Justifier.

**Partie B — Droite de Mayer**

4. On partage la série en deux groupes : les élèves 1 à 4 et les élèves 5 à 8. Calculer les points moyens $G_1$ et $G_2$ de ces deux groupes.
5. Déterminer une équation de la droite de Mayer $(G_1G_2)$ et vérifier qu’elle passe par $G$.

**Partie C — Modélisation et prédictions**

6. Selon ce modèle, quelle moyenne peut espérer un élève qui travaille $12$ heures par semaine ?
7. Combien d’heures de travail faudrait-il pour viser une moyenne de $14$ ? Commenter.
8. Selon le modèle, un élève qui travaille $40$ heures par semaine obtiendrait $25$ de moyenne. Que penser de ce résultat ?

## Solution

**Partie A**

**1.** Repère orthogonal :
- axe des abscisses : $X$ en heures, gradué de $0$ à $20$ (par exemple $1$ cm pour $2$ h) ;
- axe des ordonnées : $Y$ en points, gradué de $4$ à $16$ ($1$ cm pour $1$ point), en signalant que l’axe ne commence pas à $0$.

On place les $8$ points :
$$
(3\,;6),\ (5\,;7),\ (7\,;9),\ (9\,;10),\ (11\,;10),\ (13\,;12),\ (15\,;13),\ (17\,;13).
$$

*(1 point)*

**2.** Point moyen :
$$
\overline{x} = \frac{3 + 5 + 7 + 9 + 11 + 13 + 15 + 17}{8} = \frac{80}{8} = 10, \qquad \overline{y} = \frac{6 + 7 + 9 + 10 + 10 + 12 + 13 + 13}{8} = \frac{80}{8} = 10.
$$
$$
\boxed{G(10\,;\,10)}
$$

*(1 point)*

**3.** Les points sont regroupés autour d’une droite **montante** : quand le temps de travail augmente, la moyenne a tendance à augmenter. Il y a une **corrélation positive** entre $X$ et $Y$, et les points s’écartent peu d’une droite : un ajustement affine est justifié.

*(1 point)*

**Partie B**

**4.** Premier groupe (élèves 1 à 4) :
$$
\overline{x}_1 = \frac{3 + 5 + 7 + 9}{4} = \frac{24}{4} = 6, \qquad \overline{y}_1 = \frac{6 + 7 + 9 + 10}{4} = \frac{32}{4} = 8, \qquad G_1(6\,;\,8).
$$

Second groupe (élèves 5 à 8) :
$$
\overline{x}_2 = \frac{11 + 13 + 15 + 17}{4} = \frac{56}{4} = 14, \qquad \overline{y}_2 = \frac{10 + 12 + 13 + 13}{4} = \frac{48}{4} = 12, \qquad G_2(14\,;\,12).
$$

*(2 points — 1 point par point moyen)*

**5.** Coefficient directeur :
$$
a = \frac{\overline{y}_2 - \overline{y}_1}{\overline{x}_2 - \overline{x}_1} = \frac{12 - 8}{14 - 6} = \frac{4}{8} = 0{,}5.
$$

Ordonnée à l’origine :
$$
b = \overline{y}_1 - a \, \overline{x}_1 = 8 - 0{,}5 \times 6 = 5.
$$

$$
\boxed{(G_1G_2) : \ y = 0{,}5\,x + 5}
$$

*Vérifications :* avec $G_2$, $0{,}5 \times 14 + 5 = 12$ $\checkmark$ ; avec $G$, $0{,}5 \times 10 + 5 = 10$ $\checkmark$. La droite passe bien par le point moyen $G$, qui est le milieu de $[G_1G_2]$.

*(2 points — 1 point pour l’équation, 1 point pour la vérification avec $G$)*

**Partie C**

**6.** Pour $x = 12$ :
$$
y = 0{,}5 \times 12 + 5 = 11.
$$
L’élève peut espérer une moyenne d’environ $\boxed{11 \text{ sur } 20}$. C’est une **interpolation** ($12$ est compris entre $3$ et $17$) : la prévision est raisonnable.

*(1 point)*

**7.** On résout $0{,}5\,x + 5 = 14$ :
$$
0{,}5\,x = 9 \iff x = 18.
$$
Il faudrait environ $\boxed{18 \text{ heures}}$ de travail par semaine. Cette valeur est un peu au-delà des données observées ($X$ va de $3$ à $17$) : c’est une **extrapolation**, à interpréter avec prudence.

*(1 point)*

**8.** Pour $x = 40$ : $y = 0{,}5 \times 40 + 5 = 25$. Ce résultat est **impossible**, puisqu’une moyenne ne peut pas dépasser $20$. La valeur $x = 40$ est très loin des données observées : l’extrapolation n’a plus de sens, et le modèle affine n’est valable que sur un domaine proche des données.

*(1 point)*

:::methode Ce que le correcteur attend
- Un nuage de points avec **axes gradués et unités**.
- Le point moyen $G$ calculé et placé.
- La corrélation **nommée** (positive ou négative) et justifiée par l’observation.
- Les deux groupes correctement formés (valeurs de $X$ rangées), les points moyens $G_1$ et $G_2$ justes.
- L’équation de la droite de Mayer avec une vérification (par $G_2$ ou par $G$).
- Des prédictions avec l’unité, et la distinction **interpolation / extrapolation** expliquée.
:::
