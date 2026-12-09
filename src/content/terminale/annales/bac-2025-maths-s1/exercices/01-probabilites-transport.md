---
titre: Sujet type BAC — Probabilités de transport et schéma de Bernoulli (d'après BAC 2025)
difficulte: 2
type: bac
annee: 2025
indices:
  - Écris d'abord toutes les probabilités données, puis dessine l'arbre à deux branches.
  - Une probabilité conditionnelle se termine toujours par une fraction : P(intersection) / P(condition).
  - Pour « au moins », utilise le complémentaire : 1 − P(aucun) − P(exactement un).
---

## Énoncé

**Sujet type BAC — Exercice 1 (4 points).**

Un transporteur assure la ligne Dakar – Saint-Louis. Chaque jour de service, le bus a une probabilité d'être retardé, et les retards de deux jours consécutifs sont liés :

- la probabilité d'être en retard le premier jour est $0,2$ ;
- si le bus a été en retard la veille, la probabilité de retard le lendemain est $0,5$ ;
- s'il a été à l'heure la veille, la probabilité de retard le lendemain est $0,1$.

On note, pour $j \in \{1\,;\;2\}$ : $R_j$ = « le bus est en retard le $j^{\text{e}}$ jour » et $H_j$ = « le bus est à l'heure le $j^{\text{e}}$ jour ».

#### Partie I : (2 points)

1. Calculer la probabilité que le bus soit à l'heure le deuxième jour. — **0,75 point**
2. Calculer la probabilité que le bus soit à l'heure pendant les deux jours. — **0,5 point**
3. Au deuxième jour, on signale que le bus est en retard. Quelle est la probabilité qu'il ait aussi été en retard la veille ? — **0,75 point**

#### Partie II : (2 points)

Le lendemain, 6 passagers partent au hasard et indépendamment les uns des autres de leur arrêt ; la probabilité qu'un passager rate le bus est $0,1$.

1. Calculer la probabilité qu'exactement 1 passager rate le bus. — **0,5 point**
2. Calculer la probabilité qu'au moins 2 passagers ratent le bus. — **0,75 point**
3. Pour $n$ passagers, on note $q_n$ la probabilité qu'exactement 1 passager rate le bus.
   a) Montrer que $\dfrac{q_{n+1}}{q_n} = \dfrac{n+1}{n} \times 0,9$. — **0,5 point**
   b) En déduire les valeurs de $n$ pour lesquelles $q_n$ est maximale. — **0,25 point**

## Solution

**Partie I — 1. $P(H_2)$.**

Par la formule des probabilités totales, avec $P(R_1) = 0,2$ et $P(H_1) = 0,8$ :

$$
P(H_2) = P(H_2 \mid H_1)P(H_1) + P(H_2 \mid R_1)P(R_1)
$$

$$
P(H_2) = 0,9 \times 0,8 + 0,5 \times 0,2 = 0,72 + 0,10
$$

$$
\boxed{P(H_2) = 0,82}
$$

**2. $P(H_1 \cap H_2)$.**

Les deux jours à l'heure signifient : à l'heure le 1er jour, puis à l'heure le 2e (probabilité 0,9 dans ce cas) :

$$
P(H_1 \cap H_2) = P(H_1) \times P(H_2 \mid H_1) = 0,8 \times 0,9
$$

$$
\boxed{P(H_1 \cap H_2) = 0,72}
$$

**3. $P_{H_2}(R_1)$.**

$$
P_{H_2}(R_1) = \frac{P(R_1 \cap H_2)}{P(H_2)} = \frac{P(R_1) \times P(H_2 \mid R_1)}{P(H_2)} = \frac{0,2 \times 0,5}{0,82}
$$

$$
\boxed{P_{H_2}(R_1) = \frac{0,1}{0,82} = \frac{5}{41} \approx 0,122}
$$

*(Le bus étant signalé à l'heure le 2e jour, il avait surtout été à l'heure la veille : $P_{H_2}(H_1) = \dfrac{0,72}{0,82} \approx 0,878$.)*

**Partie II — 1. Exactement 1 passager rate le bus.**

C'est un schéma de Bernoulli de paramètre $p = 0,1$ répété $n = 6$ fois :

$$
q_6 = C_6^1 \times (0,1)^1 \times (0,9)^5 = 6 \times 0,1 \times 0,59049
$$

$$
\boxed{q_6 \approx 0,3543}
$$

**2. Au moins 2 passagers ratent le bus.**

$$
P(\text{au moins 2}) = 1 - P(0) - P(1) = 1 - (0,9)^6 - q_6
$$

$$
= 1 - 0,531441 - 0,354294
$$

$$
\boxed{P(\text{au moins 2}) \approx 0,1143}
$$

**3. a) Rapport $\dfrac{q_{n+1}}{q_n}$.**

$$
q_n = C_n^1 (0,1)(0,9)^{n-1} = 0,1 \, n \, (0,9)^{n-1}
$$

$$
\frac{q_{n+1}}{q_n} = \frac{0,1 (n+1) (0,9)^{n}}{0,1 \, n \, (0,9)^{n-1}} = \frac{n+1}{n} \times 0,9
$$

**b) Maximum de $q_n$.**

$q_{n+1} \geqslant q_n \Longleftrightarrow \dfrac{n+1}{n} \times 0,9 \geqslant 1 \Longleftrightarrow 0,9n + 0,9 \geqslant n \Longleftrightarrow n \leqslant 9$.

- pour $n \leqslant 8$ : $\dfrac{q_{n+1}}{q_n} > 1$ (suite croissante) ;
- pour $n = 9$ : $\dfrac{q_{10}}{q_9} = \dfrac{10}{9} \times 0,9 = 1$, donc $q_9 = q_{10}$ ;
- pour $n \geqslant 10$ : $\dfrac{q_{n+1}}{q_n} < 1$ (suite décroissante).

$$
\boxed{q_n \text{ est maximale pour } n = 9 \text{ et } n = 10 \; (q_9 = q_{10} \approx 0{,}3874)}
$$
