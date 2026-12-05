---
titre: Sujet type BAC — Mesure de l’intensité, incertitudes et loi des nœuds
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris toujours I = q/t avec les unités, et convertis les minutes en secondes.
  - Pour l’ampèremètre : en série, calibre > valeur attendue, mesure avec incertitude.
  - Entoure le nœud et applique Σ entrées = Σ sorties avant tout calcul.
---

## Énoncé

**Contexte.** L’élève étudie le circuit ci-dessous : une pile, un interrupteur $K$, puis deux branches en dérivation contenant les résistors $R_1$ et $R_2$. Un ampèremètre $A_1$ mesure le courant total, $A_2$ mesure le courant dans la branche de $R_1$. Lors de la mesure, l’élève note : $A_1$ sur calibre $0 \sim 5\ \mathrm{A}$ indique $1{,}40\ \mathrm{A}$, $A_2$ sur calibre $0 \sim 0{,}6\ \mathrm{A}$ indique $0{,}55\ \mathrm{A}$.

**Partie A — Mesure de l’intensité** (3,5 points)

1. Justifier le branchement de l’ampèremètre $A_1$ (position dans le circuit). (1 pt)
2. Rédiger les deux mesures avec leurs incertitudes respectives (calibres : $0 \sim 5\ \mathrm{A} \to \pm 0{,}1\ \mathrm{A}$ ; $0 \sim 0{,}6\ \mathrm{A} \to \pm 0{,}02\ \mathrm{A}$). (1,5 pt)
3. Calculer l’incertitude relative de chaque mesure et dire quelle est la plus précise en pourcentage. (1 pt)

**Partie B — Loi des nœuds** (3 points)

4. Donner l’intensité $I_2$ dans la branche de $R_2$ en appliquant la loi des nœuds. (1,5 pt)
5. Calculer la quantité de charge qui traverse $A_1$ pendant $t = 3\ \mathrm{min}$. (1 pt)
6. En déduire le nombre d’électrons ($e = 1{,}6 \times 10^{-19}\ \mathrm{C}$). (0,5 pt)

**Partie C — Grandeur et incertitude** (3,5 points)

7. L’élève affirme : « l’intensité vaut $1{,}4\ \mathrm{A} \pm 10\ \mathrm{\%}$ ». Donner la valeur numérique de l’incertitude absolue correspondante en $\mathrm{A}$ puis rédiger la mesure correctement. (1,5 pt)
8. Un second relevé donne $I = (0{,}55 \pm 0{,}02)\ \mathrm{A}$. Calculer l’incertitude relative en pourcentage. (1 pt)
9. On remplace la pile par un générateur qui fournit un courant de sens variable dans le temps : de quelle nature de courant s’agit-il ? (1 pt)

**Barème total : 10 points**

## Solution

**1. Branchement de $A_1$.**

L’ampèremètre $A_1$ doit mesurer le courant total délivré par la pile : il se branche **en série** sur la branche principale, avant le point de nœud. Toute l’intensité $A_1$ le traverse, conformément à la règle (l’ampèremètre n’est jamais en dérivation : cela provoquerait un court-circuit).

**2. Mesures rédigées.**

Sur le calibre $0 \sim 5\ \mathrm{A}$, l’incertitude vaut $\pm 0{,}1\ \mathrm{A}$ :

$$
I_{A_1} = (1{,}40 \pm 0{,}1)\ \mathrm{A}
$$

Sur le calibre $0 \sim 0{,}6\ \mathrm{A}$, l’incertitude vaut $\pm 0{,}02\ \mathrm{A}$ :

$$
I_{A_2} = (0{,}55 \pm 0{,}02)\ \mathrm{A}
$$

**3. Incertitudes relatives.**

$$
\frac{U_1}{I_1} \times 100 = \frac{0{,}1}{1{,}40} \times 100 \approx 7{,}1\ \mathrm{\%}
$$

$$
\frac{U_2}{I_2} \times 100 = \frac{0{,}02}{0{,}55} \times 100 \approx 3{,}6\ \mathrm{\%}
$$

La mesure de $A_2$ ($3{,}6\ \mathrm{\%}$) est la **plus précise** : son calibre est mieux adapté à la valeur mesurée.

**4. Intensité dans $R_2$.**

Le nœud sépare le courant total $I = I_{A_1}$ en deux branches : $I = I_1 + I_2$.

$$
I_2 = I - I_1 = 1{,}40 - 0{,}55 = 0{,}85\ \mathrm{A}
$$

La branche de $R_2$ porte $I_2 = 0{,}85\ \mathrm{A}$.

**5. Quantité de charge.**

Données : $I = 1{,}40\ \mathrm{A}$, $t = 3\ \mathrm{min} = 180\ \mathrm{s}$.

$$
q = I \cdot t = 1{,}40\ \mathrm{A} \times 180\ \mathrm{s} = 252\ \mathrm{C}
$$

La charge traversant $A_1$ est $q = 252\ \mathrm{C}$.

**6. Nombre d’électrons.**

$$
n = \frac{q}{e} = \frac{252}{1{,}6 \times 10^{-19}} \approx 1{,}6 \times 10^{21}
$$

Environ $1{,}6 \times 10^{21}$ électrons traversent $A_1$ pendant 3 minutes.

**7. Incertitude absolue.**

$I = 1{,}4\ \mathrm{A} \pm 10\ \mathrm{\%}$ :

$$
U(I) = \frac{10}{100} \times 1{,}4 = 0{,}14\ \mathrm{A}
$$

La mesure correctement rédigée est :

$$
I = (1{,}4 \pm 0{,}14)\ \mathrm{A}
$$

**8. Incertitude relative.**

$$
\frac{U(I)}{I} \times 100 = \frac{0{,}02}{0{,}55} \times 100 \approx 3{,}6\ \mathrm{\%}
$$

L’incertitude relative est d’environ $3{,}6\ \mathrm{\%}$ : la mesure est relativement précise.

**9. Nature du courant.**

Un courant dont le sens varie dans le temps est un courant **alternatif (CA)**. Le courant continu, lui, garde un sens constant.

:::methode Ce que le correcteur attend
- La **position de l’ampèremètre** justifiée (en série, mesure du courant total).
- Les deux mesures rédiger **valeur ± incertitude absolue avec unité**.
- Les incertitudes relatives calculées et **comparées**.
- $q = I \cdot t$ avec la conversion $3\ \mathrm{min} = 180\ \mathrm{s}$.
- Le vocabulaire exact : nœud, branche, calibre, courant alternatif.
:::

:::erreur Pièges classiques
1. Oublier les incertitudes ou les écrire en pourcentage dans la mesure principale.
2. Confondre incertitude absolue ($0{,}14\ \mathrm{A}$) et relative ($10\ \mathrm{\%}$).
3. Convertir $3\ \mathrm{min}$ en $3\ \mathrm{s}$ : $q$ serait faux ($4{,}2\ \mathrm{C}$ au lieu de $252\ \mathrm{C}$).
4. Soustraire $I_1$ de $I_2$ au lieu de $I - I_1$ : le courant total est le **plus grand**.
:::
