---
titre: Prévoir les produits de l’électrolyse et calculer un dépôt
difficulte: 1
type: entrainement
indices:
  - Anode = oxydation (+) ; cathode = réduction (−).
  - Convertis les minutes en secondes AVANT de calculer Q = I × t.
  - z est le nombre d’électrons de la demi-équation : 2 pour Cu²⁺, 1 pour Ag⁺.
---

## Énoncé

**Partie A.** Pour chacune des solutions suivantes, dire quel produit se forme à la **cathode (−)** et quel produit se forme à l’**anode (+)**, puis écrire l’équation globale :

1. solution aqueuse de $\mathrm{CuSO_4}$ (électrodes inertes) ;
2. solution aqueuse de $\mathrm{AgNO_3}$ ;
3. solution aqueuse de $\mathrm{NaCl}$ concentrée ;
4. eau acidifiée par $\mathrm{H_2SO_4}$ dilué.

**Partie B.** Une solution de $\mathrm{CuSO_4}$ est soumise à une électrolyse avec une intensité $I = 1{,}0\ \mathrm{A}$ pendant $t = 5\ \mathrm{minutes}$.

**1.** Calculer la quantité d’électricité $Q$ traversant la solution (en coulombs).

**2.** Écrire la demi-équation de réduction du cuivre et en déduire $z$.

**3.** Calculer la masse de cuivre déposée à la cathode ($M(\mathrm{Cu}) = 64\ \mathrm{g\cdot mol^{-1}}$ ; $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$).

**Partie C.** Même intensité ($1{,}0\ \mathrm{A}$) et même durée (5 min) pour une solution de $\mathrm{AgNO_3}$. Calculer la masse d’argent déposée ($M(\mathrm{Ag}) = 108\ \mathrm{g\cdot mol^{-1}}$) et comparer les deux dépôts.

## Solution

**Partie A.**

| Solution | Cathode (−), réduction | Anode (+), oxydation | Équation globale |
| --- | --- | --- | --- |
| 1. $\mathrm{CuSO_4}$ aq. | $\mathrm{Cu^{2+} + 2\,e^- \rightarrow Cu}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4\,H^+ + 4\,e^-}$ | $\mathrm{2\,CuSO_4 + 2\,H_2O \rightarrow 2\,Cu + O_2 + 2\,H_2SO_4}$ |
| 2. $\mathrm{AgNO_3}$ aq. | $\mathrm{Ag^+ + e^- \rightarrow Ag}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4\,H^+ + 4\,e^-}$ | $\mathrm{4\,AgNO_3 + 2\,H_2O \rightarrow 4\,Ag + O_2 + 4\,HNO_3}$ |
| 3. $\mathrm{NaCl}$ aq. | $\mathrm{2\,H_2O + 2\,e^- \rightarrow H_2 + 2\,OH^-}$ | $\mathrm{2\,Cl^- \rightarrow Cl_2 + 2\,e^-}$ | $\mathrm{2\,NaCl + 2\,H_2O \rightarrow H_2 \uparrow + Cl_2 \uparrow + 2\,NaOH}$ |
| 4. $\mathrm{H_2SO_4}$ dilué | $\mathrm{2\,H^+ + 2\,e^- \rightarrow H_2}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4\,H^+ + 4\,e^-}$ | $\mathrm{2\,H_2O \rightarrow 2\,H_2 \uparrow + O_2 \uparrow}$ |

Justifications : aux cas 1 et 2, $\mathrm{SO_4^{2-}}$ et $\mathrm{NO_3^-}$ ne s’oxydent pas → c’est l’eau qui s’oxyde en $\mathrm{O_2}$. Au cas 3, l’eau est réduite à la cathode car $\mathrm{Na^+}$ est trop difficilement réductible ($\mathcal{E}^{\circ} = -2{,}71\ \mathrm{V}$), et les $\mathrm{Cl^-}$ concentrés s’oxydent à l’anode. Au cas 4, ce sont les $\mathrm{H^+}$ qui se réduisent (ils sont concentrés par l’acide).

**Partie B.**

**1.** Conversion : $t = 5\ \mathrm{min} = 5 \times 60 = 300\ \mathrm{s}$.

$$
Q = I \times t = 1{,}0 \times 300 = 300\ \mathrm{C}
$$

**2.** $\mathrm{Cu^{2+} + 2\,e^- \rightarrow Cu}$ : chaque ion cuivre(II) capte **2 électrons**, donc $z = 2$.

**3.** 

$$
n = \frac{Q}{z \times F} = \frac{300}{2 \times 96\,500} = 1{,}55 \times 10^{-3}\ \mathrm{mol}
$$

$$
m(\mathrm{Cu}) = n \times M = 1{,}55 \times 10^{-3} \times 64 \approx 0{,}10\ \mathrm{g}
$$

La cathode gagne environ **0,10 g** de cuivre ; l’anode, elle, perd du cuivre en solution si elle est en cuivre (cas du raffinage), ou dégage $\mathrm{O_2}$ si elle est inerte.

**Partie C.** Même charge : $Q = 300\ \mathrm{C}$. Pour $\mathrm{Ag^+ + e^- \rightarrow Ag}$, $z = 1$ :

$$
n(\mathrm{Ag}) = \frac{300}{1 \times 96\,500} = 3{,}11 \times 10^{-3}\ \mathrm{mol}
$$

$$
m(\mathrm{Ag}) = 3{,}11 \times 10^{-3} \times 108 \approx 0{,}34\ \mathrm{g}
$$

**Comparaison** : sur la même charge et la même durée, l’argent dépose **0,34 g** alors que le cuivre ne dépose que **0,10 g**, soit environ **3,4 fois plus**. La raison tient à deux facteurs : l’argent est plus lourd ($M = 108$ contre 64) **et** il ne consomme qu’un **seul** électron par atome ($z = 1$ contre $z = 2$) — rapport $M/z$ : 108 contre 32.

:::remarque À retenir
Anode = oxydation (+), cathode = réduction (−) ; min → s ; $n = Q/(zF)$ ; $m = n \times M$. La comparaison des dépôts se lit dans le rapport $M/z$.
:::
