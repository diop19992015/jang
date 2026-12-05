---
titre: Sujet type BAC — Électrolyse, réactions aux électrodes et bilan quantitatif
difficulte: 3
type: bac
annee: 2023
indices:
  - Partie A : applique la règle anode = oxydation, cathode = réduction.
  - Partie B : Q = I × t (secondes), puis n = Q/(zF), puis m = n × M.
  - Partie C : relie la corrosion aux anodes sacrificielles (protection cathodique).
---

## Énoncé

**Sujet d’examen — BAC scientifique, session 2023 (barème : 20 points)**

**Document A.** « Dans l’usine de chlore-soude, une solution concentrée de chlorure de sodium est électrolysée : à l’anode, un gaz jaune-vert est dégagé ; à la cathode, un gaz incolore inodore ; la solution de sortie est alcaline. » (D’après un manuel de procédés chimiques.)

**Document B.** « La production d’aluminium repose sur l’électrolyse de l’alumine $\mathrm{Al_2O_3}$ dissoute dans un bain fondu de cryolithe, à environ 960 °C : le métal se dépose à la cathode et l’oxygène est libéré à l’anode. » (D’après une notice industrielle.)

**Document C.** « Sur les coques de navires, des plaques de zinc sont fixées à la coque en acier : au fil des mois, les plaques de zinc se rongent tandis que la coque reste intacte. » (Observation de chantier naval.)

**Questions.**

**Partie A — Réactions aux électrodes** (6 points)
1. Expliquer, pour le document A, quels produits se forment à l’anode et à la cathode. (3 pts)
2. Écrire l’équation globale de l’électrolyse du $\mathrm{NaCl}$ aqueux. (3 pts)

**Partie B — Bilan quantitatif** (8 points)
3. Une électrolyse de $\mathrm{CuSO_4}$ est réalisée avec $I = 3{,}0\ \mathrm{A}$ pendant $t = 20\ \mathrm{min}$. Calculer la charge $Q$ en coulombs. (2 pts)
4. Écrire la demi-équation de réduction du cuivre et en déduire $z$. (2 pts)
5. Calculer la masse de cuivre déposée ($M = 64\ \mathrm{g\cdot mol^{-1}}$ ; $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$). (4 pts)

**Partie C — Analyse** (6 points)
6. Expliquer le principe du document C en employant les notions d’oxydation et de réduction. (3 pts)
7. Donner deux autres applications industrielles de l’électrolyse en justifiant brièvement. (3 pts)

**Barème :** 1,5+1,5 · 3 · 2+2+4 · 3+1,5+1,5 (observation 1, sens 1 / équation 1, bilan 1, observation 1 / interprétation 1, justification 1, bilan 1).

## Solution

**Partie A**

**1.** En électrolyse, l’**anode est l’électrode positive** où se déroule l’**oxydation** : les ions $\mathrm{Cl^-}$, qui sont de bons réducteurs et présents en forte concentration, cèdent leurs électrons :

$$
\mathrm{2\,Cl^- \rightarrow Cl_2 + 2\,e^-}
$$

Le gaz dégagé à l’anode est donc le **chlore** $\mathrm{Cl_2}$ (gaz jaune-vert, toxique, odeur caractéristique). À la **cathode (−)**, qui est le siège de la **réduction**, les ions $\mathrm{Na^+}$ sont trop difficilement réductibles : c’est l’**eau** qui est réduite :

$$
\mathrm{2\,H_2O + 2\,e^- \rightarrow H_2 \uparrow + 2\,OH^-}
$$

Le gaz incolore inodore est donc l’**hydrogène**, et la production d’$\mathrm{OH^-}$ explique que la solution devienne **alcaline** (c’est le NaOH obtenu en solution).

**2.** En additionnant les deux demi-équations (2 $e^-$ échangés de part et d’autre) :

$$
\mathrm{2\,NaCl + 2\,H_2O \xrightarrow{\text{courant}} H_2 \uparrow + Cl_2 \uparrow + 2\,NaOH}
$$

