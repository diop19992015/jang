---
titre: Réaliser un croisement et interpréter une carte factorielle
difficulte: 1
type: entrainement
indices:
  - Écrivez d’abord les génotypes des parents (lignées pures = homozygotes).
  - Listez les gamètes : un seul allèle par gène.
  - Pour la carte, additionnez les intervalles adjacents seulement.
---

## Énoncé

1. Chez le pois, les graines rondes ($R$) sont dominantes sur les graines ridées ($r$). Croiser une lignée pure de graines rondes avec une lignée pure de graines ridées. Donner le génotype et le phénotype de la F1, puis les proportions de la F2.
2. Chez le mouton, la laine blanche ($B$) est dominante sur la laine noire ($b$). Un éleveur possède un bélier à laine blanche, de génotype inconnu. Comment peut-il savoir s’il est homozygote ou hétérozygote ? Prévoir la descendance dans les deux cas.
3. Croisement dihybride : $AaBb \times AaBb$ (gènes indépendants, $A$ > $a$, $B$ > $b$). Donner les proportions phénotypiques de la F2.
4. Les gènes $A$ et $B$ sont liés sur un chromosome. Sur $500$ descendants d’un test-cross, $40$ sont recombinés. Calculer la distance en centimorgans entre $A$ et $B$.
5. Une carte donne $A \overset{10}{-\!-\!-} B \overset{6}{-\!-\!-} C$. Quelle distance sépare $A$ et $C$ ?

## Solution

**1. Croisement monohybride.**

Les lignées pures donnent $RR \times rr$ : tous les gamètes de l’un portent $R$, tous ceux de l’autre portent $r$. La **F1 est donc $100\,\% Rr$**, de phénotype **rond** (le caractère ridé est masqué par la dominance). En auto-fécondant la F1 ($Rr \times Rr$), les gamètes $R$ et $r$ se combinent au hasard : la F2 se répartit en $1\,RR : 2\,Rr : 1\,rr$, soit **3 graines rondes pour 1 graine ridée** ($75\,\%$ : $25\,\%$).

**2. Le test-cross.**

L’éleveur croise son bélier blanc avec des **brebis à laine noire**, homozygotes récessives $bb$ (test-cross). Si **tous** les agneaux sont blancs (sur un nombre suffisant de naissances), le bélier est $BB$ ; s’il naît des agneaux noirs (environ **un sur deux**), le bélier est $Bb$ : en effet, un hétérozygote $Bb$ produit la moitié de gamètes $b$, qui rencontrent le $b$ maternel et donnent des agneaux $bb$ noirs. Le test-cross révèle ainsi le génotype caché.

**3. Croisement dihybride.**

$AaBb$ produit 4 gamètes ($AB$, $Ab$, $aB$, $ab$) en parts égales, et de même pour l’autre parent : $16$ combinaisons équiprobables. En regroupant par phénotype ($A\_B\_$, $A\_bb$, $aaB\_$, $aabb$), on obtient **9 double dominant : 3 simple dominant A : 3 simple dominant B : 1 double récessif** — le rapport **9:3:3:1**, expression de l’indépendance des paires d’allèles pendant la méiose.

**4. Distance génétique.**

$$
d = \frac{\text{recombinés}}{\text{total}} \times 100 = \frac{40}{500} \times 100 = 8\ \text{cM}
$$
Les gènes $A$ et $B$ sont séparés par $8$ centimorgans, c’est-à-dire que $8\,\%$ des gamètes portent une combinaison issue d’un crossing-over entre eux : ils sont **liés mais dissociables**.

**5. Distance entre gènes non adjacents.**

Les distances s’additionnent le long du chromosome : $d(A,C) = d(A,B) + d(B,C) = 10 + 6 = \mathbf{16\ cM}$. L’ordre des gènes sur le chromosome est donc $A - B - C$ : $C$ est à $16$ cM de $A$, tandis qu’il n’est qu’à $6$ cM de $B$.
