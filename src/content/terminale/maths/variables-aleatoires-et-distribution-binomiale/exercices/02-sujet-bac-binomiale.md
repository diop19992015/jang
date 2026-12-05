---
titre: Sujet type BAC — Sondage et loi binomiale
difficulte: 3
type: bac
annee: 2023
indices:
  - Vérifie les conditions d'application de la loi binomiale : n répétitions, deux issues, p constant, indépendance.
  - P(X ≥ 1) se calcule toujours par le complémentaire 1 − P(X = 0).
  - Pour P(X ≤ 2), somme les trois probabilités P(X = 0), P(X = 1) et P(X = 2).
---

## Énoncé

Une enquête réalisée dans une ville du Sénégal montre que $20\,\%$ des élèves du secondaire possèdent un vélo. On interroge au hasard $8$ élèves dans une population très nombreuse. On note $X$ le nombre d'élèves interrogés qui possèdent un vélo.

**Partie A — Modélisation et calculs de probabilités**

1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.
2. Calculer $P(X = 0)$ avec deux décimales significatives.
3. Calculer la probabilité qu'**au moins un** élève interrogé possède un vélo.

**Partie B — Lois conjointes et moments**

4. Calculer la probabilité qu'au plus deux élèves possèdent un vélo, soit $P(X \leq 2)$.
5. Calculer l'espérance $\mathbb{E}(X)$, la variance $\operatorname{Var}(X)$ et l'écart-type $\sigma(X)$.
6. Interpréter $\mathbb{E}(X)$ dans le contexte de l'enquête.

**Partie C — Interprétation**

7. Calculer la probabilité que $4$ élèves exactement possèdent un vélo. Ce résultat est-il probable ? Justifier.

## Solution

**Partie A**

**1.** L'interrogation de chaque élève constitue une épreuve de Bernoulli :

- il y a exactement deux issues : l'élève possède un vélo (succès) ou non (échec) ;
- la probabilité de succès est $p = 0{,}2$, constante car les élèves sont tirés au hasard dans une population très nombreuse ;
- les $8$ interrogations sont indépendantes (tirage avec remise « en population »).

Les conditions étant réunies, $X \sim \mathcal{B}(8\,;\,0{,}2)$.

**2.** On applique $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$ avec $n = 8$, $p = 0{,}2$ et $k = 0$ :

$$
P(X = 0) = \binom{8}{0} (0{,}2)^0 (0{,}8)^8 = (0{,}8)^8 \approx 0{,}168.
$$

En effet, $(0{,}8)^2 = 0{,}64$, $(0{,}8)^4 = 0{,}4096$ et $(0{,}8)^8 = (0{,}4096)^2 \approx 0{,}16777$.

**3.** « Au moins un » se traite par le complémentaire (aucun élève ne possède de vélo) :

$$
P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}16777 \approx 0{,}832.
$$

Il y a environ $83,2\,\%$ de chances qu'au moins un élève interrogé possède un vélo.

**Partie B**

**4.** On calcule les deux probabilités manquantes :

$$
P(X = 1) = \binom{8}{1} (0{,}2)^1 (0{,}8)^7 = 8 \times 0{,}2 \times 0{,}2097152 \approx 0{,}336,
$$

$$
P(X = 2) = \binom{8}{2} (0{,}2)^2 (0{,}8)^6 = 28 \times 0{,}04 \times 0{,}262144 \approx 0{,}294.
$$

D'où

$$
P(X \leq 2) = P(X = 0) + P(X = 1) + P(X = 2) \approx 0{,}168 + 0{,}336 + 0{,}294 = 0{,}798.
$$

(En calcul exact : $0{,}16777216 + 0{,}33554432 + 0{,}29360128 = 0{,}79691776 \approx 0{,}797$.)

**5.** Avec la loi binomiale $\mathcal{B}(8\,;\,0{,}2)$ :

$$
\mathbb{E}(X) = n\,p = 8 \times 0{,}2 = 1{,}6,
$$

$$
\operatorname{Var}(X) = n\,p\,(1-p) = 8 \times 0{,}2 \times 0{,}8 = 1{,}28,
$$

$$
\sigma(X) = \sqrt{1{,}28} \approx 1{,}13.
$$

**6.** $\mathbb{E}(X) = 1{,}6$ signifie que, si l'enquête était répétée un très grand nombre de fois, le nombre moyen d'élèves possédant un vélo par groupe de 8 interrogés serait d'environ $1,6$. L'écart-type $1{,}13$ mesure la fluctuation typique autour de cette moyenne.

**Partie C**

**7.** Avec $k = 4$ :

$$
P(X = 4) = \binom{8}{4} (0{,}2)^4 (0{,}8)^4 = 70 \times 0{,}0016 \times 0{,}4096 = 0{,}0458752 \approx 0{,}046.
$$

Cette probabilité vaut environ $4{,}6\,\%$, soit moins de 1 chance sur 20 : l'événement « exactement 4 élèves sur 8 possèdent un vélo » est **peu probable**, ce qui est cohérent avec l'espérance $1{,}6$ : les valeurs proches de $4$ sont très éloignées de la moyenne (c'est plus de 2 écart-types au-dessus).

:::methode Ce que le correcteur attend
- La justification complète des conditions de la binomiale (le mot « indépendantes » est souvent noté).
- Le complémentaire explicité pour « au moins un ».
- $\mathbb{E}$, $\operatorname{Var}$ et $\sigma$ avec les formules $np$ et $np(1-p)$, et une interprétation rédigée avec les mots du contexte.
- Une conclusion « probable / peu probable » justifiée par le calcul et non affirmée sans preuve.
:::

:::remarque Barème indicatif (10 points)
Partie A : 4 points ($1{,}5 + 1 + 1{,}5$). Partie B : 4 points ($1{,}5 + 1{,}5 + 1$). Partie C : 2 points. L'oubli du complémentaire à la question 3 fait perdre la totalité des points de cette question ; une réponse « probable » sans calcul à la question 7 ne vaut aucun point.
:::
