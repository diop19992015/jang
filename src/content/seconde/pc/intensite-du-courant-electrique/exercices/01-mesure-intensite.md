---
titre: Mesure de l’intensité et loi des nœuds
difficulte: 1
type: entrainement
indices:
  - I = q/t : convertis toute durée en secondes avant de calculer.
  - Ampèremètre en série, calibre supérieur à la valeur attendue, mesure rédigée avec incertitude.
  - Pour un nœud : ce qui entre = ce qui sort.
---

## Énoncé

**Partie A. Débit de charges**

1. Définir l’intensité du courant et donner son unité SI.
2. Calculer l’intensité si $q = 24\ \mathrm{C}$ traversent une section en $t = 8\ \mathrm{s}$.
3. Calculer la quantité de charge qui traverse une section pendant $t = 2\ \mathrm{min}$ lorsque $I = 1{,}5\ \mathrm{A}$.
4. Un courant de $0{,}5\ \mathrm{A}$ circule pendant $10\ \mathrm{s}$. Combien d’électrons sont passés ? ($e = 1{,}6 \times 10^{-19}\ \mathrm{C}$)

**Partie B. Ampèremètre et calibres**

5. Comment doit-on brancher un ampèremètre pour mesurer l’intensité traversant une lampe ? Justifier.
6. On attend une intensité d’environ $2\ \mathrm{A}$. Quel calibre choisir parmi $0 \sim 0{,}6\ \mathrm{A}$ et $0 \sim 5\ \mathrm{A}$ ? Pourquoi ne pas choisir l’autre ?
7. Avec le calibre $0 \sim 0{,}6\ \mathrm{A}$, la lecture est $0{,}48\ \mathrm{A}$. Rédiger cette mesure avec son incertitude et calculer l’incertitude relative.
8. Pourquoi un ampèremètre branché en dérivation est-il dangereux ?

**Partie C. Loi des nœuds**

9. Énoncer la loi des nœuds.
10. Un nœud reçoit $I_1 = 0{,}3\ \mathrm{A}$ ; deux branches sortantes portent $I_2 = 0{,}12\ \mathrm{A}$ et $I_3$. Calculer $I_3$.
11. Dans un circuit en série, deux lampes portent $I_1 = 0{,}4\ \mathrm{A}$ et $I_2 = 0{,}4\ \mathrm{A}$. Quelle est l’intensité fournie par la pile ?

## Solution

**1. Définition.**

L’intensité est le **débit de charges**, c’est-à-dire la quantité de charge qui traverse une section par unité de temps : $I = q/t$. Son unité SI est l’**ampère** ($\mathrm{A}$), avec $1\ \mathrm{A} = 1\ \mathrm{C/s}$.

**2. Intensité.**

Données : $q = 24\ \mathrm{C}$, $t = 8\ \mathrm{s}$.

$$
I = \frac{q}{t} = \frac{24\ \mathrm{C}}{8\ \mathrm{s}} = 3\ \mathrm{A}
$$

L’intensité est $I = 3\ \mathrm{A}$.

**3. Quantité de charge.**

Données : $t = 2\ \mathrm{min} = 120\ \mathrm{s}$, $I = 1{,}5\ \mathrm{A}$.

$$
q = I \cdot t = 1{,}5\ \mathrm{A} \times 120\ \mathrm{s} = 180\ \mathrm{C}
$$

La charge est $q = 180\ \mathrm{C}$.

**4. Nombre d’électrons.**

D’abord la charge : $q = I \cdot t = 0{,}5 \times 10 = 5\ \mathrm{C}$.

Puis :

$$
n = \frac{q}{e} = \frac{5\ \mathrm{C}}{1{,}6 \times 10^{-19}\ \mathrm{C}} = 3{,}125 \times 10^{19}
$$

Environ $3{,}1 \times 10^{19}$ électrons ont traversé la section.

**5. Branchement.**

L’ampèremètre se branche **en série** avec la lampe : il faut que **tout** le courant à mesurer le traverse, sinon il ne mesure pas le débit complet de la lampe. En dérivation, sa résistance quasi nulle créerait un court-circuit.

**6. Choix du calibre.**

On choisit le calibre $0 \sim 5\ \mathrm{A}$ : sa valeur maximale ($5\ \mathrm{A}$) est supérieure à $2\ \mathrm{A}$, l’aigue restera dans l’échelle. Le calibre $0 \sim 0{,}6\ \mathrm{A}$ serait **dépassé** : l’aiguille partirait à fond à droite, avec risque de casse de l’appareil.

**7. Mesure rédigée.**

Sur le calibre $0 \sim 0{,}6\ \mathrm{A}$, l’incertitude vaut $\pm 0{,}02\ \mathrm{A}$ :

$$
I = (0{,}48 \pm 0{,}02)\ \mathrm{A}
$$

Incertitude relative :

$$
\frac{U(I)}{I} \times 100 = \frac{0{,}02}{0{,}48} \times 100 \approx 4{,}2\ \mathrm{\%}
$$

**8. Dérivation dangereuse.**

L’ampèremètre a une résistance très faible : branché en dérivation, il relie les deux points par un quasi-court-circuit, le courant devient très élevé et l’appareil (ou la pile) peut griller. C’est l’erreur de câblage la plus sanctionnée.

**9. Loi des nœuds.**

En tout point d’un circuit, la somme des intensités **entrantes** est égale à la somme des intensités **sortantes** : $\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}$. Elle traduit la conservation de la charge.

**10. Calcul de $I_3$.**

Le courant entrant $I_1$ se partage : $I_1 = I_2 + I_3$.

$$
I_3 = I_1 - I_2 = 0{,}3 - 0{,}12 = 0{,}18\ \mathrm{A}
$$

La troisième branche porte $I_3 = 0{,}18\ \mathrm{A}$. Vérification : $0{,}12 + 0{,}18 = 0{,}3\ \mathrm{A} = I_1$. ✓

**11. Montage en série.**

En série, le courant est le même en tout point : $I = I_1 = I_2 = 0{,}4\ \mathrm{A}$. La pile fournit $I = 0{,}4\ \mathrm{A}$ (les intensités ne s’additionnent pas en série).

:::remarque Contrôle des résultats
Les intensités obtenues ($3\ \mathrm{A}$, $1{,}5\ \mathrm{A}$, $0{,}18\ \mathrm{A}$) sont dans la plage habituelle (mA à dizaines d’A). Le bilan du nœud (0,12 + 0,18 = 0,3) doit être exact : s’il ne l’est pas, revérifier le sens entrant/sortant.
:::
