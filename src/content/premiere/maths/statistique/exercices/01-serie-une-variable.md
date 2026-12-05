---
titre: Série à une variable : effectifs, moyenne et médiane
difficulte: 1
type: entrainement
indices:
  - Complète le tableau : effectifs cumulés puis fréquences.
  - La moyenne est $\sum n_i x_i \div N$.
  - Pour la médiane, cherche la position $N/2$ dans la série ordonnée.
---

## Énoncé

On considère les notes obtenues par 25 élèves dans une interrogation :

| Note $x_i$ | 8 | 10 | 12 | 14 | 16 |
| --- | --- | --- | --- | --- | --- |
| Effectif $n_i$ | 3 | 5 | 7 | 6 | 4 |

1. Vérifier que le nombre total d'élèves est $N = 25$.
2. Calculer les fréquences de chaque note (compléter le tableau).
3. Calculer la moyenne de la série.
4. Déterminer le mode de la série.
5. Déterminer la médiane de la série.
6. Calculer l'étendue de la série.

## Solution

**1. Nombre total.**
$$
N = 3 + 5 + 7 + 6 + 4 = 25 \ \checkmark
$$

**2. Fréquences** ($f_i = n_i / 25$) :

| Note $x_i$ | 8 | 10 | 12 | 14 | 16 |
| --- | --- | --- | --- | --- | --- |
| Effectif $n_i$ | 3 | 5 | 7 | 6 | 4 |
| Fréquence $f_i$ | $0{,}12$ | $0{,}20$ | $0{,}28$ | $0{,}24$ | $0{,}16$ |

*Contrôle :* $0{,}12 + 0{,}20 + 0{,}28 + 0{,}24 + 0{,}16 = 1{,}00$ $ \checkmark$

**3. Moyenne.** Calculons $\sum n_i x_i$ :
$$
3 \times 8 + 5 \times 10 + 7 \times 12 + 6 \times 14 + 4 \times 16 = 24 + 50 + 84 + 84 + 64 = 306.
$$
$$
\boxed{\bar{x} = \frac{306}{25} = 12{,}24}
$$

**4. Mode.** Le plus fort effectif est $n = 7$, pour la note $12$.
$$
\boxed{\text{Mode} = 12}
$$

**5. Médiane.** $N = 25$ est impair : la médiane est à la position $\dfrac{25 + 1}{2} = 13$-ème valeur de la série **ordonnée** (les notes sont déjà croissantes).

Effectifs cumulés : $3$ (note 8), $3 + 5 = 8$ (note 10), $8 + 7 = 15$ (note 12)…

La 13-ème valeur tombe dans le bloc des notes $12$ (cumulé 15 ≥ 13).
$$
\boxed{\text{Médiane} = 12}
$$

**6. Étendue.**
$$
\boxed{\text{Étendue} = 16 - 8 = 8}
$$

:::remarque Lecture croisée des indicateurs
Moyenne (12,24), médiane (12) et mode (12) sont proches : la série est à peu près **symétrique**. Si la moyenne était nettement supérieure à la médiane, la série serait étirée vers les hautes valeurs.
:::
