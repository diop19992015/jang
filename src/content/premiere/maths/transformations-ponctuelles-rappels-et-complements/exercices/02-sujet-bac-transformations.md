---
titre: Sujet type BAC — Translation et homothétie dans le plan
difficulte: 3
type: bac
annee: 2023
indices:
  - Une équation de droite passant par deux points se déduit du coefficient directeur et d’un point.
  - La translation ajoute le vecteur à chaque coordonnée ; l’image d’un segment est alors un segment de même longueur, parallèle au premier.
  - Pour l’homothétie de centre $C$ et de rapport $k$, écris la propriété caractéristique $\overrightarrow{CA'} = k\,\overrightarrow{CA}$ avant de calculer.
  - Compare les aires : une homothétie de rapport $k$ multiplie les aires par $k^2$.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j})$, on considère le triangle $ABC$ de sommets
$$
A(0\,;\,0), \qquad B(6\,;\,0), \qquad C(0\,;\,4).
$$

**Partie A — Repérage et translation (4 points)**

1. (1 pt) Déterminer une équation cartésienne de la droite $(AB)$, puis une équation cartésienne de la droite $(AC)$.
2. (1,5 pt) On note $\mathcal{T}$ la translation de vecteur $\vec{u}(2\,;\,3)$. Donner les coordonnées des points $A_1$, $B_1$, $C_1$, images respectives de $A$, $B$, $C$ par $\mathcal{T}$.
3. (1,5 pt) Justifier que le quadrilatère $ABA_1B_1$ est un parallélogramme, puis calculer son aire.

**Partie B — Homothétie (4 points)**

4. (2 pts) On considère l’homothétie $\mathcal{H}$ de centre $C(0\,;\,4)$ et de rapport $k = -\dfrac{1}{2}$. Calculer les coordonnées des points $A'$ et $B'$, images respectives de $A$ et $B$ par $\mathcal{H}$.
5. (2 pts) Justifier que les droites $(A'B')$ et $(AB)$ sont parallèles, puis calculer la longueur $A'B'$ et la comparer à $|k| \times AB$.

**Partie C — Conclusion (2 points)**

6. (2 pts) Calculer l’aire du triangle $ABC$, puis l’aire du triangle $A'B'C$ (image de $ABC$ par $\mathcal{H}$), et vérifier que ces deux aires sont dans le rapport $k^2$.

## Solution

**Partie A**

**1.** La droite $(AB)$ passe par $A(0\,;\,0)$ et $B(6\,;\,0)$ : ses deux points ont pour ordonnée $0$, donc
$$
(AB) : y = 0.
$$
De même, $(AC)$ passe par $A(0\,;\,0)$ et $C(0\,;\,4)$ : ses deux points ont pour abscisse $0$, donc
$$
(AC) : x = 0.
$$

**2.** La translation de vecteur $\vec{u}(2\,;\,3)$ ajoute $2$ à chaque abscisse et $3$ à chaque ordonnée :
$$
A_1(0 + 2\,;\,0 + 3) = A_1(2\,;\,3),
$$
$$
B_1(6 + 2\,;\,0 + 3) = B_1(8\,;\,3),
$$
$$
C_1(0 + 2\,;\,4 + 3) = C_1(2\,;\,7).
$$

**3.** On calcule les vecteurs :
$$
\overrightarrow{AB} = (6 - 0\,;\,0 - 0) = (6\,;\,0), \qquad
\overrightarrow{A_1B_1} = (8 - 2\,;\,3 - 3) = (6\,;\,0).
$$
Ainsi $\overrightarrow{A_1B_1} = \overrightarrow{AB}$ : les côtés $[AB]$ et $[A_1B_1]$ sont parallèles de même longueur, donc $ABA_1B_1$ est un **parallélogramme**.

Son aire se calcule comme celle d’un parallélogramme de base $AB = 6$ et de hauteur $3$ (écart des ordonnées de $A$ et $A_1$) :
$$
\text{Aire}(ABA_1B_1) = 6 \times 3 = 18 \text{ unités d’aire.}
$$

**Partie B**