Contrôle : 2 Na, 2 Cl, 4 H, 2 O de chaque côté ✓ ; bilan électronique : 2 $e^-$ perdus par $\mathrm{Cl^-}$, 2 gagnés par $\mathrm{H_2O}$ ✓.

**Partie B**

**3.** Conversion : $t = 20\ \mathrm{min} = 20 \times 60 = 1\,200\ \mathrm{s}$.

$$
Q = I \times t = 3{,}0 \times 1\,200 = 3\,600\ \mathrm{C}
$$

La charge est de **3 600 coulombs** (soit 1 A·h).

**4.** À la cathode, l’ion cuivre(II) capte deux électrons :

$$
\mathrm{Cu^{2+} + 2\,e^- \rightarrow Cu} \qquad \text{donc } z = 2
$$

**5.** 

$$
n = \frac{Q}{z \times F} = \frac{3\,600}{2 \times 96\,500} = 1{,}87 \times 10^{-2}\ \mathrm{mol}
$$

$$
m(\mathrm{Cu}) = n \times M = 1{,}87 \times 10^{-2} \times 64 = 1{,}19\ \mathrm{g} \approx 1{,}2\ \mathrm{g}
$$

La masse de cuivre déposée est d’environ **1,2 g**. (Contrôle d’ordre de grandeur : 3 600 C ≈ 0,037 mol d’électrons ; à 2 $e^-$ par Cu, soit la moitié → ≈ 0,019 mol × 64 ≈ 1,2 g ✓.)

**Partie C**

**6.** Le zinc est un métal **plus réactif** (meilleur réducteur) que le fer : en contact avec l’acier en présence d’eau et d’oxygène, le zinc s’oxyde **à la place** du fer :

$$
\mathrm{Zn \rightarrow Zn^{2+} + 2\,e^-} \qquad \text{(oxydation du zinc, anode sacrificielle)}
$$

Les électrons ainsi libérés réduisent les espèces oxydantes ($\mathrm{O_2}$, $\mathrm{H^+}$) au lieu de consommer le fer : la coque en acier devient la **cathode protégée** et ne se corrode plus, tandis que les plaques de zinc se « rongent » progressivement. C’est la **protection cathodique par anode sacrificielle** — l’électrolyse volontairement inversée au profit du métal à préserver.

**7.** Deux autres applications :
- **Chlore-soude** (document A) : fournit le $\mathrm{Cl_2}$ utilisé pour **désinfecter l’eau potable** (un enjeu sanitaire majeur au Sénégal), le $\mathrm{H_2}$ et la soude $\mathrm{NaOH}$ pour l’industrie.
- **Hall-Héroult** (document B) : électrolyse de l’$\mathrm{Al_2O_3}$ fondue qui produit l’**aluminium** — métal de l’aéronautique, de l’automobile et des réseaux électriques — à partir d’un minerai qui n’est pas réductible par les méthodes thermiques classiques.
- (Possible troisième réponse) **Raffinage du cuivre** : la cathode reçoit un cuivre > 99,99 % pour les câbles électriques ; ou **dépôt électrolytique** (dorure, argenture, chrome) pour les bijoux et l’outillage.

:::formule Barème proposé
| Partie | Question | Points |
| --- | --- | --- |
| A | Produits anode + cathode justifiés | 3 |
| A | Équation globale | 3 |
| B | Charge $Q$ | 2 |
| B | Demi-équation et $z$ | 2 |
| B | Masse de cuivre | 4 |
| C | Principe de l’anode sacrificielle | 3 |
| C | Deux applications justifiées | 3 |
| **Total** | | **20** |
:::

:::remarque Ce que le correcteur attend
Les **deux** demi-équations avec les électrons, la justification du choix de l’espèce (concentration, potentiel), l’équation globale **équilibrée** (atomes, charges, électrons), la conversion **minutes → secondes**, et un bilan quantitatif rendu **avec l’unité**. Pour la corrosion, employer les mots **oxydation**, **réducteur** et **anode sacrificielle** : « le zinc protège le fer car il est plus fort » est trop vague pour les points de justification.
:::
