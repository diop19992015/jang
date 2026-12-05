---
titre: Sujet type BAC — Statistique : série à une variable et ajustement linéaire
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour la moyenne, calcule $\sum n_i x_i$ puis divise par $N$.
  - Pour la médiane, repère la position $N/2$ (ou $(N+1)/2$) dans la série ordonnée grâce aux effectifs cumulés.
  - Pour la droite, utilise le point moyen et un point lu sur la droite pour calculer $a$, puis $b = \bar{y} - a\bar{x}$.
---

## Énoncé

On considère les 30 résultats d'une épreuve, notés de 0 à 20 :

| Note $x_i$ | 4 | 8 | 10 | 12 | 14 | 16 |
| --- | --- | --- | --- | --- | --- | --- |
| Effectif $n_i$ | 2 | 4 | 6 | 8 | 6 | 4 |

**Partie A — Série à une variable**

1. Vérifier $N = 30$ et compléter le tableau des fréquences cumulées.
2. Calculer la moyenne de la série.
3. Déterminer le mode et le médiane.
4. Un élève affirme : « La moyenne est 11 donc la moitié de la classe est au-dessus de 11 ». Cette affirmation est-elle correcte ? Justifier.

**Partie B — Série à deux variables**

On étudie le lien entre le nombre d'heures de travail $x$ (en h) et la note $y$ (sur 20) obtenue par 6 élèves :

| Élève | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| $x$ (h) | 1 | 2 | 3 | 4 | 5 | 6 |
| $y$ | 6 | 8 | 9 | 12 | 13 | 14 |

5. Calculer $\bar{x}$ et $\bar{y}$, puis donner le point moyen $M$.
6. Justifier que les points sont à peu près alignés et proposer, à main levée, une droite d'ajustement passant par $M$.
7. En déduire une note prédite pour un élève travaillant 7 heures.

## Solution

**Partie A**

**1.** $N = 2 + 4 + 6 + 8 + 6 + 4 = 30$ $ \checkmark$

Fréquences cumulées ($F_i = \sum n_j / 30$) :

| $x_i$ | 4 | 8 | 10 | 12 | 14 | 16 |
| --- | --- | --- | --- | --- | --- | --- |
| $n_i$ | 2 | 4 | 6 | 8 | 6 | 4 |
| cumulé | 2 | 6 | 12 | 20 | 26 | 30 |
| $F_i$ | $0{,}067$ | $0{,}2$ | $0{,}4$ | $0{,}667$ | $0{,}867$ | $1$ |

*(1 point)*

**2.** $\sum n_i x_i$ :
$$
2 \times 4 + 4 \times 8 + 6 \times 10 + 8 \times 12 + 6 \times 14 + 4 \times 16 = 8 + 32 + 60 + 96 + 84 + 64 = 344.
$$
$$
\boxed{\bar{x} = \frac{344}{30} \approx 11{,}47}
$$

*(1 point)*

**3.** *Mode :* le plus fort effectif est $n = 8$ → note $12$.
$$
\boxed{\text{Mode} = 12}
$$

*Médiane :* $N = 30$ pair → position moyenne entre la 15-ème et la 16-ème valeur. Cumulés : 12 (note 10) puis 20 (note 12) : les valeurs 13 à 20 valent toutes 12. Donc 15-ème et 16-ème valent 12 :
$$
\boxed{\text{Médiane} = 12}
$$

*(2 points)*

**4.** L'affirmation est **fausse**. La médiane (12) est la valeur qui sépare la classe en deux moitiés : 15 élèves ont une note $\leq 12$ et 15 élèves $\geq 12$. Or $11 < 12$ : les élèves « au-dessus de 11 » sont ceux de notes 12, 14, 16, soit $8 + 6 + 4 = 18$ élèves, c'est-à-dire $18/30 = 60\%$ de la classe — pas la moitié.

$$
\boxed{\text{Faux : 60 \% de la classe est au-dessus de 11 (via la médiane 12)}}
$$

*Autre argument :* la moyenne ne donne aucune information directe sur le nombre d'élèves au-dessus d'elle : c'est la **médiane** qui partage l'effectif.

*(2 points)*

**Partie B**

**5.**
$$
\bar{x} = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{21}{6} = 3{,}5
$$
$$
\bar{y} = \frac{6 + 8 + 9 + 12 + 13 + 14}{6} = \frac{62}{6} \approx 10{,}33
$$
$$
\boxed{M(3{,}5\,;10{,}33)}
$$

*(1 point)*

**6.** Le nuage est **croissant** : quand $x$ augmente, $y$ augmente ; les points sont proches d'une droite (alignement visuel). On trace à main levée une droite passant par $M(3{,}5\,;10{,}33)$ et proche des points.

Lecture sur la droite de deux points, par exemple $(1\,;7)$ et $(6\,;14)$ :
$$
a = \frac{14 - 7}{6 - 1} = \frac{7}{5} = 1{,}4
$$
Puis $b = \bar{y} - a\bar{x} = 10{,}33 - 1{,}4 \times 3{,}5 = 10{,}33 - 4{,}9 = 5{,}43$.

$$
\boxed{y = 1{,}4x + 5{,}4 \ (\text{ajustement à main levée, réponses proches acceptées})}
$$

*(2 points)*

**7.** En $x = 7$ :
$$
y = 1{,}4 \times 7 + 5{,}4 = 9{,}8 + 5{,}4 = 15{,}2.
$$
$$
\boxed{\text{Note prédite } \approx 15/20 \text{ pour 7 heures de travail}}
$$

*(1 point)*

:::methode Ce que le correcteur attend
- Tableaux **complétés** et totaux vérifiés (effectifs et fréquences).
- Moyenne avec la **somme pondérée** montrée, arrondi à 0,01 près.
- Médiane trouvée par les **effectifs cumulés** (jamais « à l'œil »).
- Réfutation de l'affirmation par un **comptage** précis (18 élèves) ou par l'argument médiane/moyenne.
- Ajustement : droite passant par $M$, $a$ puis $b$ calculés, réponse **proche** acceptée (main levée), prédiction en $x = 7$.
:::