**4.** Par la propriété caractéristique de l’homothétie, $A'$ est l’image de $A$ par $\mathcal{H}$ si et seulement si $\overrightarrow{CA'} = k\,\overrightarrow{CA}$. On calcule
$$
\overrightarrow{CA} = (0 - 0\,;\,0 - 4) = (0\,;\,-4),
$$
$$
\overrightarrow{CA'} = -\frac{1}{2}(0\,;\,-4) = (0\,;\,2),
$$
donc
$$
A' = C + (0\,;\,2) = (0\,;\,4 + 2) = A'(0\,;\,6).
$$
De même,
$$
\overrightarrow{CB} = (6 - 0\,;\,0 - 4) = (6\,;\,-4), \qquad
\overrightarrow{CB'} = -\frac{1}{2}(6\,;\,-4) = (-3\,;\,2),
$$
donc
$$
B' = C + (-3\,;\,2) = (0 - 3\,;\,4 + 2) = B'(-3\,;\,6).
$$

**5.** On calcule le vecteur $\overrightarrow{A'B'}$ :
$$
\overrightarrow{A'B'} = (x_{B'} - x_{A'}\,;\,y_{B'} - y_{A'}) = (-3 - 0\,;\,6 - 6) = (-3\,;\,0).
$$
Or $\overrightarrow{AB} = (6\,;\,0)$, et $(-3\,;\,0) = -\dfrac{1}{2}(6\,;\,0)$, c’est-à-dire
$$
\overrightarrow{A'B'} = k\,\overrightarrow{AB}.
$$
Les vecteurs $\overrightarrow{A'B'}$ et $\overrightarrow{AB}$ étant proportionnels, les droites $(A'B')$ et $(AB)$ sont **parallèles (ou confondues)** — ici elles sont distinctes car $(A'B')$ a pour équation $y = 6$.

Les longueurs :
$$
A'B' = \sqrt{(-3)^2 + 0^2} = 3, \qquad |k| \times AB = \frac{1}{2} \times 6 = 3.
$$
Donc bien $A'B' = |k| \times AB$ : la longueur est multipliée par la valeur absolue du rapport.

**Partie C**

**6.** L’aire de $ABC$ (triangle rectangle en $A$, puisque $(AB)$ est l’axe des abscisses et $(AC)$ l’axe des ordonnées) :
$$
\text{Aire}(ABC) = \frac{1}{2} \times AB \times AC = \frac{1}{2} \times 6 \times 4 = 12 \text{ unités d’aire.}
$$

Le triangle $A'B'C$ a pour base $[A'B']$ (longueur $3$, portée par $y = 6$) et sa hauteur vaut la distance du point $C(0\,;\,4)$ à cette droite :
$$
h = |6 - 4| = 2,
$$
donc
$$
\text{Aire}(A'B'C) = \frac{1}{2} \times 3 \times 2 = 3 \text{ unités d’aire.}
$$

Vérification du rapport :
$$
\frac{\text{Aire}(A'B'C)}{\text{Aire}(ABC)} = \frac{3}{12} = \frac{1}{4} = \left(-\frac{1}{2}\right)^2 = k^2.
$$
L’aire de l’image est bien $k^2$ fois l’aire du triangle de départ : **résultat conforme à la propriété des aires par l’homothétie**.

:::methode Ce que le correcteur attend
- Une équation de droite justifiée (coefficient directeur ou reconnaissance des axes).
- Les coordonnées d’image obtenues par l’expression analytique, calcul posé.
- La justification du parallélogramme par l’égalité $\overrightarrow{A_1B_1} = \overrightarrow{AB}$.
- Pour l’homothétie : l’écriture de la propriété caractéristique $\overrightarrow{CA'} = k\,\overrightarrow{CA}$ avant tout calcul.
- Le rapport des aires égal à $k^2$, avec les deux aires calculées.
:::

:::erreur Erreurs qui coûtent des points
1. Oublier le signe du rapport : $k = -\dfrac{1}{2}$ change le sens des vecteurs (les points $A'$, $B'$ passent « de l’autre côté » du centre $C$).
2. Calculer l’aire du parallélogramme en multipliant $AB$ par l’ordonnée de $A_1$ sans retirer celle de $A$.
3. Conclure « $(A'B') \parallel (AB)$ » sans montrer la proportionnalité des vecteurs.
:::
