---
titre: Sujet type BAC — Cinétique chimique : vitesses, facteurs et catalyse
difficulte: 3
type: bac
annee: 2023
indices:
  - Sépare les trois parties : calcul de vitesse, facteurs cinétiques, catalyse.
  - Utilise toujours le rapport des coefficients stœchiométriques entre espèces.
  - Argumente chaque facteur par une explication microscopique (chocs ou énergie d’activation).
---

## Énoncé

On donne la réaction d’oxydation du monoxyde de carbone :

$$
2CO(g) + O_2(g) \rightarrow 2CO_2(g)
$$

On introduit 4,0 mol de $CO$ et 3,0 mol de $O_2$ dans un récipient de volume $V = 2{,}0$ L à température constante.

**Partie A — Vitesse de réaction (5 points)**

1. Écrire la relation générale liant les vitesses des trois espèces à leurs coefficients stœchiométriques. **(1 pt)**
2. Après 40 s, la quantité de matière de $CO$ est tombée à 3,2 mol. Calculer la variation de concentration du $CO$ puis sa vitesse moyenne de disparition. **(2 pts)**
3. Calculer la vitesse moyenne de disparition de l’oxygène et la vitesse moyenne de formation du dioxyde de carbone. **(1,5 pt)**
4. Calculer la quantité de matière d’oxygène restante après 40 s. **(0,5 pt)**

**Partie B — Facteurs cinétiques (4 points)**

5. Décrire l’influence de la concentration en réactifs sur la vitesse et l’expliquer à l’échelle microscopique. **(1,5 pts)**
6. On double la température du milieu (sans changer les concentrations). Expliquer précisément pourquoi la vitesse augmente. **(1,5 pts)**
7. Indiquer deux autres moyens d’accélérer la réaction du point de vue pratique. **(1 pt)**

**Partie C — Catalyse et rédaction (3 points)**

8. On ajoute une trace de chlorure de ruthénium $RuCl_3$ : la réaction s’accélère nettement, et ce composé est retrouvé à l’identique à la fin. Identifier son rôle et expliquer son mode d’action. **(1,5 pts)**
9. Expliquer pourquoi le catalyseur ne modifie pas la quantité de $CO_2$ obtenue à l’équilibre. **(1,5 pts)**

## Solution

**Partie A**

**1.** Pour $2CO + O_2 \rightarrow 2CO_2$ :

$$
\boxed{\frac{v_{CO}}{2} = \frac{v_{O_2}}{1} = \frac{v_{CO_2}}{2}}
$$

Les vitesses des espèces sont proportionnelles à leurs coefficients stœchiométriques.

**2.** Quantité de $CO$ disparue :

$$
\Delta n(CO) = 4{,}0 - 3{,}2 = 0{,}8\ \text{mol}
$$

Variation de concentration ($V = 2{,}0$ L) :

$$
|\Delta c(CO)| = \frac{0{,}8}{2{,}0} = 0{,}40\ \text{mol·L}^{-1}
$$

Vitesse moyenne :

$$
v_{CO} = \frac{|\Delta c|}{\Delta t} = \frac{0{,}40}{40} = 1{,}0 \times 10^{-2}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$

**3.** D’après la relation du 1 :

$$
v_{O_2} = \frac{v_{CO}}{2} = \frac{1{,}0 \times 10^{-2}}{2} = 5{,}0 \times 10^{-3}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$

$$
v_{CO_2} = v_{CO} = 1{,}0 \times 10^{-2}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$

**4.** L’oxygène consommé vaut la moitié du $CO$ disparu (coefficient 1 pour 2) :

$$
\Delta n(O_2) = \frac{\Delta n(CO)}{2} = \frac{0{,}8}{2} = 0{,}4\ \text{mol}
$$

Reste : $n(O_2) = 3{,}0 - 0{,}4 = 2{,}6$ mol (l’oxygène est encore en excès).

**Partie B**

**5.** Augmenter la concentration en réactifs **augmente la vitesse**. À l’échelle microscopique, les particules sont plus rapprochées dans le même volume : la fréquence des collisions entre particules de $CO$ et d’$O_2$ augmente, donc le nombre de chocs efficaces par unité de temps augmente — la réaction progresse plus vite.

**6.** La vitesse augmente, et surtout parce qu’une **plus grande fraction des particules possède une énergie supérieure ou égale à l’énergie d’activation $E_a$**. Seules les collisions dont l’énergie dépasse $E_a$ sont efficaces : la distribution des énergies étant déplacée vers les hautes valeurs, leur nombre s’accroît fortement (l’agitation et la fréquence de chocs augmentent aussi, mais c’est l’effet sur $E_a$ qui domine). Empiriquement, la vitesse est doublée ou triplée par +10 °C.

**7.** Deux autres moyens pratiques :
- **augmenter la surface de contact** si l’un des réactifs est solide (utiliser une poudre plutôt qu’un bloc) ;
- **agiter** le mélange pour renouveler continuellement les espèces en contact.
(On peut aussi augmenter la pression pour des gaz, ce qui revient à augmenter les concentrations.)

**Partie C**

**8.** Le $RuCl_3$ est un **catalyseur**. Il est retrouvé à l’identique : il n’est pas consommé au bilan. Son mode d’action : il fournit un **mécanisme réactionnel alternatif** comportant des étapes de plus faible énergie d’activation ; la réaction se fait « en plusieurs petits pas » au lieu de franchir la grande barrière unique — donc beaucoup plus de collisions deviennent efficaces et la vitesse augmente fortement.

**9.** Le catalyseur **abaisse $E_a$ dans les deux sens** (formation et consommation des produits) : il accélère l’atteinte de l’équilibre mais **ne déplace pas sa position**. Le rendement final (quantité de $CO_2$ à l’équilibre) ne dépend que de la température, de la pression et des concentrations selon Le Châtelier — pas du chemin suivi. Le catalyseur fait donc gagner du **temps**, pas des **moles** ; $\Delta H$ de la réaction reste par ailleurs inchangé.

:::methode Ce que le correcteur attend
- La relation $v_{CO}/2 = v_{O_2} = v_{CO_2}/2$ avec les coefficients.
- $|\Delta c| = 0{,}40$ mol·L$^{-1}$, $v_{CO} = 1{,}0 \times 10^{-2}$, $v_{O_2} = 5{,}0 \times 10^{-3}$, $v_{CO_2} = 1{,}0 \times 10^{-2}$ mol·L$^{-1}$·s$^{-1}$.
- $n(O_2)$ restant = 2,6 mol (excès vérifié).
- Concentration → « chocs plus fréquents » ; température → « fraction avec $E \geq E_a$ ».
- Catalyseur : mécanisme alternatif, $E_a$ abaissée, non consommé, équilibre non déplacé (« fait gagner du temps, pas des moles »).
:::
