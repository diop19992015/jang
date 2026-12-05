---
titre: Circuits, montages et intensité du courant
difficulte: 1
type: entrainement
indices:
  - Repère d’abord le générateur et le sens conventionnel du courant (+ vers − à l’extérieur).
  - Pour le montage, compte les chemins : un seul = série, plusieurs = dérivation.
  - Pour les calculs, utilise I = q/t avec q en C, t en s et I en A.
---

## Énoncé

**Partie A. Lecture d’un circuit**

1. Citer les trois catégories d’éléments d’un circuit électrique.
2. Un circuit contient une pile de $9\ \mathrm{V}$, deux lampes et un interrupteur ouvert. Expliquer pourquoi aucune lampe ne s’allume, puis décrire ce que devient le circuit quand on ferme l’interrupteur.
3. Donner le sens conventionnel du courant à l’extérieur de la pile.

**Partie B. Série ou dérivation**

4. Classer les montages suivants : (a) deux lampes sur une seule boucle ; (b) deux branches reliées aux deux mêmes bornes d’une pile ; (c) une guirlande où le courant traverse les lampes une par une.
5. Dans le montage (b), quelle est la relation entre l’intensité totale $I$ et les intensités $I_1$, $I_2$ des deux branches ?
6. Une lampe de la branche 1 grille : que devient la lampe de la branche 2 ? Justifier.

**Partie C. Effets et calculs**

7. Citer les trois effets du courant électrique et donner un exemple de chacun.
8. Calculer l’intensité qui circule dans un fil si $q = 45\ \mathrm{C}$ traversent sa section en $t = 15\ \mathrm{s}$.
9. Calculer la quantité de charge qui traverse une section en $t = 4\ \mathrm{min}$ lorsque $I = 3\ \mathrm{A}$.
10. Un courant continu et un courant alternatif se distinguent par quoi ?

## Solution

**1. Les éléments d’un circuit.**

Un circuit électrique comprend : un **générateur** (pile, batterie), des **récepteurs** (lampes, résistor, moteur) et des **conducteurs** (fils de cuivre), avec éventuellement un **interrupteur** pour ouvrir ou fermer le circuit.

**2. Circuit ouvert puis fermé.**

L’interrupteur étant **ouvert**, le circuit n’est pas fermé : aucun chemin complet pour le courant, les lampes restent éteintes. Quand on **ferme** l’interrupteur, la boucle est complète, le courant circule de la borne + vers la borne − à l’extérieur de la pile et les lampes s’allument.

**3. Sens conventionnel.**

À l’extérieur du générateur, le courant conventionnel circule **de la borne positive (+) vers la borne négative (−)**. (À l’intérieur de la pile, il va de − vers +.)

**4. Classification des montages.**

- (a) Deux lampes sur une seule boucle → **série**.
- (b) Deux branches aux deux mêmes bornes → **dérivation**.
- (c) Guirlande, lampes traversées une par une → **série**.

**5. Relation en dérivation.**

Le courant total se **partage** entre les branches :

$$
I = I_1 + I_2
$$

Par exemple $I_1 = 0{,}5\ \mathrm{A}$ et $I_2 = 0{,}7\ \mathrm{A}$ donnent $I = 1{,}2\ \mathrm{A}$ au départ de la pile.

**6. Coupure d’une branche.**

La lampe de la branche 2 **continue de fonctionner** : en dérivation, chaque branche est indépendante. La branche 1 est ouverte, $I_1$ devient nul, mais la branche 2 reste une boucle fermée avec la pile.

**7. Les trois effets.**

- **Thermique (effet Joule)** : un conducteur traversé par un courant s’échauffe — fer à repasser.
- **Chimique** : le courant provoque des réactions — électrolyse de l’eau.
- **Magnétique** : le courant crée un champ magnétique — électroaimant.

**8. Intensité.**

Données : $q = 45\ \mathrm{C}$, $t = 15\ \mathrm{s}$.

$$
I = \frac{q}{t} = \frac{45\ \mathrm{C}}{15\ \mathrm{s}} = 3\ \mathrm{A}
$$

L’intensité est $I = 3\ \mathrm{A}$.

**9. Quantité de charge.**

Données : $t = 4\ \mathrm{min} = 4 \times 60 = 240\ \mathrm{s}$, $I = 3\ \mathrm{A}$.

$$
q = I \cdot t = 3\ \mathrm{A} \times 240\ \mathrm{s} = 720\ \mathrm{C}
$$

La quantité de charge est $q = 720\ \mathrm{C}$. (Sans conversion de la durée, on aurait trouvé le faux résultat $3 \times 4 = 12\ \mathrm{C}$.)

**10. Continu et alternatif.**

Le **courant continu** garde le sens et une intensité constants dans le temps (pile, batterie, panneau solaire). Le **courant alternatif** change de sens périodiquement (réseau 230 V, 50 Hz).

:::remarque Contrôle des résultats
Les intensités se situent entre le $\mathrm{mA}$ et la dizaine d’ampères : $3\ \mathrm{A}$ est un ordre de grandeur plausible. La charge $q = I \cdot t$ doit être **plus grande** que $I$ quand $t > 1\ \mathrm{s}$ : si $q < I$, la conversion des minutes en secondes a été oubliée.
:::
