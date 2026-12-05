---
titre: Sujet type BAC — Pile Daniell et pile usuelle
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris d’abord les deux demi-équations, puis additionne-les.
  - Anode (−) = oxydation ; cathode (+) = réduction : jamais l’inverse.
  - L’énergie débitée se calcule avec W = U·I·t.
---

## Énoncé

**Contexte.** Une pile Daniell est constituée d’une lame de zinc de masse $m_1 = 10{,}0\\ \\mathrm{g}$ plongée dans $1\\ \\mathrm{L}$ de solution $\\mathrm{ZnSO_4}$ et d’une lame de cuivre plongée dans $1\\ \\mathrm{L}$ de solution $\\mathrm{CuSO_4}$ de concentration $c = 0{,}5\\ \\mathrm{mol \\cdot L^{-1}}$, reliées par un pont salin. On donne $A_r(\\mathrm{Zn}) = 65{,}4$, $A_r(\\mathrm{Cu}) = 63{,}5$, $\\mathcal{E} = 1{,}10\\ \\mathrm{V}$.

**Partie A — Fonctionnement de la pile** (4 points)

1. Écrire les demi-équations électroniques qui se déroulent à l’anode et à la cathode. (1,5 pt)
2. Écrire la réaction globale et donner le sens de circulation des électrons. (1 pt)
3. Justifier le rôle indispensable du pont salin. (1 pt)
4. Déterminer la borne positive et la valeur de la tension mesurée au voltmètre. (0,5 pt)

**Partie B — Bilan quantitatif** (3,5 points)

5. Calculer la quantité de matière d’ions $\\mathrm{Cu^{2+}}$ présents dans la solution. (1 pt)
6. Calculer la masse de cuivre qui peut se déposer si tout le $\\mathrm{Cu^{2+}}$ est consommé. (1 pt)
7. Calculer la masse de zinc correspondante consommée à l’anode. (1 pt)
8. Quelle lame limite la durée de fonctionnement de la pile ? Justifier. (0,5 pt)

**Partie C — Énergie** (2,5 points)

9. La pile débite un courant $I = 0{,}5\\ \\mathrm{A}$ pendant $t = 20\\ \\mathrm{min}$. Calculer la charge traversée. (1 pt)
10. Calculer l’énergie fournie par la pile (on suppose $U = \\mathcal{E} = 1{,}10\\ \\mathrm{V}$). (1 pt)
11. Quelle transforme-t-on : l’énergie chimique en énergie électrique, ou l’inverse ? (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Demi-équations.**

- Anode (oxydation) : $\\mathrm{Zn \\rightarrow Zn^{2+} + 2\\ e^-}$
- Cathode (réduction) : $\\mathrm{Cu^{2+} + 2\\ e^- \\rightarrow Cu}$

**2. Réaction globale et sens des électrons.**

Addition des deux demi-équations (les 2 $e^-$ se simplifient) :

$$
\mathrm{Zn(s) + Cu^{2+}(aq) \rightarrow Zn^{2+}(aq) + Cu(s)}
$$

Les électrons circulent dans le circuit extérieur **de l’anode (lampe de zinc, −) vers la cathode (lampe de cuivre, +)**.

**3. Rôle du pont salin.**

Le pont salin assure la fermeture du circuit par les **ions** : sans lui, le circuit serait ouvert, aucun courant ne circulerait et la pile ne débiterait plus. Il maintient aussi l’électroneutralité : les anions compensent l’excès de $\\mathrm{Zn^{2+}}$ formé à l’anode, les cations compensent la perte de $\\mathrm{Cu^{2+}}$ à la cathode. Il ne transporte **pas** les électrons.

**4. Polarité et tension.**

La cathode (+) est la lame de **cuivre** (réduction de $\\mathrm{Cu^{2+}}$), l’anode (−) la lame de zinc. Le voltmètre idéal mesure :

$$
U = \mathcal{E} = 1{,}10\ \mathrm{V}
$$

**5. Quantité de matière de $\\mathrm{Cu^{2+}}$.**

$$
n(\mathrm{Cu^{2+}}) = c \times V = 0{,}5 \times 1 = 0{,}50\ \mathrm{mol}
$$

**6. Masse de cuivre déposée.**

D’après la demi-équation : $n(\\mathrm{Cu}) = n(\\mathrm{Cu^{2+}}) = 0{,}50\\ \\mathrm{mol}$ :

$$
m(\mathrm{Cu}) = n \times M = 0{,}50 \times 63{,}5 = 31{,}75\ \mathrm{g} \approx 31{,}8\ \mathrm{g}
$$

**7. Masse de zinc consommée.**

Le bilan électronique donne $n(\\mathrm{Zn}) = n(\\mathrm{Cu^{2+}}) = 0{,}50\\ \\mathrm{mol}$ :

$$
m(\mathrm{Zn}) = 0{,}50 \times 65{,}4 = 32{,}7\ \mathrm{g}
$$

**8. Élément limitant.**

La lame de zinc pèse $10{,}0\\ \\mathrm{g}$, soit $n(\\mathrm{Zn}) = 10{,}0 / 65{,}4 = 0{,}153\\ \\mathrm{mol} < 0{,}50\\ \\mathrm{mol}$. C’est donc le **zinc qui est épuisé en premier** : il limite la durée de fonctionnement de la pile.

**9. Charge traversée.**

$t = 20\\ \\mathrm{min} = 1200\\ \\mathrm{s}$ :

$$
Q = I \times t = 0{,}5 \times 1200 = 600\ \mathrm{C}
$$

**10. Énergie fournie.**

$$
W = U \times I \times t = 1{,}10 \times 600 = 660\ \mathrm{J}
$$

**11. Transformation d’énergie.**

La pile transforme l’**énergie chimique** de la réaction redox en **énergie électrique** : c’est un convertisseur, elle ne produit pas d’énergie « de rien ».

:::methode Ce que le correcteur attend
- Demi-équations **écrites avant** la réaction globale, électrons simplifiés.
- Anode = − (oxydation), cathode = + (réduction), jamais inversé.
- Calculs de quantité de matière avec l’unité $\\mathrm{mol}$, masses en $\\mathrm{g}$.
- Identification de l’élément **limitant** par comparaison des quantités de matière.
- $W = UIt$ avec le temps converti en secondes.
:::
